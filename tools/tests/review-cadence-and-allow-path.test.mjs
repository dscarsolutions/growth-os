import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { checkReviewCadence } from '../verify.mjs';
import { scanTree, loadDenylist } from '../privacy-guard.mjs';
import { Findings, parseDate } from '../lib/common.mjs';

function fixture(files) {
  const root = mkdtempSync(path.join(tmpdir(), 'gos-tools-'));
  for (const [name, body] of Object.entries(files)) {
    const p = path.join(root, name);
    mkdirSync(path.dirname(p), { recursive: true });
    writeFileSync(p, body);
  }
  return root;
}
const today = parseDate('2026-06-30');
const run = (root) => { const f = new Findings(); checkReviewCadence(root, today, f); return f.errors.map((e) => e.file); };

test('weekly review: 8 days passes, 9 days fails', () => {
  const ok = fixture({ 'reviews/weekly-review-2026-06-22.md': 'x' });
  assert.deepEqual(run(ok), []);
  const bad = fixture({ 'reviews/weekly-review-2026-06-21.md': 'x' });
  assert.deepEqual(run(bad), ['reviews/weekly-review-2026-06-21.md']);
  rmSync(ok, { recursive: true }); rmSync(bad, { recursive: true });
});

test('only the newest file of a kind counts', () => {
  const root = fixture({ 'reviews/weekly-review-2026-01-01.md': 'x', 'reviews/weekly-review-2026-06-28.md': 'x' });
  assert.deepEqual(run(root), []);
  rmSync(root, { recursive: true });
});

test('walk test: 35 days passes, 36 fails', () => {
  const ok = fixture({ 'reviews/walk-test-2026-05-26.md': 'x' });
  assert.deepEqual(run(ok), []);
  const bad = fixture({ 'reviews/walk-test-2026-05-25.md': 'x' });
  assert.deepEqual(run(bad), ['reviews/walk-test-2026-05-25.md']);
  rmSync(ok, { recursive: true }); rmSync(bad, { recursive: true });
});

test('business review is checked only if one exists: 100 days passes, 101 fails', () => {
  const none = fixture({ 'reviews/weekly-review-2026-06-29.md': 'x' });
  assert.deepEqual(run(none), []);
  const ok = fixture({ 'reviews/business-review-2026-03-22.md': 'x' });
  assert.deepEqual(run(ok), []);
  const bad = fixture({ 'reviews/business-review-2026-03-21.md': 'x' });
  assert.deepEqual(run(bad), ['reviews/business-review-2026-03-21.md']);
  rmSync(none, { recursive: true }); rmSync(ok, { recursive: true }); rmSync(bad, { recursive: true });
});

test('no reviews folder gives no cadence finding', () => {
  const root = fixture({ 'README.md': 'x' });
  assert.deepEqual(run(root), []);
  rmSync(root, { recursive: true });
});

const denylist = loadDenylist('Bannedword\n');

test('--allow-path exempts denylist hits for the exact path only', () => {
  const root = fixture({ 'LICENSE': 'Copyright Bannedword', 'docs/LICENSE': 'Bannedword', 'INITIALIZE.md': 'Bannedword' });
  const f = scanTree(root, { denylist, allowPaths: ['LICENSE', 'INITIALIZE.md'] });
  assert.deepEqual(f.errors.map((e) => e.file.split(':')[0]), ['docs/LICENSE']);
  rmSync(root, { recursive: true });
});

test('--allow-path never hides a secret or personal-data hit', () => {
  const root = fixture({ 'LICENSE': 'Bannedword\ncontact ' + ['real.person', 'private-mail.net'].join(String.fromCharCode(64)) + '\n' + ['pass', 'word'].join('') + ' = "hunter2hunter2"\n' });
  const f = scanTree(root, { denylist, allowPaths: ['LICENSE'] });
  const rules = f.errors.map((e) => e.message.match(/^\[(\w+)\]/)[1]).sort();
  assert.ok(rules.includes('email'));
  assert.ok(!rules.includes('denylist'));
  assert.ok(rules.length >= 2);
  rmSync(root, { recursive: true });
});

test('--allow-path is not a prefix or glob match', () => {
  const root = fixture({ 'docs/a.md': 'Bannedword', 'docs2/a.md': 'Bannedword' });
  const f = scanTree(root, { denylist, allowPaths: ['docs', 'docs/*'] });
  assert.equal(f.errors.length, 2);
  rmSync(root, { recursive: true });
});
