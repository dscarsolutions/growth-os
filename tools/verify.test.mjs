import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyInstance, reportCounts } from './verify.mjs';
import { GOOD, TODAY, TOOLS_DIR, badCases, materialise, rm, runTool, tmp, copyDir, gitInit } from './lib/fixture.mjs';
import fs from 'node:fs';
import path from 'node:path';

test('the good instance passes verify with no errors', () => {
  const f = verifyInstance(GOOD, { today: TODAY });
  assert.deepEqual(f.errors, []);
});

for (const c of badCases()) {
  test(`bad case "${c.name}": ${c.description}`, () => {
    const root = materialise(c);
    try {
      const f = verifyInstance(root, { today: TODAY });
      if (c.check === null) {
        assert.deepEqual(f.errors, [], 'a clean variant must pass');
        if (c.warn !== undefined) {
          const w = f.warnings.filter((x) => x.check === 'claim-check');
          if (c.warn) assert.ok(w.length > 0, 'expected a claim-check WARNING'); else assert.equal(w.length, 0);
        }
      }
      else {
        assert.ok(f.checks().includes(c.check), `expected check "${c.check}", got ${JSON.stringify(f.checks())}`);
        assert.deepEqual(f.checks(), [c.check], 'only the intended check should fail');
      }
    } finally { rm(root); }
  });
}

test('every failure class in the verify checker has at least one bad fixture', () => {
  const covered = new Set(badCases().map((c) => c.check).filter(Boolean));
  for (const id of ['state-evidence', 'artefact-missing', 'review-independence', 'test-integrity', 'brief', 'readback-overdue', 'brief-overlap', 'published-no-brief', 'registry-stale', 'privacy', 'ledger-append', 'project-stale', 'never-say', 'metrics', 'instance-structure']) {
    assert.ok(covered.has(id), `no bad fixture for ${id}`);
  }
});

test('ledger edit is caught with real git; outside git it is a WARNING, not silence', () => {
  const root = tmp();
  try {
    copyDir(GOOD, root);
    const notGit = verifyInstance(root, { today: TODAY });
    assert.ok(notGit.warnings.some((w) => w.check === 'ledger-append-skipped'));
    assert.equal(notGit.errors.length, 0);
    gitInit(root);
    const p = path.join(root, 'memory', 'DECISIONS.md');
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('first 50 orders', 'first 80 orders'));
    assert.ok(verifyInstance(root, { today: TODAY }).checks().includes('ledger-append'));
    // Moving Status from current to withdrawn is allowed, and so is appending a row.
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('first 80 orders', 'first 50 orders'));
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('| DEC-0002 | 2026-11-01 | rule | Never claim "sustainable" without a supplier certificate on file. | claims | standing | projects/001-launch-store/log/2026-11-01.md | current |', '| DEC-0002 | 2026-11-01 | rule | Never claim "sustainable" without a supplier certificate on file. | claims | standing | projects/001-launch-store/log/2026-11-01.md | withdrawn |'));
    assert.deepEqual(verifyInstance(root, { today: TODAY }).errors, []);
  } finally { rm(root); }
});

test('denylist terms are caught when a denylist is supplied', () => {
  const root = materialise({ patches: [{ file: 'inbox/idea.md', create: 'We should copy Zephyrcorp.\n' }] });
  try {
    const f = verifyInstance(root, { today: TODAY, denylistText: 'zephyrcorp\n' });
    assert.deepEqual(f.checks(), ['privacy']);
  } finally { rm(root); }
});

test('reportCounts reads node, pytest-style and plain formats', () => {
  assert.deepEqual(reportCounts('# tests 5\n# pass 4\n# fail 1\n# skipped 0\n# todo 0'), { total: 5, pass: 4, fail: 1, skip: 0, todo: 0 });
  assert.deepEqual(reportCounts('12 passed, 2 skipped in 1.2s'), { total: 14, pass: 12, fail: 0, skip: 2, todo: 0 });
  assert.deepEqual(reportCounts('passed: 3\nfailed: 0\nskipped: 0'), { total: 3, pass: 3, fail: 0, skip: 0, todo: 0 });
  assert.equal(reportCounts('no numbers here'), null);
});

