#!/usr/bin/env node
// stale-report.mjs - lists everything in an instance that is out of date.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs, isMain, runCli, isDir, parseDate, nowMs, endOfDay, isoDay, compactDay, DAY } from './lib/common.mjs';
import { readProjects, readRegistry, readBriefs, readLedger } from './lib/instance.mjs';

const HELP = `
stale-report - show what is out of date: projects, automations, change read-backs and permissions.

Usage: node tools/stale-report.mjs [--root <instance folder>] [--today YYYY-MM-DD] [--write]

Rows:
  project     status older than its stale_after_days (default 14)         -> STALE
  automation  an "on" automation not reconciled in the last 7 days        -> STALE
  change      a live brief whose window ended and has no READBACK.md      -> OVERDUE
  permission  a "current" permission past its expiry                      -> EXPIRED (or "expires soon" within 7 days)

  --write     also save the report to reviews/stale-report-YYYYMMDD.md
Exit code: 0 nothing stale, 1 something stale, 2 usage error.
`;

const BAD = new Set(['STALE', 'OVERDUE', 'EXPIRED', 'INVALID']);

export function buildStaleReport(root, now) {
  const rows = [];
  for (const p of readProjects(root)) {
    const d = p.data || {};
    if (['outcome-accepted', 'closed', 'done', 'archived'].includes(d.state)) { rows.push({ kind: 'project', name: d.id || p.dir, detail: `state ${d.state}`, age: '-', limit: '-', status: 'closed' }); continue; }
    const upd = parseDate(d.updated || '');
    const limit = Number(d.stale_after_days || 14);
    if (upd === null) { rows.push({ kind: 'project', name: d.id || p.dir, detail: `state ${d.state || '?'}; bad "updated" value`, age: '?', limit, status: 'INVALID' }); continue; }
    const age = Math.floor((now - upd) / DAY);
    rows.push({ kind: 'project', name: d.id || p.dir, detail: `state ${d.state}; updated ${d.updated}`, age, limit, status: age > limit ? 'STALE' : 'fresh' });
  }
  const reg = readRegistry(root);
  for (const r of reg?.rows || []) {
    if (r.status !== 'on') { rows.push({ kind: 'automation', name: r.id, detail: `status ${r.status || '?'}`, age: '-', limit: 7, status: 'not running' }); continue; }
    const t = parseDate(r.reconciled);
    if (t === null) { rows.push({ kind: 'automation', name: r.id, detail: 'on; never reconciled', age: '?', limit: 7, status: 'STALE' }); continue; }
    const age = Math.floor((now - t) / DAY);
    rows.push({ kind: 'automation', name: r.id, detail: `on; reconciled ${r.reconciled}`, age, limit: 7, status: age > 7 ? 'STALE' : 'fresh' });
  }
  for (const b of readBriefs(root)) {
    const d = b.data;
    if (!d || d.status !== 'live') continue;
    const we = parseDate(d.window_end || '');
    if (we === null) continue;
    const over = endOfDay(we) < now && !b.hasReadback;
    rows.push({ kind: 'change', name: d.id || b.dir, detail: `live; window ends ${d.window_end}`, age: over ? Math.floor((now - we) / DAY) : 0, limit: 0, status: over ? 'OVERDUE' : 'in window' });
  }
  const led = readLedger(root);
  for (const r of led?.rows || []) {
    if (r.Type.toLowerCase() !== 'permission' || r.Status.trim() !== 'current') continue;
    const e = parseDate(r.Expires.trim());
    if (e === null) continue;
    const left = Math.ceil((endOfDay(e) - now) / DAY);
    rows.push({ kind: 'permission', name: r.id, detail: `expires ${r.Expires}`, age: left < 0 ? -left : 0, limit: 0, status: left < 0 ? 'EXPIRED' : left <= 7 ? 'expires soon' : 'valid' });
  }
  const stale = rows.filter((r) => BAD.has(r.status));
  const md = [
    `# Stale-status report ${isoDay(now)}`,
    '',
    stale.length ? `**${stale.length} item${stale.length > 1 ? 's' : ''} need attention.**` : 'Nothing is stale.',
    '',
    '| Kind | Item | Detail | Age (days) | Limit (days) | Status |',
    '|---|---|---|---|---|---|',
    ...rows.map((r) => `| ${r.kind} | ${r.name} | ${r.detail} | ${r.age} | ${r.limit} | ${BAD.has(r.status) ? '**' + r.status + '**' : r.status} |`),
    '',
  ].join('\n');
  return { rows, stale, markdown: md };
}

export async function main(argv) {
  const o = parseArgs(argv, { bool: ['write'], string: ['root', 'today'] });
  if (o.help) { console.log(HELP.trim()); return 0; }
  const root = path.resolve(o.root || process.cwd());
  if (!isDir(root)) throw new Error(`Folder not found: ${root}`);
  const now = nowMs({ today: o.today });
  const r = buildStaleReport(root, now);
  console.log(r.markdown);
  if (o.write) {
    const file = path.join(root, 'reviews', `stale-report-${compactDay(now)}.md`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, r.markdown);
    console.log(`Saved ${path.relative(root, file).split(path.sep).join('/')}`);
  }
  return r.stale.length ? 1 : 0;
}

if (isMain(import.meta.url)) await runCli(main);
