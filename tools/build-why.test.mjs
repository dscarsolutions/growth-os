import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildWhy } from './build-why.mjs';
import { parseRules } from './lib/rules.mjs';
import { tmp, rm, runTool } from './lib/fixture.mjs';

const MODULE = `# M03 — Test

## 3. Rules
### M03-R01 — First rule
\`[D-PROVEN]\` Do it.
- **Why:** Because | it works.
- **Evidence:** Source business (a local service business, 2026): 1 of 2.

### M03-R02 — Second rule
\`[EXT]\` Follow policy.
- **Why:** Required.
- **Source:** Platform docs · **Verify by:** 2027-05-31

### M03-R03 — Third rule
\`[HYP]\` Try it.
- **Why:** Plausible.
- **Test it:** metric, 14 days.

## 4. Procedure
### M03-R99 — not a rule (wrong section)
`;

test('parseRules reads id, title, label and sub-lines', () => {
  const r = parseRules(MODULE);
  assert.equal(r.length, 3);
  assert.deepEqual(r.map((x) => x.id), ['M03-R01', 'M03-R02', 'M03-R03']);
  assert.equal(r[0].labels[0], 'D-PROVEN');
  assert.equal(r[1].verifyBy, '2027-05-31');
  assert.match(r[2].fields.testIt[0], /14 days/);
});

test('WHY.md has one row per rule with module, label, why and evidence/source/test; pipes are escaped', () => {
  const root = tmp();
  try {
    fs.mkdirSync(path.join(root, 'modules', 'M03-test'), { recursive: true });
    fs.writeFileSync(path.join(root, 'modules', 'M03-test', 'MODULE.md'), MODULE);
    const { text, count } = buildWhy(root);
    assert.equal(count, 3);
    assert.match(text, /\| M03-R01 \| M03 \| First rule \| `\[D-PROVEN\]` \| Because \\\| it works\. \| Evidence: Source business/);
    assert.match(text, /\| M03-R02 \| M03 \| Second rule \| `\[EXT\]` \| Required\. \| Source: Platform docs/);
    assert.match(text, /Test it: metric, 14 days/);
    assert.ok(!text.includes('M03-R99'));
    assert.equal(buildWhy(root).text, text, 'output is deterministic');
  } finally { rm(root); }
});

test('CLI: writes the file; --check passes when current and fails when stale or missing', () => {
  assert.equal(runTool('build-why.mjs', ['--help']).code, 0);
  const root = tmp();
  try {
    const mod = path.join(root, 'modules', 'M03-test', 'MODULE.md');
    fs.mkdirSync(path.dirname(mod), { recursive: true });
    fs.writeFileSync(mod, MODULE);
    assert.equal(runTool('build-why.mjs', ['--root', root, '--check']).code, 1);
    assert.equal(runTool('build-why.mjs', ['--root', root]).code, 0);
    assert.equal(runTool('build-why.mjs', ['--root', root, '--check']).code, 0);
    fs.writeFileSync(mod, MODULE.replace('metric, 14 days.', 'metric, 7 days.'));
    assert.equal(runTool('build-why.mjs', ['--root', root, '--check']).code, 1);
  } finally { rm(root); }
});

test('rewriteLinks: module-relative links resolve from provenance/; web links and anchors are untouched', async () => {
  const { rewriteLinks } = await import('./build-why.mjs');
  const s = 'see [M04](../M04-change/MODULE.md), [own](checklists/P1.md#top), [web](https://example.com/x), [here](#a), [root](/core/README.md)';
  assert.equal(rewriteLinks(s, 'M03-test'),
    'see [M04](../modules/M04-change/MODULE.md), [own](../modules/M03-test/checklists/P1.md#top), [web](https://example.com/x), [here](#a), [root](../core/README.md)');
});
