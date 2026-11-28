import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildStaleReport } from './stale-report.mjs';
import { GOOD, TODAY, materialise, rm, runTool } from './lib/fixture.mjs';
import { parseDate } from './lib/common.mjs';

const NOW = parseDate(TODAY);
const find = (r, kind, name) => r.rows.find((x) => x.kind === kind && x.name === name);

test('good instance: nothing stale; report lists project, automations, change and permission', () => {
  const r = buildStaleReport(GOOD, NOW);
  assert.equal(r.stale.length, 0);
  assert.equal(find(r, 'project', 'PRJ-001').status, 'fresh');
  assert.equal(find(r, 'automation', 'AUTO-001').status, 'fresh');
  assert.equal(find(r, 'automation', 'AUTO-002').status, 'not running');
  assert.equal(find(r, 'change', 'CHG-0001').status, 'in window');
  assert.equal(find(r, 'permission', 'DEC-0004').status, 'valid');
  assert.match(r.markdown, /Nothing is stale/);
});

test('stale project, stale automation, overdue change and expired permission are all reported', () => {
  const root = materialise({ patches: [
    { file: 'projects/PRJ-001-launch-store/PROJECT.md', find: 'updated: 2026-11-25T09:00Z', replace: 'updated: 2026-10-01T09:00Z' },
    { file: 'knowledge/automation-registry.md', find: '| on | 2026-11-24 |', replace: '| on | 2026-11-01 |' },
    { file: 'changes/CHG-0001-homepage-banner/BRIEF.md', find: 'window_end: 2026-12-09', replace: 'window_end: 2026-11-20' },
    { file: 'memory/DECISIONS.md', find: '| email.transactional | 2026-12-08 |', replace: '| email.transactional | 2026-11-20 |' },
  ] });
  try {
    const r = buildStaleReport(root, NOW);
    assert.equal(find(r, 'project', 'PRJ-001').status, 'STALE');
    assert.equal(find(r, 'automation', 'AUTO-001').status, 'STALE');
    assert.equal(find(r, 'change', 'CHG-0001').status, 'OVERDUE');
    assert.equal(find(r, 'permission', 'DEC-0004').status, 'EXPIRED');
    assert.equal(r.stale.length, 4);
  } finally { rm(root); }
});

test('a permission expiring within 7 days is shown as "expires soon" but is not stale', () => {
  const root = materialise({ patches: [{ file: 'memory/DECISIONS.md', find: '| email.transactional | 2026-12-08 |', replace: '| email.transactional | 2026-12-02 |' }] });
  try {
    const r = buildStaleReport(root, NOW);
    assert.equal(find(r, 'permission', 'DEC-0004').status, 'expires soon');
    assert.equal(r.stale.length, 0);
  } finally { rm(root); }
});

test('CLI: exit 0 when fresh, 1 when stale, --write saves reviews/stale-report-YYYYMMDD.md', () => {
  assert.equal(runTool('stale-report.mjs', ['--help']).code, 0);
  assert.equal(runTool('stale-report.mjs', ['--root', GOOD, '--today', TODAY]).code, 0);
  const root = materialise({ patches: [{ file: 'projects/PRJ-001-launch-store/PROJECT.md', find: 'updated: 2026-11-25T09:00Z', replace: 'updated: 2026-10-01T09:00Z' }] });
  try {
    const r = runTool('stale-report.mjs', ['--root', root, '--today', TODAY, '--write']);
    assert.equal(r.code, 1);
    assert.ok(fs.existsSync(path.join(root, 'reviews', 'stale-report-20261128.md')));
  } finally { rm(root); }
});
