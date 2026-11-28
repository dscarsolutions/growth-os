// Readers for the fixed instance file formats (see modules/M01 and core/templates).
import fs from 'node:fs';
import path from 'node:path';
import { readIf, isDir, parseTables, parseFrontmatter, sectionText, parseCsv, parseDate } from './common.mjs';

export const STATES = ['proposed', 'built', 'tested', 'reviewed', 'approved', 'published', 'measured', 'outcome-accepted'];
export const REQUIRED_EVIDENCE = {
  proposed: ['brief'],
  built: ['commit', 'draft-id', 'file'],
  tested: ['test-report'],
  reviewed: ['review'],
  approved: ['approval'],
  published: ['live-check'],
  measured: ['read-back'],
  'outcome-accepted': ['acceptance'],
};
export const normType = (s) => String(s || '').toLowerCase().replace(/[`*]/g, '').trim().replace(/[\s_]+/g, '-');
export const stripTicks = (s) => String(s || '').replace(/[`*]/g, '').trim();

export const LEDGER_SECTIONS = [
  ['Decisions', 'decision'], ['Rules', 'rule'], ['Permissions', 'permission'],
  ['Authority matrix', 'authority'], ['Missed log', 'missed'],
];
export const LEDGER_COLS = ['ID', 'Date (UTC)', 'Type', 'Statement', 'Scope', 'Expires', 'Source', 'Status'];
export const EVIDENCE_COLS = ['EV', 'Date (UTC)', 'Item', 'State claimed', 'Evidence type', 'Artefact', 'Produced by', 'Verified by', 'Notes'];

/** Parse memory/DECISIONS.md text. Returns { rows, sections, problems }. */
export function parseLedger(text) {
  const tables = parseTables(text);
  const rows = [];
  const problems = [];
  const sections = {};
  for (const [name] of LEDGER_SECTIONS) {
    const t = tables.find((x) => x.section.toLowerCase() === name.toLowerCase());
    if (!t) { problems.push({ kind: 'missing-section', section: name }); continue; }
    sections[name] = t;
    if (t.header.join('|') !== LEDGER_COLS.join('|')) problems.push({ kind: 'bad-header', section: name, header: t.header });
    for (const r of t.rows) rows.push({ ...r, section: name, id: r.ID });
  }
  return { rows, sections, problems };
}
export function readLedger(root) {
  const text = readIf(path.join(root, 'memory', 'DECISIONS.md'));
  if (text === null) return null;
  return parseLedger(text);
}

export function parseEvidence(text) {
  const t = parseTables(text).find((x) => x.header[0] === 'EV');
  if (!t) return { rows: [], header: null };
  return { rows: t.rows.map((r) => ({ ...r, id: r.EV })), header: t.header };
}
export function readEvidence(root) {
  const text = readIf(path.join(root, 'evidence', 'EVIDENCE.md'));
  return text === null ? null : parseEvidence(text);
}

/** projects/<id>-<slug>/PROJECT.md -> [{dir,file,data,stages:[{done,state,evs,line}]}] */
export function readProjects(root) {
  const base = path.join(root, 'projects');
  if (!isDir(base)) return [];
  const out = [];
  for (const d of fs.readdirSync(base).sort()) {
    const file = path.join(base, d, 'PROJECT.md');
    const text = readIf(file);
    if (text === null) continue;
    const { data, body } = parseFrontmatter(text);
    const stages = [];
    const sec = sectionText(body, 'Stages') || '';
    sec.split(/\r?\n/).forEach((l, i) => {
      const m = /^\s*[-*]\s*\[( |x|X)\]\s*([A-Za-z-]+)\s*(?:[—–-]+\s*(.*))?$/.exec(l);
      if (m) stages.push({ done: m[1].toLowerCase() === 'x', state: m[2].toLowerCase(), evs: (m[3] || '').match(/EV-\d{4}/g) || [], line: i });
    });
    out.push({ dir: d, file: `projects/${d}/PROJECT.md`, data, stages, hasFrontmatter: data !== null });
  }
  return out;
}

/** changes/CHG-*\/BRIEF.md -> [{dir,file,data,readback}] */
export function readBriefs(root) {
  const base = path.join(root, 'changes');
  if (!isDir(base)) return [];
  const out = [];
  for (const d of fs.readdirSync(base).sort()) {
    if (!/^CHG-\d{4}/.test(d)) continue;
    const text = readIf(path.join(base, d, 'BRIEF.md'));
    const rb = readIf(path.join(base, d, 'READBACK.md'));
    out.push({
      dir: d, file: `changes/${d}/BRIEF.md`,
      data: text === null ? null : parseFrontmatter(text).data,
      hasBrief: text !== null,
      readback: rb === null ? null : parseFrontmatter(rb).data,
      hasReadback: rb !== null,
    });
  }
  return out;
}

export function readRegistry(root) {
  const text = readIf(path.join(root, 'knowledge', 'automation-registry.md'));
  if (text === null) return null;
  const t = parseTables(text).find((x) => x.header[0] === 'AUTO');
  if (!t) return { rows: [], missingTable: true };
  const statusKey = t.header.find((h) => /^status/i.test(h));
  const recKey = t.header.find((h) => /^last reconciled/i.test(h));
  return { rows: t.rows.map((r) => ({ ...r, id: r.AUTO, status: (r[statusKey] || '').toLowerCase().replace(/[`*]/g, '').trim(), reconciled: (r[recKey] || '').trim() })), statusKey, recKey };
}

export function readClaims(root) {
  const text = readIf(path.join(root, 'knowledge', 'claims.md'));
  if (text === null) return null;
  const never = (sectionText(text, 'Never say') || '').split(/\r?\n/)
    .map((l) => /^\s*[-*]\s+(.+?)\s*$/.exec(l)).filter(Boolean)
    .map((m) => m[1].replace(/^[`"'“”]+|[`"'“”]+$/g, '').trim()).filter((t) => t && !t.startsWith('(') && !t.startsWith('<'));
  const t = parseTables(text).find((x) => x.section.toLowerCase() === 'approved claims');
  return { neverSay: never, claims: t ? t.rows : [] };
}

export function readMetrics(root) {
  const text = readIf(path.join(root, 'metrics', 'readings.csv'));
  if (text === null) return null;
  const rows = parseCsv(text);
  return { header: rows[0] || [], rows: rows.slice(1).map((r, i) => ({ line: i + 2, date: r[0] ?? '', metric: r[1] ?? '', value: r[2] ?? '', source: r[3] ?? '', note: r[4] ?? '' })) };
}

export function readActivation(root) {
  const text = readIf(path.join(root, 'plan', 'activation.md'));
  if (text === null) return null;
  const t = parseTables(text).find((x) => x.header[0] === 'Module');
  return t ? t.rows : [];
}

export { parseDate };
