#!/usr/bin/env node
// framework-check.mjs - checks the Growth OS framework repository is complete and well-formed.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs, isMain, runCli, readIf, isDir, isFile, listFiles, Findings, formatFindings, exitFor, parseFrontmatter } from './lib/common.mjs';
import { parseRules, requiredFields, parseCriteria, CRITERION_RE, LABELS, EVIDENCE_TYPES, HEADINGS } from './lib/rules.mjs';
import { checkRelative } from './link-check.mjs';
import { buildWhy } from './build-why.mjs';

const HELP = `
framework-check - check the framework repository is complete.

Usage: node tools/framework-check.mjs [--root <framework folder>]

Checks: 18 module folders; each MODULE.md has the 13 headings in order and P1/P2/P3; every rule has exactly one valid
provenance label on the line after its heading and the sub-lines that label requires; rule IDs run R01, R02 ... with no
gaps; done criteria use the fixed format; checklists P1-P3 exist; every skill exists with frontmatter; agents, prompts,
core templates and the 14 reference implementations exist (SPEC.md plus example tests); every relative Markdown link
resolves; provenance/WHY.md is up to date.

Exit code: 0 clean, 1 findings, 2 usage error.
`;

export const REQUIRED = {
  modules: [
    'M01-operating-record', 'M02-verification-quality', 'M03-measurement-attribution', 'M04-change-management-experiments',
    'M05-truth-claims-compliance', 'M06-website-technical', 'M07-search-entity-ai-visibility', 'M08-local-presence',
    'M09-content-social', 'M10-messaging-customer-response', 'M11-reviews-reputation', 'M12-leads-customers',
    'M13-outreach-partnerships-marketplaces', 'M14-paid-acquisition', 'M15-offer-product-positioning',
    'M16-pricing-economics-tools-cost', 'M17-business-review-competitive-intel', 'M18-automation-ai-workforce-safety',
  ],
  skills: ('founder-decision-cards status-update-tables checkpoint-and-save authorization-records timezone-checks walk-test working-with-ai independent-review cold-read task-intake dispatch-quality live-check verify-commit-contents pinned-merge-release ci-cost-control approval-preview build-from-founder-spec change-impact-brief search-monitor claims-check content-qa-gate content-runway real-content-recording-card external-idea-intake link-first-messages reply-library-pass crm-record-checks obligations-sweep cold-outreach-drafts marketplace-listing price-verification tool-value-test business-review competitor-teardown model-routing scheduled-work-planning budgeted-orchestration deep-research-loop procedure-to-skill missed-routine-check freeze-switch discovery-interviewer').split(' '),
  agents: ['builder', 'researcher', 'reviewer', 'verifier'],
  prompts: 'founder-interviewer independent-reviewer cold-reader review-lenses claims-checker change-brief-writer read-back-writer competitor-teardown business-review weekly-metrics-read walk-test-questioner incident-responder'.split(' '),
  coreTemplates: 'AGENTS.instance.md DECISIONS.md EVIDENCE.md PROJECT.md GOAL.md checkpoint.md decision.md permission.md goal-change.md change-brief.md read-back.md unmeasured.md approval-card.md tool-value-test.md experiment.md incident.md offer-brief.md competitor-teardown.md weekly-review.md activation.md LEVEL.md readings.csv privacy-allow.txt'.split(' '),
  coreProcedures: 'checkpoint new-project change-goal capture-idea weekly-review monthly-walk-test publish-approval freeze tool-trial incident upgrade-framework working-with-ai'.split(' '),
  knowledgeTemplates: 'brand-entity offer-and-catalog-truth claims voice positioning pricing-method customer-messaging content-rules measurement-plan systems-map automation-registry authority-matrix'.split(' '),
  ris: [
    'RI01-truth-file-to-schema', 'RI02-built-output-guard-tests', 'RI03-environment-gated-indexing', 'RI04-conversion-event-layer',
    'RI05-consent-by-region', 'RI06-honest-form-signed-delivery', 'RI07-attribution-classes', 'RI08-message-caps-quiet-hours',
    'RI09-compliant-review-ask', 'RI10-lead-customer-lifecycle', 'RI11-ledger-lint-privacy-guard',
    'RI12-safety-gate-irreversible-actions', 'RI13-verification-blocks-runner', 'RI14-walk-test-and-stale-report',
  ],
  topFiles: ['AGENTS.md', 'README.md', 'INITIALIZE.md', 'discovery/PROTOCOL.md', 'levels/G0.md', 'levels/P1.md', 'levels/P2.md', 'levels/P3.md', 'levels/ROADMAP.md', 'skills/EXTERNAL-CATALOGUE.md'],
  adapters: ['site', 'analytics', 'ads', 'messaging', 'crm', 'marketplaces'],
  tools: ['verify', 'privacy-guard', 'ledger-lint', 'stale-report', 'walk-test', 'build-why', 'framework-check', 'link-check'],
};

