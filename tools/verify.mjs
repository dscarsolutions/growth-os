#!/usr/bin/env node
// verify.mjs - the Growth OS verify checker. Run before every checkpoint and every release.
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  parseArgs, isMain, runCli, readIf, isDir, isFile, Findings, formatFindings, exitFor,
  parseDate, nowMs, endOfDay, DAY, wordRegex, listFiles, rel, isoDay,
} from './lib/common.mjs';
import {
  STATES, REQUIRED_EVIDENCE, normType, stripTicks, readLedger, readEvidence, readProjects,
  readBriefs, readRegistry, readClaims, readMetrics,
} from './lib/instance.mjs';
import { scanTree, loadDenylist } from './privacy-guard.mjs';
import { lintLedger } from './ledger-lint.mjs';

const HELP = `
verify - check that a Growth OS instance can be trusted. Fails on:
  state-evidence      a state set without its required evidence type (or a stage that cites the wrong or no EV row)
  artefact-missing    an EV row whose artefact file does not exist
  review-independence a "reviewed" row where Verified by is empty or the same as Produced by
  test-integrity      a tested report with failed, skipped or todo above 0 (unless Notes cite an approval DEC),
                      an unreadable report, or a test count lower than the previous report for the same item
  brief               a live/reading/closed change brief without approval, or with missing fields or read-back
  readback-overdue    a live brief whose window has ended with no READBACK.md
  brief-overlap       two live briefs on one asset with overlapping windows
  published-no-brief  a "published" EV row that names no existing CHG brief and is not in changes/UNMEASURED.md
  registry-stale      an automation marked "on" and reconciled more than 7 days ago (or never)
  privacy             privacy guard hits (secrets, personal data, banned terms)
  ledger-*            ledger format errors, expired permissions, ledger edited instead of appended
  project-stale       PROJECT.md "updated" older than its stale_after_days
  claim-check         WARNING only: claim-like sentences (best, guarantee, certified, %, made in, organic, ratings) in
                      evidence/live/ or changes/*/copy* that do not contain an approved claim from knowledge/claims.md
  never-say           a never-say term inside evidence/live/ or changes/*/copy*
  review-cadence      newest reviews/weekly-review-*.md older than 8 days, newest reviews/walk-test-*.md older than 35 days,
                      newest reviews/business-review-*.md older than 100 days (only if one exists)
  metrics             a metric row with 0 marked not measured, or a blank value
  instance-structure  a required instance file is missing

Usage:
  node tools/verify.mjs [--root <instance folder>] [--today YYYY-MM-DD] [--denylist <file>] [--allow-path <p>]...
                        [--base-dir <folder with the previous ledger copies>]
  node tools/verify.mjs --framework [--root <framework folder>]    (runs framework-check)

Exit code: 0 clean, 1 findings, 2 usage error. WARNINGs never fail the run.
`;

const REG_MAX_DAYS = 7;
const REVIEW_CADENCE = [
  { prefix: 'weekly-review', days: 8, label: 'weekly review', required: false },
  { prefix: 'walk-test', days: 35, label: 'walk test', required: false },
  { prefix: 'business-review', days: 100, label: 'business review', required: false },
];

/** Newest dated review file per kind (date taken from the file name, YYYY-MM-DD). */
export function checkReviewCadence(root, now, f) {
  const dir = path.join(root, 'reviews');
  if (!isDir(dir)) return;
  const names = listFiles(dir).map((p) => path.basename(p));
  for (const { prefix, days, label } of REVIEW_CADENCE) {
    const re = new RegExp('^' + prefix + '-(\\d{4}-?\\d{2}-?\\d{2})[^/]*\\.md$');
    const dated = names.map((n) => ({ n, m: re.exec(n) })).filter((x) => x.m).map((x) => ({ n: x.n, t: parseDate(x.m[1].replace(/^(\d{4})-?(\d{2})-?(\d{2})$/, '$1-$2-$3')) })).filter((x) => x.t !== null);
    if (!dated.length) continue; // nothing to measure; business-review is only checked when one exists
    const newest = dated.reduce((a, b) => (b.t > a.t ? b : a));
    const age = Math.floor((now - newest.t) / DAY);
    if (age > days) f.error('review-cadence', 'reviews/' + newest.n, `The newest ${label} is ${age} days old. The limit is ${days} days. Do the ${label} and save it under reviews/.`);
  }
}

