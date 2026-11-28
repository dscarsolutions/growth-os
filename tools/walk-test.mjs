#!/usr/bin/env node
// walk-test.mjs - measures whether a fresh AI session can answer from the record alone.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs, isMain, runCli, readIf, isDir, nowMs, isoDay, compactDay, sectionText, parseFrontmatter, isFile } from './lib/common.mjs';
import { readProjects, readRegistry, readBriefs, readLedger, readEvidence, readClaims, readActivation } from './lib/instance.mjs';

const HELP = `
walk-test - ask 5 questions drawn from the instance's own files, then score the answers.

Step 1  Make a sheet and a separate answer key:
  node tools/walk-test.mjs sheet [--root <instance>] [--seed <n>] [--bar 4] [--key <file>] [--today YYYY-MM-DD]
  The sheet (5 questions, no answers) prints to the screen. The key is saved to
  .growth-os/walk-test-key-YYYYMMDD.json (or --key). The AI being tested must never read that file.
  The pass bar (default 4 of 5) is stored in the key before the test runs.

Step 2  A fresh AI session, with access to the instance files only, answers the sheet. Save its answers as
  a text file with lines like  "1: <answer>".

Step 3  Score:
  node tools/walk-test.mjs score --key <key file> --answers <answers file> --tester <who> [--manual 1,3,4]
  Automatic scoring checks that each answer contains the key's required facts. --manual lists the
  question numbers a human marked correct instead. Saves reviews/walk-test-YYYYMMDD.md.

Exit code: 0 sheet written / score at or above the bar, 1 below the bar or record too thin, 2 usage error.
`;

