import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { runWalkTest, portfolio } from './portfolio.mjs';
import { TODAY, materialise, rm } from '../../../tools/lib/fixture.mjs';

test('walk test: a session that reads the record passes; one that guesses fails; the report file is written', async () => {
  const root = materialise();
  try {
    // The "fresh session" here answers from the key via a closure; real use is a separate AI session.
    let keyRef;
    const reader = async (sheet) => keyRef.questions.map((q) => `${q.n}: ${q.any ? q.any[0] : q.answer}`).join('\n');
    const peek = (await import('../../../tools/walk-test.mjs')).makeSheet(root, { seed: 9, bar: 4, today: TODAY });
    keyRef = peek.key;
    const good = await runWalkTest(root, { seed: 9, bar: 4, today: TODAY, tester: 'fresh-session', answer: reader });
    assert.equal(good.score, 5);
    assert.ok(good.passed);
    assert.ok(fs.existsSync(good.reportFile));
    assert.match(fs.readFileSync(good.reportFile, 'utf8'), /Result: \*\*PASS\*\*/);
    const guess = await runWalkTest(root, { seed: 9, bar: 4, today: TODAY, tester: 'guesser', answer: async () => '1: it is probably fine\n2: not in the record' });
    assert.ok(!guess.passed);
    assert.ok(guess.score < 4);
  } finally { rm(root); }
});

test('the tester only ever sees the sheet, never an answer', async () => {
  const root = materialise();
  try {
    let seen = '';
    const r = await runWalkTest(root, { seed: 2, today: TODAY, tester: 't', answer: async (sheet) => { seen = sheet; return ''; } });
    for (const q of r.key.questions) assert.ok(!seen.includes(q.answer));
    assert.equal(seen.split('\n').filter((l) => /^\d\. /.test(l)).length, 5);
  } finally { rm(root); }
});

test('a record too thin for 5 questions returns an error instead of a sheet', async () => {
  const root = materialise({ patches: [{ file: 'knowledge/claims.md', delete: true }, { file: 'plan/LEVEL.md', delete: true }, { file: 'plan/activation.md', delete: true }, { file: 'knowledge/automation-registry.md', delete: true }, { file: 'changes/CHG-0001-homepage-banner/BRIEF.md', delete: true }, { file: 'changes/CHG-0002-footer-text/BRIEF.md', delete: true }] });
  try {
    const r = await runWalkTest(root, { seed: 1, today: TODAY, tester: 't', answer: async () => '' });
    assert.match(r.error, /too thin/);
  } finally { rm(root); }
});

test('portfolio lists each project with progress and flags stale ones', () => {
  const fresh = materialise();
  const old = materialise({ patches: [{ file: 'projects/PRJ-001-launch-store/PROJECT.md', find: 'updated: 2026-11-25T09:00Z', replace: 'updated: 2026-10-01T09:00Z' }] });
  try {
    const a = portfolio(fresh, TODAY);
    assert.match(a.markdown, /\| PRJ-001 \| Launch store \| reviewed \| 4\/6 \| 2026-11-25T09:00Z \| fresh \|/);
    assert.equal(a.stale.length, 0);
    const b = portfolio(old, TODAY);
    assert.match(b.markdown, /\| STALE \|/);
    assert.equal(b.stale.length, 1);
    assert.ok(path.isAbsolute(fresh));
  } finally { rm(fresh); rm(old); }
});
