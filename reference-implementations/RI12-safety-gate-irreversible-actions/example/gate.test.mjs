import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { classify, decide, scopeCovers, hook } from './gate.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const NOW = Date.UTC(2026, 10, 28);
const HEAD = '| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |\n|---|---|---|---|---|---|---|---|\n';
const ledger = (perms = '', authority = '') => `## Decisions\n${HEAD}\n## Rules\n${HEAD}\n## Permissions\n${HEAD}${perms}\n## Authority matrix\n${HEAD}${authority}\n## Missed log\n${HEAD}`;
const perm = (id, scope, exp, status = 'current', src = 'log/a.md') => `| ${id} | 2026-11-20 | permission | The AI may do it. | ${scope} | ${exp} | ${src} | ${status} |\n`;
const run = (action, text, extra = {}) => decide(action, { ledgerText: text, now: NOW, ...extra });

test('classify: irreversible shell commands, including inside compound commands', () => {
  assert.equal(classify({ tool: 'Bash', command: 'ls -la' }).gated, false);
  assert.deepEqual(classify({ tool: 'Bash', command: 'git push origin main' }).scopes.map((s) => s.scope), ['git.push']);
  assert.ok(classify({ tool: 'Bash', command: 'rm -rf build' }).scopes.some((s) => s.scope === 'delete.files'));
  assert.ok(classify({ tool: 'Bash', command: 'echo ok && git reset --hard HEAD~1' }).scopes.some((s) => s.scope === 'git.destructive'));
  assert.ok(classify({ tool: 'Bash', command: 'git push --force' }).scopes.some((s) => s.scope === 'git.destructive'));
  assert.ok(classify({ tool: 'Bash', command: 'psql -c "DROP TABLE orders"' }).scopes.some((s) => s.scope === 'delete.data'));
  assert.ok(classify({ tool: 'Bash', command: 'curl -X POST https://example.com/hook' }).scopes.some((s) => s.scope === 'http.write'));
  assert.equal(classify({ tool: 'Bash', command: 'curl https://example.com' }).gated, false);
});

test('classify: outward tools by name, and explicit scopes', () => {
  assert.deepEqual(classify({ tool: 'send_email' }).scopes.map((s) => s.scope), ['message.send']);
  assert.ok(classify({ tool: 'publish_post' }).scopes.some((s) => s.scope === 'publish'));
  assert.ok(classify({ tool: 'charge_card' }).scopes.some((s) => s.scope === 'spend'));
  assert.equal(classify({ tool: 'read_file' }).gated, false);
  assert.deepEqual(classify({ scope: 'dns.change' }).scopes.map((s) => s.scope), ['dns.change']);
});

test('scopeCovers: exact and prefix wildcard; a bare * is never accepted', () => {
  assert.ok(scopeCovers('git.push', 'git.push'));
  assert.ok(scopeCovers('git.*', 'git.push'));
  assert.ok(!scopeCovers('git.*', 'gitx.push'));
  assert.ok(!scopeCovers('git.push', 'git.destructive'));
  assert.ok(!scopeCovers('*', 'git.push'));
  assert.ok(!scopeCovers('', 'git.push'));
});

test('allow: a harmless action needs no authorization', () => {
  assert.equal(run({ tool: 'Bash', command: 'ls' }, '').decision, 'allow');
});

test('block: a gated action with no permission row', () => {
  const r = run({ tool: 'Bash', command: 'git push' }, ledger());
  assert.equal(r.decision, 'block');
  assert.match(r.reason, /No current, unexpired permission/);
  assert.deepEqual(r.needs, ['git.push']);
});

test('allow: current, unexpired permission whose scope matches (exact, wildcard, standing, expires today)', () => {
  for (const [scope, exp] of [['git.push', '2026-12-05'], ['git.*', '2026-12-05'], ['git.push', 'standing'], ['git.push', '2026-11-28']]) {
    const r = run({ tool: 'Bash', command: 'git push' }, ledger(perm('DEC-0001', scope, exp)));
    assert.equal(r.decision, 'allow', `${scope} ${exp}`);
    assert.deepEqual(r.matched, ['DEC-0001']);
  }
});

test('block: expired, withdrawn, superseded, no source, wrong scope, bare wildcard, no expiry', () => {
  const cases = [
    perm('DEC-0001', 'git.push', '2026-11-27'),
    perm('DEC-0001', 'git.push', '2026-12-05', 'withdrawn'),
    perm('DEC-0001', 'git.push', '2026-12-05', 'superseded by DEC-0002'),
    perm('DEC-0001', 'git.push', '2026-12-05', 'current', '-'),
    perm('DEC-0001', 'email.send', '2026-12-05'),
    perm('DEC-0001', '*', '2026-12-05'),
    perm('DEC-0001', 'git.push', '-'),
  ];
  for (const c of cases) assert.equal(run({ tool: 'Bash', command: 'git push' }, ledger(c)).decision, 'block', c);
});