// Claim-like language (proposal 6.7, WARNING level). A sentence is flagged unless it contains an approved claim text.
const CLAIM_PATTERNS = [
  ['superlative', /\b(best|#\s?1|no\.?\s?1|number one|leading|top[- ]rated|finest|unrivall?ed|world[- ]class|most popular)\b/i],
  ['guarantee', /\b(guarantee[ds]?|risk[- ]free|money[- ]back)\b/i],
  ['certification', /\b(certified|certification|accredited|licen[sc]ed|award[- ]winning|approved by)\b/i],
  ['percentage', /\d+(\.\d+)?\s?%/],
  ['origin or material', /\b(made in|organic|sustainabl[ey]|eco[- ]friendly|handmade|vegan|recycled|fair[- ]trade)\b/i],
  ['rating', /\b\d(\.\d)?\s?(\/\s?5|out of 5|stars?)\b|\b(rated|reviews?)\b/i],
];
export const normClaim = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}%#]+/gu, ' ').trim();
export function claimLike(sentence) {
  for (const [label, re] of CLAIM_PATTERNS) if (re.test(sentence)) return label;
  return null;
}
/** Split text into sentences with the 1-based line each starts on. */
export function splitSentences(text) {
  const out = [];
  text.split(/\r?\n/).forEach((l, i) => {
    for (const part of l.split(/(?<=[.!?])\s+/)) if (part.trim()) out.push({ text: part, line: i + 1 });
  });
  return out;
}

const CLOSED_STATES =['outcome-accepted', 'closed', 'done', 'archived'];

const urlLike = (s) => /^https?:\/\//i.test(s);

function reportCounts(text) {
  const c = {};
  const keys = { tests: 'tests', pass: 'pass', passed: 'pass', fail: 'fail', failed: 'fail', skipped: 'skip', skip: 'skip', todo: 'todo', cancelled: 'cancel' };
  for (const m of text.matchAll(/^\s*#?\s*(tests|passed|pass|failed|fail|skipped|skip|todo|cancelled)\s*[:=]?\s*(\d+)\s*$/gim)) c[keys[m[1].toLowerCase()]] = Number(m[2]);
  for (const m of text.matchAll(/(\d+)\s+(passed|failed|skipped|todo|pending)\b/gi)) {
    const k = { passed: 'pass', failed: 'fail', skipped: 'skip', todo: 'todo', pending: 'skip' }[m[1 + 1].toLowerCase()];
    if (c[k] === undefined) c[k] = Number(m[1]);
  }
  if (c.pass === undefined && c.tests === undefined) return null;
  const n = (k) => c[k] ?? 0;
  const total = c.tests ?? n('pass') + n('fail') + n('skip') + n('todo') + n('cancel');
  return { total, pass: n('pass'), fail: n('fail') + n('cancel'), skip: n('skip'), todo: n('todo') };
}
export { reportCounts };

function need(f, root, file) {
  if (!isFile(path.join(root, file))) { f.error('instance-structure', file, 'Required instance file is missing.'); return false; }
  return true;
}

export function verifyInstance(root, opts = {}) {
  const f = new Findings();
  const now = nowMs(opts);
  const ledger = readLedger(root);
  const evidence = readEvidence(root);
  for (const file of ['memory/DECISIONS.md', 'evidence/EVIDENCE.md', 'knowledge/automation-registry.md', 'knowledge/claims.md', 'metrics/readings.csv']) need(f, root, file);

  // Ledger format, expiry and append-only.
  lintLedger(root, { findings: f, today: opts.today, 'base-dir': opts['base-dir'] });

  const decById = new Map((ledger?.rows || []).map((r) => [r.id, r]));
  const currentDec = (id) => decById.get(id)?.Status?.trim() === 'current';
  const evRows = evidence?.rows || [];
  const evById = new Map(evRows.map((r) => [r.id, r]));

  // EV rows: state/type, artefact, independence, test integrity.
  const lastTested = new Map();
  evRows.forEach((r) => {
    const at = `evidence/EVIDENCE.md:${r._line}`;
    const state = normType(r['State claimed']);
    const type = normType(r['Evidence type']);
    if (!STATES.includes(state)) {
      f.error('state-evidence', at, `${r.id}: state "${r['State claimed']}" is not one of ${STATES.join(', ')}.`);
    } else if (!REQUIRED_EVIDENCE[state].includes(type)) {
      f.error('state-evidence', at, `${r.id}: state "${state}" needs evidence of type ${REQUIRED_EVIDENCE[state].join(' or ')}, but the row says "${r['Evidence type'] || '(empty)'}".`);
    }
    const art = stripTicks(r.Artefact);
    const idType = ['commit', 'draft-id'].includes(type);
    if (!art || art === '-') f.error('artefact-missing', at, `${r.id}: Artefact is empty.`);
    else if (!idType && !urlLike(art) && !isFile(path.join(root, art))) f.error('artefact-missing', at, `${r.id}: artefact "${art}" does not exist in the repository.`);

    if (state === 'tested' && r['Verified by'].trim() && r['Verified by'].trim().toLowerCase() === r['Produced by'].trim().toLowerCase()) {
      f.error('review-independence', at, `${r.id}: the test report was verified by its producer (${r['Produced by']}). A different session must re-run or check it.`);
    }
    if (state === 'reviewed') {
      const by = r['Verified by'].trim().toLowerCase();
      if (!by || by === '-') f.error('review-independence', at, `${r.id}: a review needs a "Verified by" reviewer.`);
      else if (by === r['Produced by'].trim().toLowerCase()) f.error('review-independence', at, `${r.id}: the reviewer (${r['Verified by']}) is the same as the author. Use a different model or a fresh context.`);
    }

    if (state === 'tested') {
      const item = r.Item.trim().toLowerCase();
      if (urlLike(art) || !art || art === '-') { f.error('test-integrity', at, `${r.id}: the test report must be a saved file in the repository.`); return; }
      const text = readIf(path.join(root, art));
      if (text === null) return; // reported as artefact-missing
      const counts = reportCounts(text);
      if (!counts) { f.error('test-integrity', at, `${r.id}: cannot read test counts from ${art}. The report must show passed, failed and skipped counts.`); return; }
      const cited = (r.Notes.match(/DEC-\d{4}/g) || []);
      const approved = cited.some((d) => currentDec(d));
      if (cited.length && !approved) f.error('test-integrity', at, `${r.id}: Notes cite ${cited.join(', ')} but no current ledger row has that ID.`);
      if ((counts.fail > 0 || counts.skip > 0 || counts.todo > 0) && !approved) {
        f.error('test-integrity', at, `${r.id}: report has ${counts.fail} failed, ${counts.skip} skipped, ${counts.todo} todo. All must be 0 unless the Notes cite the DEC that approves the exception.`);
      }
      const prev = lastTested.get(item);
      if (prev && counts.total < prev.total && !/reason/i.test(r.Notes)) {
        f.error('test-integrity', at, `${r.id}: test count dropped from ${prev.total} (${prev.id}) to ${counts.total}. Add "reason: ..." to Notes or restore the tests.`);
      }
      lastTested.set(item, { id: r.id, total: counts.total });
    }
  });

  // Projects: stage evidence and staleness.
  for (const p of readProjects(root)) {
    if (!p.hasFrontmatter) { f.error('project-stale', p.file, 'PROJECT.md has no YAML frontmatter.'); continue; }
    const d = p.data;
    for (const s of p.stages) {
      if (!s.done) continue;
      const at = p.file;
      if (!STATES.includes(s.state)) { f.error('state-evidence', at, `Checked stage "${s.state}" is not a valid state.`); continue; }
      if (!s.evs.length) { f.error('state-evidence', at, `Stage "${s.state}" is checked but cites no EV row.`); continue; }
      const ok = s.evs.some((id) => {
        const r = evById.get(id);
        return r && normType(r['State claimed']) === s.state && REQUIRED_EVIDENCE[s.state].includes(normType(r['Evidence type']));
      });
      if (!ok) f.error('state-evidence', at, `Stage "${s.state}" cites ${s.evs.join(', ')}, but no cited row claims state "${s.state}" with the required evidence type.`);
    }
    if (d.state && STATES.includes(d.state) && STATES.indexOf(d.state) > 0 && !p.stages.some((s) => s.done && s.state === d.state)) {
      f.error('state-evidence', p.file, `Frontmatter state is "${d.state}" but that stage is not checked with evidence.`);
    }
    if (d.state && !STATES.includes(d.state) && !CLOSED_STATES.includes(d.state)) f.error('state-evidence', p.file, `state "${d.state}" is not a valid state.`);
    if (CLOSED_STATES.includes(d.state)) continue;
    const upd = parseDate(d.updated || '');
    const limit = Number(d.stale_after_days || 14);
    if (upd === null) f.error('project-stale', p.file, `"updated" (${d.updated || 'empty'}) must be YYYY-MM-DDTHH:MMZ.`);
    else if ((now - upd) / DAY > limit) f.error('project-stale', p.file, `Last updated ${d.updated}, which is ${Math.floor((now - upd) / DAY)} days ago. The limit is ${limit} days. Update the status or close the project.`);
  }

  // Change briefs.
  const briefs = readBriefs(root);
  const needKeys = ['id', 'asset', 'metric', 'baseline', 'expected_effect', 'window_start', 'window_end', 'pass_rule', 'fail_rule', 'rollback', 'approval', 'status'];
  const live = [];
  for (const b of briefs) {
    if (!b.hasBrief || !b.data) { f.error('brief', b.file, 'BRIEF.md is missing or has no frontmatter.'); continue; }
    const d = b.data;
    const missing = needKeys.filter((k) => !String(d[k] ?? '').trim());
    if (missing.length) f.error('brief', b.file, `Brief is missing: ${missing.join(', ')}.`);
    if (!['proposed', 'live', 'reading', 'closed', 'unmeasured'].includes(d.status)) f.error('brief', b.file, `status "${d.status}" must be proposed, live, reading, closed or unmeasured.`);
    const ws = parseDate(d.window_start || ''), we = parseDate(d.window_end || '');
    if (d.window_start && ws === null || d.window_end && we === null) f.error('brief', b.file, 'window_start and window_end must be YYYY-MM-DD.');
    else if (ws !== null && we !== null && we < ws) f.error('brief', b.file, 'window_end is before window_start.');
    if (['live', 'reading', 'closed'].includes(d.status)) {
      const ap = String(d.approval || '').trim();
      if (/^DEC-\d{4}$/.test(ap)) {
        if (!decById.has(ap)) f.error('brief', b.file, `approval ${ap} is not in the ledger.`);
        else if (!currentDec(ap)) f.error('brief', b.file, `approval ${ap} is not current (it is ${decById.get(ap).Status}).`);
      } else if (!/^n\/a:\s*\S+/i.test(ap)) f.error('brief', b.file, `A ${d.status} brief needs an approval (a DEC ID) or "n/a: reason". Found: "${ap || 'empty'}".`);
    }
    if (d.status === 'live' && we !== null && endOfDay(we) < now && !b.hasReadback) {
      f.error('readback-overdue', b.file, `The window ended ${d.window_end} and there is no READBACK.md. Write the read-back now.`);
    }
    if (['reading', 'closed'].includes(d.status)) {
      const rb = b.readback;
      if (!rb) f.error('brief', b.file, `Status is ${d.status} but READBACK.md is missing or has no frontmatter.`);
      else {
        const miss = ['id', 'reading', 'source', 'read_on', 'result', 'label_result'].filter((k) => !String(rb[k] ?? '').trim());
        if (miss.length) f.error('brief', b.file.replace('BRIEF', 'READBACK'), `Read-back is missing: ${miss.join(', ')}.`);
        if (rb.result && !['pass', 'fail', 'inconclusive'].includes(rb.result)) f.error('brief', b.file.replace('BRIEF', 'READBACK'), `result "${rb.result}" must be pass, fail or inconclusive.`);
        if (rb.label_result && !['LOCAL-PROVEN', 'LOCAL-OBSERVED', 'LOCAL-REJECTED', 'none'].includes(rb.label_result)) f.error('brief', b.file.replace('BRIEF', 'READBACK'), `label_result "${rb.label_result}" is not a valid label.`);
      }
    }
    if (d.status === 'live' && ws !== null && we !== null) live.push({ file: b.file, asset: String(d.asset).trim().toLowerCase(), ws, we, id: d.id || b.dir });
  }
  for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
    const a = live[i], c = live[j];
    if (a.asset === c.asset && a.ws <= c.we && c.ws <= a.we) {
      f.error('brief-overlap', a.file, `Live briefs ${a.id} and ${c.id} change the same asset (${a.asset}) in overlapping windows. Finish one first.`);
    }
  }

  // Published rows must trace to a brief or the UNMEASURED log.
  const unmeasured = (readIf(path.join(root, 'changes', 'UNMEASURED.md')) || '').toLowerCase();
  const briefIds = new Set(briefs.map((b) => b.dir.match(/^CHG-\d{4}/)[0]));
  evRows.forEach((r) => {
    if (normType(r['State claimed']) !== 'published') return;
    const at = `evidence/EVIDENCE.md:${r._line}`;
    const refs = `${r.Item} ${r.Notes}`.match(/CHG-\d{4}/g) || [];
    if (refs.length) {
      const bad = refs.filter((x) => !briefIds.has(x));
      if (bad.length) f.error('published-no-brief', at, `${r.id}: published change cites ${bad.join(', ')}, which has no brief folder.`);
    } else if (!unmeasured.includes(r.Item.trim().toLowerCase())) {
      f.error('published-no-brief', at, `${r.id}: "${r.Item}" is published but names no change brief (CHG-nnnn) and is not in changes/UNMEASURED.md.`);
    }
  });

  // Automation registry.
  const reg = readRegistry(root);
  if (reg) {
    if (reg.missingTable) f.error('registry-stale', 'knowledge/automation-registry.md', 'No automation table found (first column AUTO).');
    for (const r of reg.rows || []) {
      if (r.status !== 'on') continue;
      const t = parseDate(r.reconciled);
      if (t === null) f.error('registry-stale', 'knowledge/automation-registry.md', `${r.id} is on but has no valid "Last reconciled" date (found "${r.reconciled}").`);
      else if ((now - t) / DAY > REG_MAX_DAYS) f.error('registry-stale', 'knowledge/automation-registry.md', `${r.id} is on and was last reconciled ${r.reconciled}, more than ${REG_MAX_DAYS} days ago. Reconcile it against the platform's own list.`);
    }
  }

  // Privacy guard.
  const deny = opts.denylistText ? loadDenylist(opts.denylistText) : [];
  scanTree(root, { findings: f, denylist: deny, allowPaths: opts.allowPaths || [] });

  // Never-say terms in public copy.
  const claims = readClaims(root);
  const files = [];
  {
    const liveDir = path.join(root, 'evidence', 'live');
    if (isDir(liveDir)) files.push(...listFiles(liveDir));
    const chg = path.join(root, 'changes');
    if (isDir(chg)) {
      for (const f2 of listFiles(chg)) {
        const parts = rel(chg, f2).split('/');
        if (parts.length >= 2 && parts.slice(1).some((p) => /^copy/i.test(p))) files.push(f2);
      }
    }
  }
  if (claims) {
    const approved = claims.claims.map((c) => normClaim(c['Claim text'])).filter(Boolean);
    for (const file of files) {
      const text = readIf(file) ?? '';
      let line = 1;
      for (const s of splitSentences(text)) {
        const hit = claimLike(s.text);
        if (hit && !approved.some((a) => normClaim(s.text).includes(a))) {
          f.warn('claim-check', `${rel(root, file)}:${s.line}`, `Possible ${hit} claim not found in knowledge/claims.md: "${s.text.trim().slice(0, 90)}". Add it to Approved claims with evidence and a decision, or remove it.`);
        }
        line = s.line;
      }
    }
  }
  if (claims && claims.neverSay.length) {
    for (const file of files) {
      const text = readIf(file) ?? '';
      for (const term of claims.neverSay) {
        const re = wordRegex(term);
        text.split(/\r?\n/).forEach((line, i) => {
          if (re.test(line)) f.error('never-say', `${rel(root, file)}:${i + 1}`, `Never-say term "${term}" appears in public copy. Remove it or change the claims file through a decision.`);
          re.lastIndex = 0;
        });
      }
    }
  }

  checkReviewCadence(root, now, f);

  // Metrics.
  const m = readMetrics(root);
  if (m) {
    if (m.header.join(',') !== 'date,metric,value,source,note') f.error('metrics', 'metrics/readings.csv', 'Header must be exactly: date,metric,value,source,note.');
    for (const r of m.rows) {
      const at = `metrics/readings.csv:${r.line}`;
      const v = r.value.trim();
      if (parseDate(r.date) === null) f.error('metrics', at, `Date "${r.date}" must be YYYY-MM-DD.`);
      if (!v) f.error('metrics', at, `${r.metric}: value is blank. Write a number or "not-measured" with the reason and fix date.`);
      else if (/^0+(\.0+)?$/.test(v) && /not[ -]?measured|unmeasured|no data|unknown|n\/a/i.test(r.note)) f.error('metrics', at, `${r.metric}: value 0 is marked as not measured. Unknown is never zero; write "not-measured".`);
      else if (v === 'not-measured' && !(r.note.trim() && /\d{4}-\d{2}-\d{2}/.test(r.note))) f.error('metrics', at, `${r.metric}: "not-measured" needs a note with the reason and a fix date (YYYY-MM-DD).`);
    }
  }
  return f;
}

export async function main(argv) {
  const o = parseArgs(argv, { bool: ['framework'], string: ['root', 'today', 'denylist', 'base-dir'], multi: ['allow-path'] });
  if (o.help) { console.log(HELP.trim()); return 0; }
  const root = path.resolve(o.root || process.cwd());
  if (!isDir(root)) throw new Error(`Folder not found: ${root}`);
  if (o.framework) {
    const script = path.join(path.dirname(fileURLToPath(import.meta.url)), 'framework-check.mjs');
    const r = spawnSync(process.execPath, [script, '--root', root], { stdio: 'inherit' });
    return r.status ?? 2;
  }
  let denylistText;
  if (o.denylist) {
    denylistText = readIf(path.resolve(o.denylist));
    if (denylistText === null) throw new Error(`Denylist file not found: ${o.denylist}`);
  }
  const f = verifyInstance(root, { today: o.today, denylistText, allowPaths: o['allow-path'], 'base-dir': o['base-dir'] ? path.resolve(o['base-dir']) : undefined });
  console.log(formatFindings(f.items));
  if (!f.errors.length) console.log(`verify passed on ${isoDay(nowMs({ today: o.today }))}. Safe to checkpoint.`);
  return exitFor(f.items);
}

if (isMain(import.meta.url)) await runCli(main);
