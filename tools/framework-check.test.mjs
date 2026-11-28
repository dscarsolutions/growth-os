import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { checkFramework, REQUIRED } from './framework-check.mjs';
import { buildWhy } from './build-why.mjs';
import { HEADINGS } from './lib/rules.mjs';
import { tmp, rm, runTool } from './lib/fixture.mjs';

const put = (root, p, text) => { const f = path.join(root, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };

export function moduleText(slug, { rules } = {}) {
  const n = slug.slice(0, 3);
  const defaultRules = [
    `### ${n}-R01 — Proven rule\n\`[D-PROVEN]\` Do the proven thing.\n- **Why:** It worked.\n- **Evidence:** Source business (a local service business, 2026): 3 of 4 trials passed.\n`,
    `### ${n}-R02 — Rejected rule\n\`[D-REJECTED]\` Never do the rejected thing.\n- **Why:** It failed.\n- **Evidence:** Source business (a local service business, 2026): 0 sales from 61 attempts.\n- **Do instead:** Do the other thing.\n`,
    `### ${n}-R03 — External rule\n\`[EXT]\` Follow the platform policy.\n- **Why:** The platform enforces it.\n- **Source:** Platform policy documentation (publisher) · **Verify by:** 2027-05-31\n`,
    `### ${n}-R04 — Experiment\n\`[HYP]\` Try the experiment.\n- **Why:** Plausible.\n- **Test it:** metric X, 14 days, pass at +10%; run through a change brief (M04).\n`,
  ];
  const crit = (p) => `### ${p}\n- [ ] **${n}-${p}-01** The file exists in the repo. *Evidence:* file\n- [ ] **${n}-${p}-02** n/a — nothing further at this level\n`;
  const sections = HEADINGS.map((h) => {
    if (h === '3. Rules') return `## ${h}\n${(rules || defaultRules).join('\n')}`;
    if (h === '10. Done criteria') return `## ${h}\n${crit('P1')}${crit('P2')}${crit('P3')}`;
    if (h === '5. Templates and prompts') return `## ${h}\nSee [P1 checklist](checklists/P1.md) and \`[not a link](missing.md)\`.\n`;
    return `## ${h}\nText.\n`;
  }).join('\n');
  return `# ${n} — Name of ${slug}\n\n> **Applies to:** all · **Default levels:** P1 · **Depends on:** none · **Framework version:** 1.0.0\n\n${sections}`;
}

export function makeFramework(root) {
  for (const slug of REQUIRED.modules) {
    put(root, `modules/${slug}/MODULE.md`, moduleText(slug));
    for (const p of ['P1', 'P2', 'P3']) put(root, `modules/${slug}/checklists/${p}.md`, `# ${p}\n`);
    for (const d of ['templates', 'prompts', 'examples']) put(root, `modules/${slug}/${d}/one.md`, '# x\n');
  }
  for (const s of REQUIRED.skills) put(root, `skills/${s}/SKILL.md`, `---\nname: ${s}\ndescription: Does ${s}.\nmodule: M01\nlabel: D-PROVEN\n---\n# ${s}\n`);
  for (const a of REQUIRED.agents) put(root, `agents/${a}.md`, '# agent\n');
  for (const p of REQUIRED.prompts) put(root, `prompts/${p}.md`, '# prompt\n');
  for (const t of REQUIRED.coreTemplates) put(root, `core/templates/${t}`, 'x\n');
  for (const t of REQUIRED.coreProcedures) put(root, `core/procedures/${t}.md`, '# p\n');
  for (const t of REQUIRED.knowledgeTemplates) put(root, `core/knowledge-templates/${t}.md`, '# k\n');
  for (const t of REQUIRED.topFiles) if (!fs.existsSync(path.join(root, t))) put(root, t, '# x\n');
  for (const a of REQUIRED.adapters) put(root, `adapters/${a}/README.md`, '# a\n');
  for (const t of REQUIRED.tools) put(root, `tools/${t}.mjs`, '// tool\n');
  for (const ri of REQUIRED.ris) { put(root, `reference-implementations/${ri}/SPEC.md`, '# spec\n'); put(root, `reference-implementations/${ri}/example/a.test.mjs`, '// t\n'); }
  put(root, 'provenance/WHY.md', buildWhy(root).text);
  return root;
}

const checks = (root) => checkFramework(root).checks();
const withFramework = (fn) => { const root = makeFramework(tmp()); try { return fn(root); } finally { rm(root); } };

test('a complete minimal framework passes', () => withFramework((root) => {
  const f = checkFramework(root);
  assert.deepEqual(f.errors, []);
}));

test('missing module folder, extra module folder', () => withFramework((root) => {
  fs.rmSync(path.join(root, 'modules', REQUIRED.modules[3]), { recursive: true });
  put(root, 'modules/M19-extra/MODULE.md', '# x');
  assert.deepEqual(checks(root).sort(), ['module-extra', 'module-missing', 'why-stale']);
}));

test('missing heading and wrong heading order', () => withFramework((root) => {
  const file = path.join(root, 'modules', REQUIRED.modules[0], 'MODULE.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('## 9. Metrics\nText.\n', ''));
  assert.ok(checks(root).includes('module-headings'));
  fs.writeFileSync(file, moduleText(REQUIRED.modules[0]).replace('## 12. Adapters', '## 99. Adapters'));
  assert.ok(checks(root).includes('module-headings'));
}));

test('missing P3 heading, missing checklist, empty module folder', () => withFramework((root) => {
  const m = REQUIRED.modules[1];
  fs.writeFileSync(path.join(root, 'modules', m, 'MODULE.md'), moduleText(m).replace('### P3', '### Level three'));
  fs.rmSync(path.join(root, 'modules', m, 'checklists', 'P2.md'));
  fs.rmSync(path.join(root, 'modules', m, 'prompts', 'one.md'));
  const got = checks(root);
  for (const c of ['checklist-missing', 'module-folder', 'module-headings']) assert.ok(got.includes(c), `missing ${c}: ${JSON.stringify(got)}`);
}));

const ruleCase = (name, mutate, expected) => test(`rules: ${name}`, () => withFramework((root) => {
  const m = REQUIRED.modules[2];
  const file = path.join(root, 'modules', m, 'MODULE.md');
  fs.writeFileSync(file, mutate(moduleText(m), m.slice(0, 3)));
  fs.writeFileSync(path.join(root, 'provenance', 'WHY.md'), buildWhy(root).text);
  const got = checks(root);
  assert.ok(got.includes(expected), `expected ${expected}, got ${JSON.stringify(got)}`);
}));

ruleCase('unknown label', (t) => t.replace('`[D-PROVEN]`', '`[D-GUESS]`'), 'rule-label');
ruleCase('no label on the line after the heading', (t) => t.replace('`[D-PROVEN]` Do the proven thing.', 'Do the proven thing.'), 'rule-label');
ruleCase('two labels on one rule', (t) => t.replace('`[D-PROVEN]` Do the proven thing.', '`[D-PROVEN]` `[HYP]` Do the proven thing.'), 'rule-label');
ruleCase('label line repeated', (t) => t.replace('- **Why:** It worked.', '`[HYP]` extra\n- **Why:** It worked.'), 'rule-label');
ruleCase('D-PROVEN without Evidence', (t, n) => t.replace(/- \*\*Evidence:\*\* Source business \(a local service business, 2026\): 3 of 4 trials passed\.\n/, ''), 'rule-fields');
ruleCase('D-REJECTED without Do instead', (t) => t.replace('- **Do instead:** Do the other thing.\n', ''), 'rule-fields');
ruleCase('EXT without Source', (t) => t.replace(/- \*\*Source:\*\*.*\n/, ''), 'rule-fields');
ruleCase('EXT without Verify by', (t) => t.replace(' · **Verify by:** 2027-05-31', ''), 'rule-fields');
ruleCase('HYP without Test it', (t) => t.replace(/- \*\*Test it:\*\*.*\n/, ''), 'rule-fields');
ruleCase('rule without Why', (t) => t.replace('- **Why:** It worked.\n', ''), 'rule-fields');
ruleCase('gap in rule IDs', (t, n) => t.replace(`${n}-R03`, `${n}-R05`), 'rule-id');
ruleCase('rule ID from another module', (t, n) => t.replace(`${n}-R04`, 'M09-R04'), 'rule-id');
ruleCase('bad criterion format', (t) => t.replace('- [ ] **M03-P1-01** The file exists in the repo. *Evidence:* file', '- [ ] The file exists'), 'criteria');
ruleCase('criterion without evidence type', (t) => t.replace('*Evidence:* file', '*Evidence:* looks good'), 'criteria');
ruleCase('criterion numbering gap', (t) => t.replace('**M03-P1-02**', '**M03-P1-04**'), 'criteria');
ruleCase('missing module header line', (t) => t.replace(/> \*\*Applies to:\*\*.*\n/, ''), 'module-header');

test('skills: missing, no frontmatter, wrong name, empty key', () => withFramework((root) => {
  fs.rmSync(path.join(root, 'skills', REQUIRED.skills[0]), { recursive: true });
  fs.writeFileSync(path.join(root, 'skills', REQUIRED.skills[1], 'SKILL.md'), '# no frontmatter\n');
  fs.writeFileSync(path.join(root, 'skills', REQUIRED.skills[2], 'SKILL.md'), '---\nname: other\ndescription: d\nmodule: M01\nlabel: HYP\n---\n');
  fs.writeFileSync(path.join(root, 'skills', REQUIRED.skills[3], 'SKILL.md'), '---\nname: ' + REQUIRED.skills[3] + '\ndescription:\nmodule: M01\nlabel: HYP\n---\n');
  const f = checkFramework(root);
  assert.equal(f.errors.filter((e) => e.check === 'skill-missing').length, 1);
  assert.equal(f.errors.filter((e) => e.check === 'skill-frontmatter').length, 3);
}));

test('agents, prompts, core, top files, adapters, tools: each missing item is reported', () => withFramework((root) => {
  fs.rmSync(path.join(root, 'agents', 'verifier.md'));
  fs.rmSync(path.join(root, 'prompts', 'incident-responder.md'));
  fs.rmSync(path.join(root, 'core', 'templates', 'DECISIONS.md'));
  fs.rmSync(path.join(root, 'INITIALIZE.md'));
  fs.rmSync(path.join(root, 'adapters', 'ads', 'README.md'));
  fs.rmSync(path.join(root, 'tools', 'link-check.mjs'));
  assert.deepEqual([...new Set(checks(root))].sort(), ['agent-missing', 'core-missing', 'file-missing', 'prompt-missing']);
}));

test('reference implementations need SPEC.md and an example test', () => withFramework((root) => {
  fs.rmSync(path.join(root, 'reference-implementations', REQUIRED.ris[0], 'SPEC.md'));
  fs.rmSync(path.join(root, 'reference-implementations', REQUIRED.ris[1], 'example', 'a.test.mjs'));
  assert.equal(checkFramework(root).errors.filter((e) => e.check === 'ri-missing').length, 2);
}));

test('broken relative links are reported; links in code are ignored', () => withFramework((root) => {
  put(root, 'README.md', 'See [gone](nowhere.md) and `[code](also-gone.md)`.\n');
  const f = checkFramework(root);
  assert.deepEqual(f.errors.filter((e) => e.check === 'link-broken').map((e) => e.file), ['README.md:1']);
}));

test('provenance/WHY.md must be current', () => withFramework((root) => {
  fs.appendFileSync(path.join(root, 'provenance', 'WHY.md'), 'hand edit\n');
  assert.deepEqual(checks(root), ['why-stale']);
  fs.rmSync(path.join(root, 'provenance', 'WHY.md'));
  assert.deepEqual(checks(root), ['why-stale']);
}));

test('CLI exit codes', () => withFramework((root) => {
  assert.equal(runTool('framework-check.mjs', ['--help']).code, 0);
  assert.equal(runTool('framework-check.mjs', ['--root', root]).code, 0);
  fs.rmSync(path.join(root, 'agents', 'builder.md'));
  const r = runTool('framework-check.mjs', ['--root', root]);
  assert.equal(r.code, 1);
  assert.match(r.out, /agent-missing/);
}));
