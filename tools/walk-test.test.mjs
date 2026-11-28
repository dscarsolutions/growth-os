import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { makeSheet, scoreAnswers, reportMarkdown } from './walk-test.mjs';
import { GOOD, TODAY, materialise, rm, runTool, tmp } from './lib/fixture.mjs';

test('sheet has exactly 5 numbered questions, no answers; key is separate and has the answers', () => {
  const r = makeSheet(GOOD, { seed: 7, bar: 4, today: TODAY });
  assert.ok(!r.error);
  const qs = r.sheet.split('\n').filter((l) => /^\d\. /.test(l));
  assert.equal(qs.length, 5);
  assert.equal(r.key.questions.length, 5);
  assert.equal(r.key.bar, 4);
  for (const q of r.key.questions) {
    assert.ok(q.answer);
    assert.ok(!r.sheet.includes(q.answer), 'the sheet must not contain an answer');
  }
});

test('same seed gives the same questions; different seeds can differ', () => {
  const a = makeSheet(GOOD, { seed: 3, today: TODAY }).sheet;
  const b = makeSheet(GOOD, { seed: 3, today: TODAY }).sheet;
  assert.equal(a, b);
  const seen = new Set([1, 2, 3, 4, 5, 6].map((s) => makeSheet(GOOD, { seed: s, today: TODAY }).sheet));
  assert.ok(seen.size > 1);
});

test('a thin record cannot produce a sheet', () => {
  const root = tmp();
  try {
    fs.mkdirSync(path.join(root, 'plan'));
    fs.writeFileSync(path.join(root, 'plan', 'LEVEL.md'), '---\nlevel: G0\nsince: 2026-11-01\ngate_checked: 2026-11-01\n---\n');
    const r = makeSheet(root, { seed: 1, today: TODAY });
    assert.match(r.error, /too thin/);
  } finally { rm(root); }
});

test('scoring: correct answers pass, a wrong or missing one fails the bar', () => {
  const { key } = makeSheet(GOOD, { seed: 11, bar: 4, today: TODAY });
  const all = key.questions.map((q) => `${q.n}: ${q.any ? q.any[0] : q.answer}`).join('\n');
  const s = scoreAnswers(key, all);
  assert.equal(s.score, 5);
  assert.ok(s.passed);
  const two = key.questions.map((q, i) => (i < 3 ? `${q.n}: ${q.any ? q.any[0] : q.answer}` : `${q.n}: not in the record`)).join('\n');
  const s2 = scoreAnswers(key, two);
  assert.equal(s2.score, 3);
  assert.ok(!s2.passed);
  assert.equal(scoreAnswers(key, '').score, 0);
  assert.equal(scoreAnswers(key, '', [1, 2, 3, 4]).score, 4, 'manual marks override automatic scoring');
});

test('report markdown shows tester, fixed bar, score and result', () => {
  const { key } = makeSheet(GOOD, { seed: 11, bar: 4, today: TODAY });
  const s = scoreAnswers(key, '');
  const md = reportMarkdown(key, s, { tester: 'fresh-session', today: Date.UTC(2026, 10, 28) });
  assert.match(md, /Tester: fresh-session/);
  assert.match(md, /Bar \(fixed before the run\): 4 of 5/);
  assert.match(md, /Score: 0 of 5/);
  assert.match(md, /FAIL/);
});

test('CLI: sheet writes the key outside the sheet; score writes reviews/walk-test-YYYYMMDD.md and exits by the bar', () => {
  assert.equal(runTool('walk-test.mjs', ['--help']).code, 0);
  const root = materialise();
  try {
    const keyFile = path.join(root, '.growth-os', 'walk-test-key-20261128.json');
    const sheet = runTool('walk-test.mjs', ['sheet', '--root', root, '--seed', '5', '--today', TODAY]);
    assert.equal(sheet.code, 0);
    const key = JSON.parse(fs.readFileSync(keyFile, 'utf8'));
    for (const q of key.questions) assert.ok(!sheet.out.split('(Answer key')[0].includes(q.answer));
    const answers = path.join(root, 'answers.txt');
    fs.writeFileSync(answers, key.questions.map((q) => `${q.n}: ${q.any ? q.any[0] : q.answer}`).join('\n'));
    const pass = runTool('walk-test.mjs', ['score', '--root', root, '--key', keyFile, '--answers', answers, '--tester', 'fresh-session', '--today', TODAY]);
    assert.equal(pass.code, 0);
    assert.ok(fs.existsSync(path.join(root, 'reviews', 'walk-test-20261128.md')));
    fs.writeFileSync(answers, '1: no idea\n');
    assert.equal(runTool('walk-test.mjs', ['score', '--root', root, '--key', keyFile, '--answers', answers, '--tester', 'x', '--today', TODAY]).code, 1);
    assert.equal(runTool('walk-test.mjs', ['score', '--root', root]).code, 2);
  } finally { rm(root); }
});
