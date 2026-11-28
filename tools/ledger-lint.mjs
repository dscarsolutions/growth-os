#!/usr/bin/env node
// ledger-lint.mjs - checks memory/DECISIONS.md and evidence/EVIDENCE.md follow the fixed, append-only format.
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs, isMain, runCli, readIf, Findings, formatFindings, exitFor, parseDate, nowMs, endOfDay, isDir, isFile } from './lib/common.mjs';
import { parseLedger, parseEvidence, LEDGER_SECTIONS, LEDGER_COLS, EVIDENCE_COLS } from './lib/instance.mjs';

const HELP = `
ledger-lint - check the decision ledger and evidence ledger.

Usage: node tools/ledger-lint.mjs [--root <instance folder>] [--base-dir <folder>] [--today YYYY-MM-DD]

Checks:
  * all five sections exist with the fixed columns
  * IDs are DEC-0001, DEC-0002 ... unique, with no gaps (one sequence across sections)
  * Type is decision|rule|permission|authority|missed and matches its section
  * dates are valid, Expires is a date, "standing" or "-"
  * Status is current, withdrawn, expired or "superseded by DEC-nnnn" (target must exist)
  * permission rows have a Source and an Expires; an expired permission still "current" is flagged
  * evidence ledger: fixed columns, EV-0001 ... unique, no gaps
  * append-only: no row removed or edited (only a Status cell may move from "current" to another value).
    The previous version comes from "git show HEAD:<file>", or from --base-dir/<file> when given.
    If neither is available the check is SKIPPED with a WARNING.

Exit code: 0 clean, 1 findings, 2 usage error.
`;

const TYPES = LEDGER_SECTIONS.map(([, t]) => t);
const sectionType = Object.fromEntries(LEDGER_SECTIONS);
const num = (id, prefix) => { const m = new RegExp(`^${prefix}-(\\d{4})$`).exec(id); return m ? Number(m[1]) : null; };

function checkSequence(f, file, ids, prefix, label) {
  const seen = new Set();
  const nums = [];
  for (const id of ids) {
    const n = num(id, prefix);
    if (n === null) { f.error('ledger-id', file, `${label} "${id}" is not in the form ${prefix}-0001.`); continue; }
    if (seen.has(id)) { f.error('ledger-id', file, `${label} ${id} appears more than once. IDs must be unique.`); continue; }
    seen.add(id); nums.push(n);
  }
  if (nums.length) {
    const max = Math.max(...nums);
    const missing = [];
    for (let i = 1; i <= max; i++) if (!seen.has(`${prefix}-${String(i).padStart(4, '0')}`)) missing.push(`${prefix}-${String(i).padStart(4, '0')}`);
    if (missing.length) f.error('ledger-id', file, `IDs are not sequential. Missing: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? ' ...' : ''}.`);
  }
}

export function lintDecisions(text, now, f, file = 'memory/DECISIONS.md') {
  const { rows, problems } = parseLedger(text);
  for (const p of problems) {
    if (p.kind === 'missing-section') f.error('ledger-structure', file, `Section "## ${p.section}" with its table is missing.`);
    else f.error('ledger-structure', file, `The "${p.section}" table needs these columns: ${LEDGER_COLS.join(' | ')}.`);
  }
  checkSequence(f, file, rows.map((r) => r.id), 'DEC', 'ID');
  const ids = new Set(rows.map((r) => r.id));
  for (const r of rows) {
    const at = `${file}:${r._line}`;
    const type = r.Type.toLowerCase();
    if (!TYPES.includes(type)) f.error('ledger-type', at, `${r.id}: Type "${r.Type}" must be one of ${TYPES.join(', ')}.`);
    else if (type !== sectionType[r.section]) f.error('ledger-type', at, `${r.id}: Type "${type}" does not belong in the "${r.section}" section (expected "${sectionType[r.section]}").`);
    if (parseDate(r['Date (UTC)']) === null) f.error('ledger-date', at, `${r.id}: Date "${r['Date (UTC)']}" must be YYYY-MM-DD (optionally THH:MMZ).`);
    if (!r.Statement.trim()) f.error('ledger-field', at, `${r.id}: Statement is empty.`);
    const exp = r.Expires.trim();
    const expMs = parseDate(exp);
    if (!(exp === 'standing' || exp === '-' || (expMs !== null && !exp.includes('T')))) f.error('ledger-date', at, `${r.id}: Expires "${exp}" must be YYYY-MM-DD, "standing" or "-".`);
    const status = r.Status.trim();
    const sup = /^superseded by (DEC-\d{4})$/.exec(status);
    if (sup) {
      if (!ids.has(sup[1])) f.error('ledger-status', at, `${r.id}: superseded by ${sup[1]}, which is not in the ledger.`);
      if (sup[1] === r.id) f.error('ledger-status', at, `${r.id}: cannot supersede itself.`);
    } else if (!['current', 'withdrawn', 'expired'].includes(status)) {
      f.error('ledger-status', at, `${r.id}: Status "${status}" must be current, withdrawn, expired or "superseded by DEC-nnnn".`);
    }
    if (type === 'permission') {
      const src = r.Source.trim();
      if (!src || src === '-') f.error('ledger-permission', at, `${r.id}: a permission needs a Source (the log that quotes the founder).`);
      if (!exp || exp === '-') f.error('ledger-permission', at, `${r.id}: a permission needs an Expires date or "standing".`);
      else if (expMs !== null && status === 'current' && endOfDay(expMs) < now) {
        f.error('ledger-permission-expired', at, `${r.id}: permission expired on ${exp} but Status is still "current". Move it to "expired" or get a new permission.`);
      }
    }
  }
  return rows;
}