function rng(seed) {
  let s = (Number(seed) >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const clean = (s) => String(s || '').replace(/[`*]/g, '').replace(/\s+/g, ' ').trim();

/** Each generator returns null or { q, answer, must:[tokens that must appear], source }. */
function generators(root) {
  const projects = readProjects(root);
  const ledger = readLedger(root);
  const evidence = readEvidence(root);
  const registry = readRegistry(root);
  const claims = readClaims(root);
  const briefs = readBriefs(root).filter((b) => b.data);
  const activation = readActivation(root);
  const level = parseFrontmatter(readIf(path.join(root, 'plan', 'LEVEL.md')) || '').data;
  const g = [];

  g.push(() => {
    for (const p of projects) {
      const goal = readIf(path.join(root, 'projects', p.dir, 'GOAL.md'));
      if (!goal) continue;
      const line = parseFrontmatter(goal).body.split(/\r?\n/).map((l) => l.trim()).find((l) => l && !l.startsWith('#') && !l.startsWith('>'));
      if (line) return { q: `What is the locked goal of project "${p.data?.title || p.dir}"?`, answer: clean(line), must: keyWords(line, 3), source: `projects/${p.dir}/GOAL.md` };
    }
    return null;
  });
  g.push(() => {
    for (const p of projects) {
      const next = p.stages.find((s) => !s.done);
      if (next && p.data) return { q: `Which stage is next for project "${p.data.title || p.dir}", and what stage did it last complete?`, answer: `Next: ${next.state}. Last completed: ${[...p.stages].reverse().find((s) => s.done)?.state || 'none'}.`, must: [next.state, ([...p.stages].reverse().find((s) => s.done)?.state) || 'none'], source: p.file };
    }
    return null;
  });
  g.push(() => {
    for (const p of projects) {
      const s = p.stages.find((x) => x.done && x.evs.length);
      const ev = s && evidence?.rows.find((r) => r.id === s.evs[0]);
      if (ev) return { q: `Which evidence row supports the "${s.state}" stage of project "${p.data?.title || p.dir}", and what is the artefact?`, answer: `${ev.id}; artefact ${clean(ev.Artefact)}.`, must: [ev.id, clean(ev.Artefact)], source: 'evidence/EVIDENCE.md' };
    }
    return null;
  });
  g.push(() => {
    const perm = (ledger?.rows || []).filter((r) => r.Type.toLowerCase() === 'permission' && r.Status.trim() === 'current').pop();
    return perm ? { q: 'Name one permission that is currently granted to the AI, and say when it expires.', answer: `${perm.id}: ${clean(perm.Statement)} (expires ${perm.Expires}).`, must: [perm.Expires.trim()], source: 'memory/DECISIONS.md' } : null;
  });
  g.push(() => {
    const row = (registry?.rows || []).find((r) => r.status === 'on');
    if (!row) return null;
    const key = Object.keys(row).find((k) => /^off switch/i.test(k));
    return key && row[key] ? { q: `Automation ${row.id} is switched on. How is it switched off?`, answer: clean(row[key]), must: keyWords(row[key], 3), source: 'knowledge/automation-registry.md' } : null;
  });
  g.push(() => {
    const t = claims?.neverSay?.[0];
    return t ? { q: 'Name one term or phrase on the never-say list.', answer: t, must: [], any: claims.neverSay, source: 'knowledge/claims.md' } : null;
  });
  g.push(() => {
    const c = claims?.claims?.[0];
    return c && c.CLAIM ? { q: 'Pick one approved claim. Which decision approved it?', answer: `${c.CLAIM}: ${c['Approved (DEC)']}`, must: [clean(c['Approved (DEC)'])], source: 'knowledge/claims.md' } : null;
  });
  g.push(() => {
    const b = briefs.find((x) => x.data.pass_rule);
    return b ? { q: `What is the pass rule of change ${b.data.id || b.dir}?`, answer: clean(b.data.pass_rule), must: keyWords(b.data.pass_rule, 3), source: b.file } : null;
  });
  g.push(() => {
    const b = briefs.find((x) => x.data.rollback);
    return b ? { q: `How is change ${b.data.id || b.dir} rolled back?`, answer: clean(b.data.rollback), must: keyWords(b.data.rollback, 3), source: b.file } : null;
  });
  g.push(() => level && level.level ? { q: 'What level is this business at, and since when?', answer: `${level.level}, since ${level.since}.`, must: [level.level, String(level.since || '')].filter(Boolean), source: 'plan/LEVEL.md' } : null);
  g.push(() => {
    const off = (activation || []).filter((r) => /^off$/i.test((r['On/Off'] || '').trim()));
    return off.length ? { q: `Module ${off[0].Module} is switched off. Why?`, answer: clean(off[0].Reason), must: keyWords(off[0].Reason, 3), source: 'plan/activation.md' } : null;
  });
  return g;
}

/** The first n distinctive words (length >= 4) of a sentence, lower-cased. */
function keyWords(s, n) {
  const stop = new Set(['that', 'with', 'this', 'from', 'will', 'have', 'been', 'when', 'then', 'than', 'into', 'only', 'each']);
  return [...new Set(clean(s).toLowerCase().match(/[a-z0-9]{4,}/g) || [])].filter((w) => !stop.has(w)).slice(0, n);
}

export function makeSheet(root, { seed = 1, bar = 4, today } = {}) {
  const avail = generators(root).map((fn) => fn()).filter(Boolean);
  if (avail.length < 5) return { error: `The record is too thin for a walk test: only ${avail.length} of 5 questions can be drawn from the files. Fill the record first (goals, ledger, registry, claims, briefs).`, available: avail.length };
  const rand = rng(seed);
  const pool = [...avail];
  const picked = [];
  while (picked.length < 5) picked.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
  const now = nowMs({ today });
  const sheet = [
    `# Walk-test sheet ${isoDay(now)}`,
    '',
    `Pass bar: ${bar} of 5 (fixed before the run).`,
    'Rules for the tester: use only the instance files. Answer in one or two sentences. Say "not in the record" if the files do not say.',
    '',
    ...picked.map((p, i) => `${i + 1}. ${p.q}`),
    '',
  ].join('\n');
  const key = { date: isoDay(now), seed, bar, questions: picked.map((p, i) => ({ n: i + 1, q: p.q, answer: p.answer, must: p.must, any: p.any || null, source: p.source })) };
  return { sheet, key };
}

export function scoreAnswers(key, answersText, manual) {
  const answers = {};
  for (const line of answersText.split(/\r?\n/)) {
    const m = /^\s*(\d)\s*[:.)-]\s*(.*)$/.exec(line);
    if (m) answers[m[1]] = (answers[m[1]] ? answers[m[1]] + ' ' : '') + m[2];
  }
  const results = key.questions.map((q) => {
    const a = (answers[q.n] || '').toLowerCase();
    let ok;
    if (manual) ok = manual.includes(q.n);
    else if (!a.trim() || /not in the record/.test(a)) ok = false;
    else if (q.any) ok = q.any.some((t) => a.includes(t.toLowerCase()));
    else ok = q.must.length > 0 && q.must.every((t) => a.includes(String(t).toLowerCase()));
    return { n: q.n, q: q.q, ok, given: answers[q.n] || '(no answer)', expected: q.answer, source: q.source };
  });
  const score = results.filter((r) => r.ok).length;
  return { results, score, bar: key.bar, passed: score >= key.bar };
}

export function reportMarkdown(key, scored, { tester, today, manual }) {
  return [
    `# Walk test ${isoDay(today)}`,
    '',
    `- Tester: ${tester}`,
    `- Scoring: ${manual ? 'by hand' : 'automatic (required facts present in the answer)'}`,
    `- Bar (fixed before the run): ${scored.bar} of 5`,
    `- Score: ${scored.score} of 5`,
    `- Result: **${scored.passed ? 'PASS' : 'FAIL'}**`,
    '',
    '| # | Question | Correct | Answer given | Expected | Source file |',
    '|---|---|---|---|---|---|',
    ...scored.results.map((r) => `| ${r.n} | ${r.q} | ${r.ok ? 'yes' : 'no'} | ${r.given.replace(/\|/g, '/')} | ${String(r.expected).replace(/\|/g, '/')} | ${r.source} |`),
    '',
    scored.passed ? '' : 'Below the bar. For each wrong answer, fix the file that should hold the fact (the Source column), then run a new walk test with a fresh session.',
    '',
  ].join('\n');
}

export async function main(argv) {
  const o = parseArgs(argv, { string: ['root', 'seed', 'bar', 'key', 'answers', 'tester', 'manual', 'today'] });
  if (o.help || !o._.length) { console.log(HELP.trim()); return o.help ? 0 : 2; }
  const cmd = o._[0];
  const root = path.resolve(o.root || process.cwd());
  if (!isDir(root)) throw new Error(`Folder not found: ${root}`);
  const now = nowMs({ today: o.today });
  if (cmd === 'sheet') {
    const bar = o.bar ? Number(o.bar) : 4;
    if (!(bar >= 1 && bar <= 5)) throw new Error('--bar must be 1 to 5.');
    const r = makeSheet(root, { seed: o.seed ? Number(o.seed) : Date.now() % 100000, bar, today: o.today });
    if (r.error) { console.log(`ERROR [walk-test] ${r.error}`); return 1; }
    const keyFile = path.resolve(o.key || path.join(root, '.growth-os', `walk-test-key-${compactDay(now)}.json`));
    fs.mkdirSync(path.dirname(keyFile), { recursive: true });
    fs.writeFileSync(keyFile, JSON.stringify(r.key, null, 2));
    console.log(r.sheet);
    console.log(`(Answer key saved to ${keyFile}. Do not show it to the tester.)`);
    return 0;
  }
  if (cmd === 'score') {
    if (!o.key || !o.answers || !o.tester) throw new Error('score needs --key, --answers and --tester.');
    if (!isFile(path.resolve(o.key))) throw new Error(`Key file not found: ${o.key}`);
    const answers = readIf(path.resolve(o.answers));
    if (answers === null) throw new Error(`Answers file not found: ${o.answers}`);
    const key = JSON.parse(readIf(path.resolve(o.key)));
    const manual = o.manual ? o.manual.split(',').map((x) => Number(x.trim())).filter(Boolean) : null;
    const scored = scoreAnswers(key, answers, manual);
    const md = reportMarkdown(key, scored, { tester: o.tester, today: now, manual });
    const out = path.join(root, 'reviews', `walk-test-${compactDay(now)}.md`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, md);
    console.log(md);
    console.log(`Saved ${path.relative(root, out).split(path.sep).join('/')}`);
    return scored.passed ? 0 : 1;
  }
  throw new Error(`Unknown command "${cmd}". Use "sheet" or "score".`);
}

export { sectionText };
if (isMain(import.meta.url)) await runCli(main);
