// Test helpers: materialise the good instance plus a bad-case patch into a temp folder.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const TOOLS_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const FIXTURES = path.join(TOOLS_DIR, 'fixtures');
export const GOOD = path.join(FIXTURES, 'good-instance');
export const TODAY = '2026-11-28';

export function tmp(prefix = 'gos-') { return fs.mkdtempSync(path.join(os.tmpdir(), prefix)); }
export function rm(dir) { fs.rmSync(dir, { recursive: true, force: true }); }

export function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

export function badCases() {
  const dir = path.join(FIXTURES, 'bad');
  return fs.readdirSync(dir).sort().map((name) => ({ name, ...JSON.parse(fs.readFileSync(path.join(dir, name, 'meta.json'), 'utf8')) }));
}

const expand = (t) => (typeof t === 'string' ? t.split('{{AT}}').join(String.fromCharCode(64)) : t);

/** Patch text may use {{AT}} for an at sign, so the fixtures never hold a real-looking email address. */
export function applyPatches(root, patches) {
  for (const raw of patches) {
    const p = { ...raw, create: expand(raw.create), write: expand(raw.write), append: expand(raw.append), find: expand(raw.find), replace: expand(raw.replace) };
    const file = path.join(root, p.file);
    if (p.delete) { fs.rmSync(file); continue; }
    if (p.create !== undefined || p.write !== undefined) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, p.create ?? p.write); continue; }
    let text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    if (p.append !== undefined) { fs.writeFileSync(file, text + p.append); continue; }
    if (!text.includes(p.find)) throw new Error(`Fixture patch does not match: ${p.file}: ${JSON.stringify(p.find.slice(0, 60))}`);
    fs.writeFileSync(file, text.replace(p.find, () => p.replace));
  }
}

export function gitInit(root) {
  const g = (...a) => execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', ...a], { cwd: root, stdio: 'pipe' });
  g('init', '-q');
  g('add', '-A');
  g('commit', '-q', '-m', 'baseline');
}

/** Copy the good instance to a temp folder, apply a case, return the folder. */
export function materialise(c = { patches: [] }) {
  const root = tmp();
  copyDir(GOOD, root);
  if (c.git) gitInit(root);
  applyPatches(root, c.patches || []);
  return root;
}

export function runTool(script, args = [], opts = {}) {
  const r = spawnSync(process.execPath, [path.join(TOOLS_DIR, script), ...args], { encoding: 'utf8', ...opts });
  return { code: r.status, out: r.stdout, err: r.stderr };
}
