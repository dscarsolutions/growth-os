import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { lintLedger, lintDecisions, compareAppendOnly } from './ledger-lint.mjs';
import { Findings, parseDate } from './lib/common.mjs';
import { parseLedger } from './lib/instance.mjs';
import { GOOD, TODAY, badCases, materialise, rm, runTool, tmp, copyDir } from './lib/fixture.mjs';

const NOW = parseDate(TODAY);

test('good instance ledgers lint clean (append check skipped with a warning outside git)', () => {
  // Copy the fixture out of the framework repo so the check really runs outside git (CI checks out a git repo).
  const root = tmp();
  try {
    copyDir(GOOD, root);
    const f = lintLedger(root, { today: TODAY });
    assert.deepEqual(f.errors, []);
    assert.equal(f.warnings.filter((w) => w.check === 'ledger-append-skipped').length, 2);
  } finally { rm(root); }
});

for (const c of badCases().filter((x) => x.check && x.check.startsWith('ledger-'))) {
  test(`ledger-lint catches "${c.name}" (${c.check})`, () => {
    const root = materialise(c);
    try {
      const f = lintLedger(root, { today: TODAY });
      assert.ok(f.checks().includes(c.check), JSON.stringify(f.checks()));
    } finally { rm(root); }
  });
}

test('append-only compare: edit and delete are errors; Status current -> withdrawn is allowed; later change is not', () => {
  const mk = (status, stmt = 'S') => ({ ID: 'DEC-0001', 'Date (UTC)': '2026-01-01', Type: 'decision', Statement: stmt, Scope: 'x', Expires: 'standing', Source: 's', Status: status, id: 'DEC-0001', section: 'Decisions' });
  const run = (o, n) => { const f = new Findings(); compareAppendOnly(o, n, { idKey: 'ID', mutable: ['Status'], file: 'x', f }); return f.errors.length; };
  assert.equal(run([mk('current')], [mk('current')]), 0);
  assert.equal(run([mk('current')], [mk('withdrawn')]), 0);
  assert.equal(run([mk('withdrawn')], [mk('current')]), 1);
  assert.equal(run([mk('current')], [mk('current', 'changed')]), 1);
  assert.equal(run([mk('current')], []), 1);
});

test('evidence ledger is also append-only (base-dir comparison)', () => {
  const root = tmp(), base = tmp();
  try {
    copyDir(GOOD, root); copyDir(GOOD, base);
    const p = path.join(root, 'evidence', 'EVIDENCE.md');
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('Store theme commit', 'Store theme commit (edited)'));
    const f = lintLedger(root, { today: TODAY, 'base-dir': base });
    assert.ok(f.errors.some((e) => e.check === 'ledger-append' && e.file === 'evidence/EVIDENCE.md'));
  } finally { rm(root); rm(base); }
});

test('missing previous copy in --base-dir is a warning, never silent', () => {
  const empty = tmp();
  try {
    const f = lintLedger(GOOD, { today: TODAY, 'base-dir': empty });
    assert.equal(f.warnings.filter((w) => w.check === 'ledger-append-skipped').length, 2);
  } finally { rm(empty); }
});

test('lintDecisions: bad date and bad Expires are flagged', () => {
  const text = fs.readFileSync(path.join(GOOD, 'memory', 'DECISIONS.md'), 'utf8').replace('| DEC-0001 | 2026-11-01 |', '| DEC-0001 | 2026-13-45 |').replace('| standing | projects/PRJ-001-launch-store/log/2026-11-01.md | current |\n| DEC-0003', '| soon | projects/PRJ-001-launch-store/log/2026-11-01.md | current |\n| DEC-0003');
  const f = new Findings();
  lintDecisions(text, NOW, f);
  assert.equal(f.errors.filter((e) => e.check === 'ledger-date').length, 2);
});

test('parseLedger reads all five sections', () => {
  const { rows, problems } = parseLedger(fs.readFileSync(path.join(GOOD, 'memory', 'DECISIONS.md'), 'utf8'));
  assert.equal(rows.length, 6);
  assert.deepEqual(problems, []);
});

test('CLI exit codes', () => {
  assert.equal(runTool('ledger-lint.mjs', ['--help']).code, 0);
  assert.equal(runTool('ledger-lint.mjs', ['--root', GOOD, '--today', TODAY]).code, 0);
  const bad = materialise(badCases().find((c) => c.name === 'ledger-gap'));
  try {
    const r = runTool('ledger-lint.mjs', ['--root', bad, '--today', TODAY]);
    assert.equal(r.code, 1);
    assert.match(r.out, /not sequential/);
  } finally { rm(bad); }
});
