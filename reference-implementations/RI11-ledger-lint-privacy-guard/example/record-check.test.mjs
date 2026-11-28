import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { recordCheck, pushExitCode } from './record-check.mjs';
import { GOOD, TODAY, materialise, rm, tmp, copyDir } from '../../../tools/lib/fixture.mjs';

const apply = (patches, git = false) => materialise({ patches, git });

test('a clean record passes and pushes are allowed', () => {
  const r = recordCheck(GOOD, { today: TODAY });
  assert.equal(r.ok, true);
  assert.equal(pushExitCode(r), 0);
});

test('append-only: editing a committed ledger row blocks the push; adding a row does not', () => {
  const edited = apply([{ file: 'memory/DECISIONS.md', find: 'by 2027-02-28. | store launch', replace: 'by 2027-03-31. | store launch' }], true);
  try {
    const r = recordCheck(edited, { today: TODAY });
    assert.equal(pushExitCode(r), 1);
    assert.ok(r.findings.some((f) => f.check === 'ledger-append'));
  } finally { rm(edited); }
  const appended = apply([{ file: 'memory/DECISIONS.md', find: '\n## Missed log', replace: '| DEC-0007 | 2026-11-28 | permission | The AI may post to the shop page. | social.post | 2026-12-10 | projects/PRJ-001-launch-store/log/2026-11-26.md | current |\n\n## Missed log' }], true);
  try {
    // The row went into Rules by position, so move it: simply check the append rule did not fire.
    const r = recordCheck(appended, { today: TODAY });
    assert.ok(!r.findings.some((f) => f.check === 'ledger-append'));
  } finally { rm(appended); }
});

test('ledger rules: duplicate ID, bad type, permission without expiry or source, expired permission', () => {
  const cases = [
    ['| DEC-0004 | 2026-11-24 | permission', '| DEC-0003 | 2026-11-24 | permission', 'ledger-id'],
    ['| decision | Approve CHG-0001', '| decison | Approve CHG-0001', 'ledger-type'],
    ['| email.transactional | 2026-12-08 |', '| email.transactional | - |', 'ledger-permission'],
    ['| email.transactional | 2026-12-08 |', '| email.transactional | 2026-11-01 |', 'ledger-permission-expired'],
  ];
  for (const [find, replace, check] of cases) {
    const root = apply([{ file: 'memory/DECISIONS.md', find, replace }]);
    try { assert.ok(recordCheck(root, { today: TODAY }).findings.some((f) => f.check === check), check); } finally { rm(root); }
  }
});

test('privacy: secrets, personal email and denylist terms block the push; allow-listed contact does not', () => {
  const leaky = apply([{ file: 'notes.md', create: ['api', 'key'].join('_') + ' = "abcd1234efgh5678wxyz"\n' }]);
  const email = apply([{ file: 'notes.md', create: 'Contact ' + ['owner', 'acme-widgets.net'].join(String.fromCharCode(64)) + '\n' }]);
  const own = apply([{ file: 'notes.md', create: 'Contact hello@kestrel.example.com or 555-0100\n' }]);
  const deny = apply([{ file: 'notes.md', create: 'Compare with Zephyrcorp pricing\n' }]);
  try {
    assert.equal(pushExitCode(recordCheck(leaky, { today: TODAY })), 1);
    assert.equal(pushExitCode(recordCheck(email, { today: TODAY })), 1);
    assert.equal(pushExitCode(recordCheck(own, { today: TODAY })), 0);
    assert.equal(pushExitCode(recordCheck(deny, { today: TODAY })), 0);
    assert.equal(pushExitCode(recordCheck(deny, { today: TODAY, denylistText: 'zephyrcorp\n' })), 1);
    assert.equal(pushExitCode(recordCheck(deny, { today: TODAY, denylistText: 'zephyrcorp\n', allowPaths: ['notes.md'] })), 0);
  } finally { for (const r of [leaky, email, own, deny]) rm(r); }
});

test('outside git the append check is a visible warning, not silence', () => {
  const root = tmp();
  try {
    copyDir(GOOD, root);
    const r = recordCheck(root, { today: TODAY });
    assert.ok(r.findings.some((f) => f.level === 'WARNING' && f.check === 'ledger-append-skipped'));
    assert.ok(fs.existsSync(path.join(root, 'memory', 'DECISIONS.md')));
  } finally { rm(root); }
});
