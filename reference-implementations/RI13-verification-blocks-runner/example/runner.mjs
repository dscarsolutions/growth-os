// RI13 example: a verification blocks runner. Zero dependencies.
//
// A block is one small piece of work with checks that must pass before its output is trusted:
//   { id, title, criteria, maxChars?, run(ctx) -> { work, notes? }, checks: [{ name, check(work) -> true | string }] }
// run() is the author. It receives ctx = { attempt, feedback, verified }:
//   attempt  0 for the first try, 1 and 2 for fix rounds
//   feedback null on the first try, otherwise the list of problems found last time
//   verified outputs of earlier blocks that passed (never unverified ones)
// The judge is a separate function with a fresh context: judge({ blockId, criteria, work }) -> { verdict: 'pass'|'fail', findings: [] }.
// It never receives the author's notes, history or conclusion.

export const MAX_FIX_ROUNDS = 2;
export const DEFAULT_MAX_CHARS = 4000;

/** Reasons a block definition is rejected before anything runs. */
export function validateBlock(b) {
  const problems = [];
  if (!b || typeof b !== 'object') return ['block is not an object'];
  if (!b.id || typeof b.id !== 'string') problems.push('block needs a string id');
  if (typeof b.run !== 'function') problems.push(`${b.id}: block needs a run() function`);
  if (!b.criteria || typeof b.criteria !== 'string') problems.push(`${b.id}: block needs written criteria for the judge`);
  if (!Array.isArray(b.checks) || b.checks.length === 0) problems.push(`${b.id}: block needs at least one code check (code checks come before any judge)`);
  else for (const c of b.checks) if (!c || typeof c.check !== 'function' || !c.name) problems.push(`${b.id}: every check needs a name and a check() function`);
  return problems;
}

/** Run code checks. Returns the list of problems (empty = pass). A check that throws counts as a failure. */
export function runChecks(block, work) {
  const problems = [];
  const max = block.maxChars ?? DEFAULT_MAX_CHARS;
  const size = typeof work === 'string' ? work.length : JSON.stringify(work ?? null).length;
  if (size > max) problems.push(`size: the work is ${size} characters; a block may hold at most ${max}. Split it into smaller blocks.`);
  for (const c of block.checks) {
    let r;
    try { r = c.check(work); } catch (e) { r = `the check threw: ${e.message}`; }
    if (r !== true) problems.push(`${c.name}: ${typeof r === 'string' ? r : 'failed'}`);
  }
  return problems;
}

/**
 * Run blocks in order. Stops at the first block that cannot be verified within the fix limit (escalates).
 * options: { judge, maxFixRounds = 2 }
 * Returns { status: 'verified'|'escalated', blocks: [...], verified: {id: work}, escalation }.
 */
export async function runBlocks(blocks, { judge, maxFixRounds = MAX_FIX_ROUNDS } = {}) {
  if (typeof judge !== 'function') throw new Error('A judge function is required. Use stubJudge() in tests.');
  const rounds = Math.min(maxFixRounds, MAX_FIX_ROUNDS);
  const all = [];
  for (const b of blocks) { const p = validateBlock(b); if (p.length) throw new Error(p.join('; ')); }
  const ids = blocks.map((b) => b.id);
  if (new Set(ids).size !== ids.length) throw new Error('Block IDs must be unique.');

  const verified = {};
  const report = { status: 'verified', blocks: [], verified, escalation: null };
  for (const block of blocks) {
    const entry = { id: block.id, title: block.title ?? block.id, status: 'not-run', attempts: 0, fixRounds: 0, history: [] };
    report.blocks.push(entry);
    if (report.status === 'escalated') continue; // nothing after an escalation runs
    let feedback = null;
    for (let attempt = 0; attempt <= rounds; attempt++) {
      entry.attempts = attempt + 1;
      entry.fixRounds = attempt;
      let out;
      try { out = await block.run({ attempt, feedback, verified: { ...verified } }); }
      catch (e) { out = null; feedback = [`run: the author step threw: ${e.message}`]; entry.history.push({ attempt, codeProblems: feedback, judge: null }); continue; }
      const work = out?.work;
      const codeProblems = runChecks(block, work);
      const rec = { attempt, codeProblems, judge: null };
      entry.history.push(rec);
      if (codeProblems.length) { feedback = codeProblems; continue; } // code checks first: the judge is not asked
      // Fresh context: a frozen copy with only the three allowed fields.
      const input = Object.freeze({ blockId: block.id, criteria: block.criteria, work: structuredClone(work) });
      let j;
      try { j = await judge(input); } catch (e) { j = { verdict: 'fail', findings: [`the judge failed to run: ${e.message}`] }; }
      const verdict = j?.verdict === 'pass' ? 'pass' : 'fail';
      rec.judge = { verdict, findings: j?.findings ?? [] };
      if (verdict === 'pass') { entry.status = 'verified'; verified[block.id] = work; break; }
      feedback = (j?.findings?.length ? j.findings : ['the judge rejected the work without findings']).map((x) => `judge: ${x}`);
    }
    if (entry.status !== 'verified') {
      entry.status = 'escalated';
      report.status = 'escalated';
      const last = entry.history[entry.history.length - 1];
      report.escalation = {
        blockId: block.id,
        message: `Block "${block.id}" was not verified after ${entry.fixRounds} fix round${entry.fixRounds === 1 ? '' : 's'}. Ask the founder how to proceed.`,
        lastProblems: last.codeProblems.length ? last.codeProblems : (last.judge?.findings ?? []),
      };
    }
  }
  return report;
}

/** Deterministic stand-in for a fresh-context reviewer. rules: [(work, criteria) -> string | null] (string = finding). */
export function stubJudge(rules = []) {
  return async ({ work, criteria }) => {
    const findings = rules.map((r) => r(work, criteria)).filter(Boolean);
    return { verdict: findings.length ? 'fail' : 'pass', findings };
  };
}

/** Plain-text report for the evidence ledger. */
export function formatReport(report) {
  const lines = [`Result: ${report.status}`];
  for (const b of report.blocks) {
    lines.push(`- ${b.id}: ${b.status} (${b.attempts} attempt${b.attempts === 1 ? '' : 's'}, ${b.fixRounds} fix round${b.fixRounds === 1 ? '' : 's'})`);
    for (const h of b.history) {
      for (const p of h.codeProblems) lines.push(`    attempt ${h.attempt + 1} code check failed: ${p}`);
      if (h.judge && h.judge.verdict === 'fail') for (const f of h.judge.findings) lines.push(`    attempt ${h.attempt + 1} judge: ${f}`);
    }
  }
  if (report.escalation) lines.push(`ESCALATE: ${report.escalation.message}`);
  return lines.join('\n');
}
