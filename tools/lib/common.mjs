// Shared helpers for the Growth OS tools. Zero dependencies (Node 20+).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const DAY = 86400000;

/** Parse argv. spec: { bool: [...], string: [...], multi: [...] }. Unknown options throw. */
export function parseArgs(argv, spec = {}) {
  const bool = new Set(spec.bool || []);
  const str = new Set(spec.string || []);
  const multi = new Set(spec.multi || []);
  const out = { _: [] };
  for (const m of multi) out[m] = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { out._.push(a); continue; }
    const eq = a.indexOf('=');
    const key = eq === -1 ? a.slice(2) : a.slice(2, eq);
    let val = eq === -1 ? undefined : a.slice(eq + 1);
    if (key === 'help') { out.help = true; continue; }
    if (bool.has(key)) { out[key] = true; continue; }
    if (str.has(key) || multi.has(key)) {
      if (val === undefined) {
        val = argv[++i];
        if (val === undefined) throw new Error(`Option --${key} needs a value.`);
      }
      if (multi.has(key)) out[key].push(val); else out[key] = val;
      continue;
    }
    throw new Error(`Unknown option --${key}. Run with --help to see the options.`);
  }
  return out;
}

export function isMain(metaUrl) {
  return !!process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === metaUrl;
}

/** Run a tool main(argv) and set the process exit code (0 clean, 1 findings, 2 usage error). */
export async function runCli(main) {
  try {
    process.exitCode = await main(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exitCode = 2;
  }
}

export function readIf(p) {
  try { return fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''); } catch { return null; }
}
export const exists = (p) => fs.existsSync(p);
export const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
export const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
export const rel = (root, p) => path.relative(root, p).split(path.sep).join('/');

/** Recursively list files (absolute paths), skipping named directories. */
export function listFiles(dir, { skipDirs = ['.git', 'node_modules'], filter } = {}) {
  const out = [];
  const walk = (d) => {
    let entries;
    try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const e of entries) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) { if (!skipDirs.includes(e.name)) walk(full); }
      else if (e.isFile() && (!filter || filter(full))) out.push(full);
    }
  };
  walk(dir);
  return out;
}

/** Findings collector. Level is ERROR (fails the run) or WARNING (reported, does not fail). */
export class Findings {
  constructor() { this.items = []; }
  error(check, file, message) { this.items.push({ level: 'ERROR', check, file, message }); }
  warn(check, file, message) { this.items.push({ level: 'WARNING', check, file, message }); }
  get errors() { return this.items.filter((f) => f.level === 'ERROR'); }
  get warnings() { return this.items.filter((f) => f.level === 'WARNING'); }
  checks() { return [...new Set(this.errors.map((f) => f.check))]; }
}

export function formatFindings(items) {
  const lines = items.map((f) => `${f.level} [${f.check}] ${f.file ? f.file + ': ' : ''}${f.message}`);
  const e = items.filter((f) => f.level === 'ERROR').length;
  const w = items.length - e;
  lines.push(e === 0 ? `Clean: no problems found${w ? ` (${w} warning${w > 1 ? 's' : ''})` : ''}.`
    : `${e} problem${e > 1 ? 's' : ''} found${w ? `, ${w} warning${w > 1 ? 's' : ''}` : ''}.`);
  return lines.join('\n');
}
export const exitFor = (items) => (items.some((f) => f.level === 'ERROR') ? 1 : 0);

// ---------- Markdown helpers ----------
export function splitRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
}
const isSeparator = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);

/** Parse every pipe table. Returns [{section, header, rows:[{<header>:cell, _line, _cells}]}]. */
export function parseTables(md) {
  const lines = md.split(/\r?\n/);
  const tables = [];
  let section = '';
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*```/.test(l)) { fence = !fence; continue; }
    if (fence) continue;
    const h = /^##\s+(.+?)\s*$/.exec(l);
    if (h) { section = h[1]; continue; }
    if (l.trim().startsWith('|') && i + 1 < lines.length && isSeparator(lines[i + 1])) {
      const header = splitRow(l);
      const rows = [];
      let j = i + 2;
      for (; j < lines.length && lines[j].trim().startsWith('|'); j++) {
        const cells = splitRow(lines[j]);
        if (cells.every((c) => c === '')) continue;
        const row = { _line: j + 1, _cells: cells };
        header.forEach((name, k) => { row[name] = cells[k] ?? ''; });
        rows.push(row);
      }
      tables.push({ section, header, rows, line: i + 1 });
      i = j - 1;
    }
  }
  return tables;
}

export function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text.replace(/^\uFEFF/, ''));
  if (!m) return { data: null, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    else v = v.replace(/^["']|["']$/g, '');
    data[kv[1]] = v;
  }
  return { data, body: text.slice(m[0].length) };
}

/** Text of a "## heading" section (up to the next "## "), or null when absent. */
export function sectionText(md, heading) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let on = false;
  let found = false;
  for (const l of lines) {
    const h = /^##\s+(.+?)\s*$/.exec(l);
    if (h) {
      if (on) break;
      on = h[1].toLowerCase() === heading.toLowerCase();
      if (on) found = true;
      continue;
    }
    if (on) out.push(l);
  }
  return found ? out.join('\n') : null;
}

// ---------- Dates ----------
/** Parse YYYY-MM-DD or YYYY-MM-DDTHH:MM[:SS]Z to epoch ms (UTC). Returns null when invalid. */
export function parseDate(s) {
  if (typeof s !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?Z?)?$/.exec(s.trim());
  if (!m) return null;
  const [y, mo, d, h = 0, mi = 0, se = 0] = m.slice(1).map((x) => (x === undefined ? 0 : Number(x)));
  const t = Date.UTC(y, mo - 1, d, h, mi, se);
  const back = new Date(t);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d) return null;
  return t;
}
/** "now" as epoch ms. Order: --today option, GROWTH_OS_TODAY env, real clock. */
export function nowMs(opts = {}) {
  const v = opts.today || process.env.GROWTH_OS_TODAY;
  if (v) {
    const t = parseDate(v);
    if (t === null) throw new Error(`Bad --today value "${v}". Use YYYY-MM-DD.`);
    return t;
  }
  return Date.now();
}
export const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);
export const compactDay = (ms) => isoDay(ms).replace(/-/g, '');
/** Last millisecond of the UTC day containing ms. */
export const endOfDay = (ms) => Math.floor(ms / DAY) * DAY + DAY - 1;

export function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
/** Case-insensitive whole-word matcher for a term or phrase. */
export function wordRegex(term, flags = 'giu') {
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRegex(term)}(?![\\p{L}\\p{N}_])`, flags);
}

export function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((x) => x !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x !== '')) rows.push(row);
  return rows;
}