function checkModule(root, slug, f) {
  const dir = path.join(root, 'modules', slug);
  const file = `modules/${slug}/MODULE.md`;
  const mnum = slug.slice(0, 3);
  const text = readIf(path.join(dir, 'MODULE.md'));
  if (text === null) { f.error('module-missing', file, 'MODULE.md is missing.'); return; }
  for (const p of ['P1', 'P2', 'P3']) if (!isFile(path.join(dir, 'checklists', `${p}.md`))) f.error('checklist-missing', `modules/${slug}/checklists/${p}.md`, 'Checklist file is missing.');
  for (const sub of ['templates', 'prompts', 'examples']) {
    const d = path.join(dir, sub);
    if (!isDir(d) || !fs.readdirSync(d).some((n) => n.endsWith('.md'))) f.error('module-folder', `modules/${slug}/${sub}/`, `Folder needs at least one .md file.`);
  }
  if (!new RegExp(`^# ${mnum} — .+`, 'm').test(text)) f.error('module-title', file, `Title must read "# ${mnum} — <name>".`);
  if (!/^> \*\*Applies to:\*\*.*\*\*Default levels:\*\*.*\*\*Depends on:\*\*.*\*\*Framework version:\*\* 1\.0\.0/m.test(text)) f.error('module-header', file, 'The "> **Applies to:** … · **Default levels:** … · **Depends on:** … · **Framework version:** 1.0.0" line is missing or incomplete.');
  const h2 = [...text.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]);
  const missing = HEADINGS.filter((h) => !h2.includes(h));
  if (missing.length) f.error('module-headings', file, `Missing headings: ${missing.map((h) => '## ' + h).join(', ')}.`);
  else {
    const order = h2.filter((h) => HEADINGS.includes(h));
    if (order.join('|') !== HEADINGS.join('|')) f.error('module-headings', file, 'The 13 headings are out of order or repeated.');
  }
  const { levels, seenHeads } = parseCriteria(text);
  for (const p of ['P1', 'P2', 'P3']) {
    if (!seenHeads.includes(p)) f.error('module-headings', file, `Heading "### ${p}" is missing under "## 10. Done criteria".`);
    const items = levels[p];
    if (!items.length) { if (seenHeads.includes(p)) f.error('criteria', file, `Level ${p} has no criteria. Write "- [ ] **${mnum}-${p}-01** n/a — <reason>" if it is truly empty.`); continue; }
    items.forEach((it, i) => {
      const at = `${file}:${it.line}`;
      const m = CRITERION_RE.exec(it.text);
      if (!m) { f.error('criteria', at, 'Criterion must read "- [ ] **M03-P1-01** text. *Evidence:* type".'); return; }
      const [, mod, lvl, n, rest] = m;
      if (mod !== mnum || lvl !== p) f.error('criteria', at, `ID ${mod}-${lvl}-${n} does not belong under ${mnum} ${p}.`);
      if (Number(n) !== i + 1) f.error('criteria', at, `Criterion numbers must run 01, 02 ... Expected ${String(i + 1).padStart(2, '0')}, found ${n}.`);
      if (/^n\/a\s*[—–-]\s*\S/.test(rest)) return;
      const ev = /\*Evidence:\*\s*(.+)$/.exec(rest);
      if (!ev) f.error('criteria', at, 'Criterion needs "*Evidence:* <evidence type>" at the end (or "n/a — reason").');
      else if (!EVIDENCE_TYPES.some((t) => ev[1].toLowerCase().includes(t))) f.error('criteria', at, `Evidence "${ev[1]}" must name one of: ${EVIDENCE_TYPES.join(', ')}.`);
    });
  }
  // Rules
  const rules = parseRules(text);
  if (!rules.length) f.error('rules', file, 'No rules found under "## 3. Rules".');
  rules.forEach((r, i) => {
    const at = `${file}:${r.line}`;
    const m = /^(M\d\d)-R(\d{2,3})$/.exec(r.id);
    if (m[1] !== mnum) f.error('rule-id', at, `Rule ${r.id} belongs to ${m[1]} but is in ${mnum}.`);
    if (Number(m[2]) !== i + 1) f.error('rule-id', at, `Rule IDs must run R01, R02 ... with no gaps. Expected ${mnum}-R${String(i + 1).padStart(2, '0')}, found ${r.id}.`);
    if (!r.labelFormatOk) { f.error('rule-label', at, `${r.id}: the line after the heading must start with exactly one label such as \`[D-PROVEN]\`, then the rule text.`); return; }
    const label = r.labels[0];
    if (!LABELS.includes(label)) { f.error('rule-label', at, `${r.id}: label [${label}] is not one of ${LABELS.map((l) => '[' + l + ']').join(' ')}.`); return; }
    if (r.extraLabels) f.error('rule-label', at, `${r.id}: more than one label found. A rule carries exactly one.`);
    for (const key of requiredFields(label)) {
      const nice = { why: 'Why', evidence: 'Evidence', source: 'Source', testIt: 'Test it', doInstead: 'Do instead' }[key];
      if (r.fields[key].length !== 1 || !r.fields[key][0]) f.error('rule-fields', at, `${r.id} [${label}] needs exactly one non-empty "- **${nice}:**" line.`);
    }
    if (label === 'EXT' && !r.verifyBy) f.error('rule-fields', at, `${r.id} [EXT] needs "**Verify by:** YYYY-MM-DD" on the Source line.`);
    if (label !== 'EXT' && r.fields.source.length) f.warn('rule-fields', at, `${r.id}: a Source line is only for [EXT] rules.`);
  });
}