test('CLI: --help exits 0, clean exits 0, findings exit 1, bad option exits 2', () => {
  assert.equal(runTool('verify.mjs', ['--help']).code, 0);
  const ok = runTool('verify.mjs', ['--root', GOOD, '--today', TODAY]);
  assert.equal(ok.code, 0);
  assert.match(ok.out, /Clean: no problems found/);
  const bad = materialise(badCases().find((c) => c.name === 'artefact-missing'));
  try {
    const r = runTool('verify.mjs', ['--root', bad, '--today', TODAY]);
    assert.equal(r.code, 1);
    assert.match(r.out, /ERROR \[artefact-missing\]/);
  } finally { rm(bad); }
  assert.equal(runTool('verify.mjs', ['--nope']).code, 2);
});

test('CLI: --framework delegates to framework-check (fails on an empty folder)', () => {
  const empty = tmp();
  try {
    const r = runTool('verify.mjs', ['--framework', '--root', empty]);
    assert.equal(r.code, 1);
    assert.match(r.out, /module-missing/);
  } finally { rm(empty); }
});

test('a test row verified by its own producer is rejected (review-independence)', () => {
  const root = materialise({ patches: [{ file: 'evidence/EVIDENCE.md', find: '| builder-ai | reviewer-ai | Run 2', replace: '| builder-ai | builder-ai | Run 2' }] });
  try { assert.deepEqual(verifyInstance(root, { today: TODAY }).checks(), ['review-independence']); } finally { rm(root); }
});

test('review cadence accepts both YYYY-MM-DD and YYYYMMDD file names', () => {
  const stale = materialise({ patches: [{ file: 'reviews/walk-test-20260101.md', create: 'x' }] });
  const fresh = materialise({ patches: [{ file: 'reviews/walk-test-20261120.md', create: 'x' }, { file: 'reviews/weekly-review-2026-11-25.md', create: 'x' }] });
  try {
    assert.deepEqual(verifyInstance(stale, { today: TODAY }).checks(), ['review-cadence']);
    assert.deepEqual(verifyInstance(fresh, { today: TODAY }).errors, []);
  } finally { rm(stale); rm(fresh); }
});

test('core templates laid out as an empty instance verify clean (templates parse; no false findings)', () => {
  const core = path.join(TOOLS_DIR, '..', 'core');
  const root = tmp();
  try {
    const put = (from, to) => { fs.mkdirSync(path.dirname(path.join(root, to)), { recursive: true }); fs.copyFileSync(path.join(core, from), path.join(root, to)); };
    put('templates/DECISIONS.md', 'memory/DECISIONS.md');
    put('templates/EVIDENCE.md', 'evidence/EVIDENCE.md');
    put('templates/unmeasured.md', 'changes/UNMEASURED.md');
    put('templates/activation.md', 'plan/activation.md');
    put('templates/LEVEL.md', 'plan/LEVEL.md');
    put('templates/readings.csv', 'metrics/readings.csv');
    put('templates/privacy-allow.txt', '.growth-os/privacy-allow.txt');
    put('knowledge-templates/automation-registry.md', 'knowledge/automation-registry.md');
    put('knowledge-templates/claims.md', 'knowledge/claims.md');
    fs.writeFileSync(path.join(root, 'FRAMEWORK.lock'), 'growth-os 1.0.0\n');
    fs.mkdirSync(path.join(root, 'projects'));
    const f = verifyInstance(root, { today: TODAY });
    assert.deepEqual(f.errors, []);
  } finally { rm(root); }
});

test('claim-check: WARNING only, covers superlatives, guarantees, certifications, percentages, origin and ratings', async () => {
  const { claimLike, splitSentences, normClaim } = await import('./verify.mjs');
  const cases = { superlative: 'The best jacket.', guarantee: 'Fully guaranteed.', certification: 'Certified by a lab.', percentage: 'Now 40% softer.', 'origin or material': 'Made in Portugal.', rating: 'Rated 4.8/5.' };
  for (const [label, text] of Object.entries(cases)) assert.equal(claimLike(text), label, text);
  assert.equal(claimLike('Free returns within 30 days.'), null);
  assert.deepEqual(splitSentences('One. Two!\nThree').map((x) => x.line), [1, 1, 2]);
  assert.equal(normClaim('Free  returns, within 30 days!'), 'free returns within 30 days');
});

test('claim-check does not run on files outside evidence/live and changes/*/copy*', () => {
  const root = materialise({ patches: [{ file: 'inbox/idea.md', create: 'We are the best.\n' }, { file: 'changes/CHG-0001-homepage-banner/BRIEF-notes.md', create: 'Rated 5 stars.\n' }] });
  try { assert.equal(verifyInstance(root, { today: TODAY }).warnings.filter((x) => x.check === 'claim-check').length, 0); } finally { rm(root); }
});