export function lintEvidence(text, f, file = 'evidence/EVIDENCE.md') {
  const { rows, header } = parseEvidence(text);
  if (!header) { f.error('ledger-structure', file, `The evidence table is missing. Columns: ${EVIDENCE_COLS.join(' | ')}.`); return rows; }
  if (header.join('|') !== EVIDENCE_COLS.join('|')) f.error('ledger-structure', file, `The evidence table needs these columns: ${EVIDENCE_COLS.join(' | ')}.`);
  checkSequence(f, file, rows.map((r) => r.id), 'EV', 'EV');
  for (const r of rows) {
    if (parseDate(r['Date (UTC)']) === null) f.error('ledger-date', `${file}:${r._line}`, `${r.id}: Date "${r['Date (UTC)']}" must be YYYY-MM-DD (optionally THH:MMZ).`);
  }
  return rows;
}

/** Compare old and new rows. mutable = column names that may change (only from "current"). */
export function compareAppendOnly(oldRows, newRows, { idKey, mutable = [], file, f }) {
  const byId = new Map(newRows.map((r) => [r[idKey], r]));
  for (const o of oldRows) {
    const n = byId.get(o[idKey]);
    if (!n) { f.error('ledger-append', file, `Row ${o[idKey]} was removed. The ledger is append-only: add a new row instead.`); continue; }
    if (o.section !== undefined && o.section !== n.section) f.error('ledger-append', file, `Row ${o[idKey]} moved to another section. Add a new row instead.`);
    const cols = Object.keys(o).filter((k) => !k.startsWith('_') && !['id', 'section'].includes(k));
    for (const c of cols) {
      if ((o[c] ?? '') === (n[c] ?? '')) continue;
      if (mutable.includes(c) && o[c].trim() === 'current') continue;
      f.error('ledger-append', file, `Row ${o[idKey]} was edited (column "${c}": "${o[c]}" became "${n[c]}"). Only a Status cell may change, and only from "current". Add a new row instead.`);
    }
  }
}

export function previousText(root, relFile, baseDir) {
  if (baseDir) {
    const t = readIf(path.join(baseDir, relFile));
    return t === null ? { skipped: `no previous copy of ${relFile} in ${baseDir}` } : { text: t };
  }
  try {
    const text = execFileSync('git', ['show', `HEAD:./${relFile}`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { text };
  } catch (e) {
    const err = String(e.stderr || e.message || '');
    if (e.code === 'ENOENT') return { skipped: 'git is not installed' };
    if (/not a git repository/i.test(err)) return { skipped: 'this folder is not inside a git repository' };
    if (/exists on disk, but not in|does not exist in 'HEAD'|invalid object name|unknown revision|bad revision|ambiguous argument/i.test(err)) return { skipped: `${relFile} has no committed version yet` };
    return { skipped: `git could not read the previous version (${err.trim().split('\n')[0]})` };
  }
}

/** Lint an instance root. Returns Findings. */
export function lintLedger(root, opts = {}) {
  const f = opts.findings || new Findings();
  const now = nowMs(opts);
  const files = [
    ['memory/DECISIONS.md', (t) => lintDecisions(t, now, f), (t) => parseLedger(t).rows, 'ID', ['Status']],
    ['evidence/EVIDENCE.md', (t) => lintEvidence(t, f), (t) => parseEvidence(t).rows, 'EV', []],
  ];
  for (const [file, lint, parse, idKey, mutable] of files) {
    const text = readIf(path.join(root, file));
    if (text === null) { f.error('ledger-structure', file, 'File is missing.'); continue; }
    lint(text);
    if (opts.skipAppend) continue;
    const prev = previousText(root, file, opts['base-dir'] || opts.baseDir);
    if (prev.skipped) {
      f.warn('ledger-append-skipped', file, `Append-only check SKIPPED: ${prev.skipped}. Compare the file with its last saved copy by hand (see tools/manual/ledger-lint.md).`);
      continue;
    }
    const oldRows = parse(prev.text).map((r) => ({ ...r, id: r[idKey] }));
    const newRows = parse(text).map((r) => ({ ...r, id: r[idKey] }));
    compareAppendOnly(oldRows, newRows, { idKey, mutable, file, f });
  }
  return f;
}

export async function main(argv) {
  const o = parseArgs(argv, { string: ['root', 'base-dir', 'today'] });
  if (o.help) { console.log(HELP.trim()); return 0; }
  const root = path.resolve(o.root || process.cwd());
  if (!isDir(root)) throw new Error(`Folder not found: ${root}`);
  const f = lintLedger(root, { today: o.today, 'base-dir': o['base-dir'] ? path.resolve(o['base-dir']) : undefined });
  console.log(formatFindings(f.items));
  return exitFor(f.items);
}

export { isFile };
if (isMain(import.meta.url)) await runCli(main);