export function checkFramework(root, f = new Findings()) {
  for (const slug of REQUIRED.modules) {
    if (!isDir(path.join(root, 'modules', slug))) f.error('module-missing', `modules/${slug}`, 'Module folder is missing.');
    else checkModule(root, slug, f);
  }
  const extra = isDir(path.join(root, 'modules')) ? fs.readdirSync(path.join(root, 'modules')).filter((d) => /^M\d\d-/.test(d) && !REQUIRED.modules.includes(d)) : [];
  for (const d of extra) f.error('module-extra', `modules/${d}`, 'Unexpected module folder. The framework has exactly 18.');
  for (const name of REQUIRED.skills) {
    const file = `skills/${name}/SKILL.md`;
    const text = readIf(path.join(root, file));
    if (text === null) { f.error('skill-missing', file, 'Skill is missing.'); continue; }
    const { data } = parseFrontmatter(text);
    if (!data) { f.error('skill-frontmatter', file, 'Frontmatter (--- block) is missing.'); continue; }
    for (const k of ['name', 'description', 'module', 'label']) if (!String(data[k] ?? '').trim()) f.error('skill-frontmatter', file, `Frontmatter key "${k}" is missing or empty.`);
    if (data.name && data.name !== name) f.error('skill-frontmatter', file, `name "${data.name}" must equal the folder name "${name}".`);
  }
  for (const a of REQUIRED.agents) if (!isFile(path.join(root, 'agents', `${a}.md`))) f.error('agent-missing', `agents/${a}.md`, 'Agent definition is missing.');
  for (const p of REQUIRED.prompts) if (!isFile(path.join(root, 'prompts', `${p}.md`))) f.error('prompt-missing', `prompts/${p}.md`, 'Shared prompt is missing.');
  for (const t of REQUIRED.coreTemplates) if (!isFile(path.join(root, 'core', 'templates', t))) f.error('core-missing', `core/templates/${t}`, 'Core template is missing.');
  for (const t of REQUIRED.coreProcedures) if (!isFile(path.join(root, 'core', 'procedures', `${t}.md`))) f.error('core-missing', `core/procedures/${t}.md`, 'Core procedure is missing.');
  for (const t of REQUIRED.knowledgeTemplates) if (!isFile(path.join(root, 'core', 'knowledge-templates', `${t}.md`))) f.error('core-missing', `core/knowledge-templates/${t}.md`, 'Knowledge template is missing.');
  for (const t of REQUIRED.topFiles) if (!isFile(path.join(root, t))) f.error('file-missing', t, 'Required file is missing.');
  for (const a of REQUIRED.adapters) if (!isFile(path.join(root, 'adapters', a, 'README.md'))) f.error('file-missing', `adapters/${a}/README.md`, 'Adapter README is missing.');
  for (const t of REQUIRED.tools) if (!isFile(path.join(root, 'tools', `${t}.mjs`))) f.error('file-missing', `tools/${t}.mjs`, 'Tool is missing.');
  for (const ri of REQUIRED.ris) {
    const d = path.join(root, 'reference-implementations', ri);
    if (!isFile(path.join(d, 'SPEC.md'))) f.error('ri-missing', `reference-implementations/${ri}/SPEC.md`, 'SPEC.md is missing.');
    const ex = path.join(d, 'example');
    if (!isDir(ex) || !listFiles(ex).some((p) => p.endsWith('.test.mjs'))) f.error('ri-missing', `reference-implementations/${ri}/example/`, 'example/ needs at least one *.test.mjs file.');
  }
  checkRelative(root, { findings: f });
  const cur = readIf(path.join(root, 'provenance', 'WHY.md'));
  if (cur === null) f.error('why-stale', 'provenance/WHY.md', 'File is missing. Run: node tools/build-why.mjs');
  else if (cur.replace(/\r\n/g, '\n') !== buildWhy(root).text) f.error('why-stale', 'provenance/WHY.md', 'File is out of date. Run: node tools/build-why.mjs');
  return f;
}

export async function main(argv) {
  const o = parseArgs(argv, { string: ['root'] });
  if (o.help) { console.log(HELP.trim()); return 0; }
  const root = path.resolve(o.root || process.cwd());
  if (!isDir(root)) throw new Error(`Folder not found: ${root}`);
  const f = checkFramework(root);
  console.log(formatFindings(f.items));
  return exitFor(f.items);
}

if (isMain(import.meta.url)) await runCli(main);