test('a permission is not borrowed across types: only Type permission counts', () => {
  const row = '| DEC-0001 | 2026-11-20 | decision | The AI may push. | git.push | standing | log/a.md | current |\n';
  const text = `## Decisions\n${HEAD}${row}\n## Rules\n${HEAD}\n## Permissions\n${HEAD}\n## Authority matrix\n${HEAD}\n## Missed log\n${HEAD}`;
  assert.equal(run({ tool: 'Bash', command: 'git push' }, text).decision, 'block');
});

test('every scope of a compound action must be covered', () => {
  const text = ledger(perm('DEC-0001', 'git.push', 'standing'));
  const r = run({ tool: 'Bash', command: 'git push && rm -rf dist' }, text);
  assert.equal(r.decision, 'block');
  assert.deepEqual(r.needs.sort(), ['delete.files', 'git.push']);
  const ok = run({ tool: 'Bash', command: 'git push && rm -rf dist' }, ledger(perm('DEC-0001', 'git.push', 'standing') + perm('DEC-0002', 'delete.*', '2026-12-01')));
  assert.equal(ok.decision, 'allow');
  assert.deepEqual(ok.matched, ['DEC-0001', 'DEC-0002']);
});

test('a NEVER authority row beats a permission', () => {
  const authority = '| DEC-0009 | 2026-11-01 | authority | NEVER: spend money without the founder. | spend.* | standing | log/a.md | current |\n';
  const text = ledger(perm('DEC-0001', 'spend', 'standing'), authority);
  const r = run({ tool: 'charge_card' }, text);
  assert.equal(r.decision, 'block');
  assert.deepEqual(r.matched, ['DEC-0009']);
  assert.match(r.reason, /never/i);
});

test('freeze blocks everything gated even with a valid permission; unreadable ledger blocks', () => {
  const text = ledger(perm('DEC-0001', 'git.push', 'standing'));
  assert.equal(run({ tool: 'Bash', command: 'git push' }, text, { frozen: true }).decision, 'block');
  assert.equal(run({ tool: 'Bash', command: 'ls' }, text, { frozen: true }).decision, 'allow');
  assert.equal(decide({ tool: 'Bash', command: 'git push' }, { ledgerText: null, now: NOW }).decision, 'block');
});

test('hook adapter: JSON in, exit code out; invalid input fails closed; audit line is written', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ri12-'));
  try {
    const ledgerFile = path.join(dir, 'DECISIONS.md');
    fs.writeFileSync(ledgerFile, ledger(perm('DEC-0001', 'git.push', '2026-12-05')));
    const auditFile = path.join(dir, 'audit', 'audit.jsonl');
    const ev = (command) => JSON.stringify({ tool_name: 'Bash', tool_input: { command } });
    assert.equal(hook(ev('git push'), { ledgerFile, now: NOW, auditFile }).exitCode, 0);
    const blocked = hook(ev('rm -rf /'), { ledgerFile, now: NOW, auditFile });
    assert.equal(blocked.exitCode, 2);
    assert.match(blocked.message, /^Blocked:/);
    assert.equal(hook('not json', { ledgerFile, now: NOW }).exitCode, 2);
    assert.equal(hook('', { ledgerFile, now: NOW }).exitCode, 2);
    assert.equal(hook(ev('git push'), { ledgerFile: path.join(dir, 'missing.md'), now: NOW }).exitCode, 2);
    const lines = fs.readFileSync(auditFile, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
    assert.deepEqual(lines.map((l) => l.decision), ['allow', 'block']);
    assert.ok(fs.existsSync(path.join(dir, 'freeze')) === false);
    fs.writeFileSync(path.join(dir, 'freeze'), '');
    assert.equal(hook(ev('git push'), { ledgerFile, now: NOW, frozenFile: path.join(dir, 'freeze') }).exitCode, 2);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('hook CLI: exit 0 allows, exit 2 blocks, reason goes to stderr', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ri12-'));
  try {
    const ledgerFile = path.join(dir, 'DECISIONS.md');
    fs.writeFileSync(ledgerFile, ledger(perm('DEC-0001', 'git.push', '2026-12-05')));
    const call = (input) => spawnSync(process.execPath, [path.join(HERE, 'gate-hook.mjs'), '--ledger', ledgerFile, '--today', '2026-11-28'], { input, encoding: 'utf8' });
    const ok = call(JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'git push' } }));
    assert.equal(ok.status, 0);
    const no = call(JSON.stringify({ tool_name: 'send_email', tool_input: {} }));
    assert.equal(no.status, 2);
    assert.match(no.stderr, /Blocked/);
    assert.equal(call('garbage').status, 2);
    assert.equal(spawnSync(process.execPath, [path.join(HERE, 'gate-hook.mjs'), '--help']).status, 0);
    assert.equal(spawnSync(process.execPath, [path.join(HERE, 'gate-hook.mjs')], { input: '{}' }).status, 2);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
