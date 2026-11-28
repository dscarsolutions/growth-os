import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { scanText, scanTree, parseAllow, loadDenylist, installHook } from './privacy-guard.mjs';
import { tmp, rm, runTool, gitInit, TOOLS_DIR } from './lib/fixture.mjs';

// Sensitive-looking samples are built at run time so this file never holds a real-looking value.
const rules = (text, opts) => [...new Set(scanText(text, opts).map((h) => h.rule))];
const AWS = ['AKIA', 'ABCDEFGHIJKLMNOP'].join('');
const VIN_SAMPLE = ['1M8GDM9A', 'X', 'KP042788'].join('');
const PHONE_REAL = ['415', '867', '5309'].join('-');
const CARD_OK = ['4111', '1111', '1111', '1111'].join(' ');
const CARD_BAD = ['4111', '1111', '1111', '1112'].join(' ');
const SSN = ['123', '45', '6789'].join('-');
const AT = '@';
const E = (local, domain) => local + AT + domain; // emails are built at run time
const PW = ['pass', 'word'].join('');
const PEM = ['-----BEGIN RSA ', 'PRIVATE KEY-----'].join('');

test('secrets: key patterns, private keys, assigned passwords, credentials in URLs', () => {
  assert.deepEqual(rules(`key ${AWS}`), ['secret']);
  assert.deepEqual(rules(PEM), ['secret']);
  assert.deepEqual(rules(PW + ' = "hunter2hunter2"'), ['secret']);
  assert.deepEqual(rules(['to', 'ken'].join('') + ': abcdef123456'), ['secret']);
  assert.deepEqual(rules('open https://admin:s3cretpass' + AT + 'db.example.com/x'), ['secret']);
  assert.deepEqual(rules('Authorization: Bearer ' + 'a'.repeat(30)), ['secret']);
  assert.deepEqual(rules('ghp_' + 'a1B2c3D4e5'.repeat(4)), ['secret']);
});

test('secrets: placeholders and short values are not flagged, and the match is masked in the message', () => {
  assert.deepEqual(rules('password = "<your password>"'), []);
  assert.deepEqual(rules('api_key: your-api-key-here'), []);
  assert.deepEqual(rules('token: abc'), []);
  const msg = scanText(`key ${AWS}`)[0].message;
  assert.ok(!msg.includes(AWS), 'the full secret must not be echoed');
});

test('emails: example domains and .test are allowed; others are flagged unless allow-listed', () => {
  assert.deepEqual(rules('mail ' + E('a', 'example.com') + ' ' + E('b', 'shop.example.org') + ' ' + E('c', 'thing.test')), []);
  assert.deepEqual(rules('mail ' + E('owner', 'acme-widgets.net')), ['email']);
  const allow = parseAllow('# own address\n' + E('hello', 'acme-widgets.net') + '\n');
  assert.deepEqual(rules('mail ' + E('hello', 'acme-widgets.net'), { allow }), []);
  assert.deepEqual(rules('mail ' + E('other', 'acme-widgets.net'), { allow }), ['email']);
  assert.deepEqual(rules('mail ' + E('x', 'sub.acme-widgets.net'), { allow: parseAllow('acme-widgets.net') }), []);
});

test('phones: 555-01xx allowed; real-looking numbers flagged unless allow-listed', () => {
  assert.deepEqual(rules('call 555-0100 or (212) 555-0123 or 212-555-0199'), []);
  assert.deepEqual(rules(`call ${PHONE_REAL}`), ['phone']);
  assert.deepEqual(rules('call ' + ['+44', '20', '7946', '0958'].join(' ')), ['phone']);
  assert.deepEqual(rules(`call ${PHONE_REAL}`, { allow: parseAllow(PHONE_REAL) }), []);
  assert.deepEqual(rules('call ' + ['212', '555', '0200'].join('-')), ['phone'], '555-02xx is not in the allowed range');
});

test('VIN-like strings are flagged; ordinary long words and hashes are not', () => {
  assert.deepEqual(rules(`vehicle ${VIN_SAMPLE}`), ['vin']);
  assert.deepEqual(rules('internationalization-extraordinarily'), []);
  assert.deepEqual(rules('commit ' + 'a'.repeat(40)), []);
});

test('card numbers need a valid Luhn check; SSN pattern is flagged', () => {
  assert.deepEqual(rules(`card ${CARD_OK}`), ['card']);
  assert.deepEqual(rules(`order ${CARD_BAD}`), []);
  assert.deepEqual(rules(`ssn ${SSN}`), ['ssn']);
  assert.deepEqual(rules('ssn 000-12-3456 and 666-12-3456'), []);
});

test('look-alike and hidden characters are flagged', () => {
  const cyr = String.fromCharCode(0x430); // Cyrillic a
  const zw = String.fromCharCode(0x200B); // zero-width space
  const full = String.fromCharCode(0xFF41, 0xFF42, 0xFF43); // full-width letters
  assert.deepEqual(rules('p' + cyr + 'ypal'), ['lookalike']); // Cyrillic a inside a Latin word
  assert.deepEqual(rules('safe' + zw + 'text'), ['lookalike']);
  assert.deepEqual(rules(full), ['lookalike']);
  const privet = String.fromCharCode(0x41F, 0x440, 0x438, 0x432, 0x435, 0x442) + ' ' + String.fromCharCode(0x43C, 0x438, 0x440);
  assert.deepEqual(rules(privet), [], 'plain Cyrillic text is not a look-alike');
});

test('denylist: plain lines are case-insensitive whole words, re: lines are case-sensitive regex', () => {
  const denylist = loadDenylist('# comment\nZephyr\nre:\\bQX-\\d{2}\\b\n');
  assert.deepEqual(rules('about ZEPHYR today', { denylist }), ['denylist']);
  assert.deepEqual(rules('zephyrs are winds', { denylist }), [], 'whole word only');
  assert.deepEqual(rules('ticket QX-12', { denylist }), ['denylist']);
  assert.deepEqual(rules('ticket qx-12', { denylist }), [], 're: lines are case-sensitive');
});

test('scanTree: --allow-path exempts files, the allow file itself is skipped, results name file and line', () => {
  const root = tmp();
  try {
    fs.mkdirSync(path.join(root, '.growth-os'));
    fs.mkdirSync(path.join(root, 'notes'));
    fs.writeFileSync(path.join(root, '.growth-os', 'privacy-allow.txt'), E('owner', 'acme-widgets.net') + '\n');
    fs.writeFileSync(path.join(root, 'a.md'), 'line one\nwrite to ' + E('owner', 'acme-widgets.net') + '\n');
    fs.writeFileSync(path.join(root, 'notes', 'b.md'), 'Zephyr roadmap\n');
    fs.writeFileSync(path.join(root, 'notes', 'c.md'), 'Zephyr again\n');
    fs.writeFileSync(path.join(root, 'bin.dat'), Buffer.from([0, 1, 2, 3]));
    const denylist = loadDenylist('Zephyr');
    let f = scanTree(root, { denylist });
    assert.deepEqual(f.errors.map((e) => e.file).sort(), ['notes/b.md:1', 'notes/c.md:1']);
    f = scanTree(root, { denylist, allowPaths: ['notes/b.md', 'notes/c.md'] });
    assert.equal(f.errors.length, 0);
  } finally { rm(root); }
});

test('CLI: --help 0, clean 0, findings 1, --denylist and --allow-path work', () => {
  assert.equal(runTool('privacy-guard.mjs', ['--help']).code, 0);
  const root = tmp();
  try {
    fs.writeFileSync(path.join(root, 'ok.md'), 'Nothing here. hello@example.com\n');
    assert.equal(runTool('privacy-guard.mjs', ['--root', root]).code, 0);
    fs.writeFileSync(path.join(root, 'bad.md'), 'Zephyr launch plan\n');
    fs.writeFileSync(path.join(root, 'deny.txt'), 'zephyr\n');
    const r = runTool('privacy-guard.mjs', ['--root', root, '--denylist', path.join(root, 'deny.txt'), '--allow-path', 'deny.txt']);
    assert.equal(r.code, 1);
    assert.match(r.out, /bad\.md:1/);
    const r2 = runTool('privacy-guard.mjs', ['--root', root, '--denylist', path.join(root, 'deny.txt'), '--allow-path', 'deny.txt', '--allow-path', 'bad.md']);
    assert.equal(r2.code, 0);
    assert.equal(runTool('privacy-guard.mjs', ['--wat']).code, 2);
  } finally { rm(root); }
});

test('git: --git scans tracked files only; --install-hook writes a pre-push hook; --pre-push blocks bad commits', () => {
  const root = tmp();
  try {
    fs.writeFileSync(path.join(root, 'ok.md'), 'fine\n');
    gitInit(root);
    fs.writeFileSync(path.join(root, 'untracked.md'), E('owner', 'acme-widgets.net') + '\n');
    assert.equal(runTool('privacy-guard.mjs', ['--root', root, '--git']).code, 0, 'untracked files are not scanned in --git mode');

    const hook = installHook(root, { extraArgs: [] });
    const body = fs.readFileSync(hook, 'utf8');
    assert.match(body, /^#!\/bin\/sh/);
    assert.match(body, /growth-os privacy guard/);
    assert.match(body, /--pre-push/);
    // A foreign hook is never overwritten silently.
    fs.writeFileSync(hook, '#!/bin/sh\necho mine\n');
    assert.throws(() => installHook(root), /different pre-push hook/);
    installHook(root, { force: true });

    // Commit a bad file, then feed the hook's stdin the way git does.
    fs.writeFileSync(path.join(root, 'leak.md'), 'contact ' + E('owner', 'acme-widgets.net') + '\n');
    const g = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...a], { cwd: root, encoding: 'utf8' });
    g('add', 'leak.md'); g('commit', '-q', '-m', 'add leak');
    const sha = g('rev-parse', 'HEAD').trim();
    const input = `refs/heads/main ${sha} refs/heads/main ${'0'.repeat(40)}\n`;
    const r = runTool('privacy-guard.mjs', ['--root', root, '--pre-push'], { input });
    assert.equal(r.code, 1);
    assert.match(r.out, /leak\.md:1 \(commit /);
    // An email is personal data, so --allow-path (denylist only) does not excuse it.
    const still = runTool('privacy-guard.mjs', ['--root', root, '--pre-push', '--allow-path', 'leak.md'], { input });
    assert.equal(still.code, 1);
  } finally { rm(root); }
});

test('the tool itself is zero-dependency (imports only node: built-ins and local files)', () => {
  const src = fs.readFileSync(path.join(TOOLS_DIR, 'privacy-guard.mjs'), 'utf8');
  for (const m of src.matchAll(/^import .* from '([^']+)'/gm)) assert.match(m[1], /^(node:|\.\/)/);
});

test('pre-push: a commit with a non-ASCII file name is still scanned (no quoted-name bypass)', () => {
  const root = tmp();
  try {
    fs.writeFileSync(path.join(root, 'ok.md'), 'fine\n');
    gitInit(root);
    const odd = 'caf' + String.fromCharCode(0xe9) + ' notes ' + String.fromCharCode(0x4e2d) + '.md';
    fs.writeFileSync(path.join(root, odd), 'contact ' + E('owner', 'acme-widgets.net') + '\n');
    const g = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...a], { cwd: root, encoding: 'utf8' });
    g('add', '-A'); g('commit', '-q', '-m', 'odd name');
    const sha = g('rev-parse', 'HEAD').trim();
    const input = 'refs/heads/main ' + sha + ' refs/heads/main ' + '0'.repeat(40) + '\n';
    const r = runTool('privacy-guard.mjs', ['--root', root, '--pre-push'], { input });
    assert.equal(r.code, 1);
    assert.ok(r.out.includes('notes'), 'the odd file name is reported');
    assert.ok(r.out.includes('[email]'));
  } finally { rm(root); }
});

test('hook install: arguments are single-quoted so $, backticks, double and single quotes cannot run code', async () => {
  const { shq } = await import('./privacy-guard.mjs');
  const bad = ['$(touch pwned)', '`touch pwned`', 'a"b', "it's", 'x; touch pwned', '$HOME'];
  for (const a of bad) {
    const q = shq(a);
    assert.ok(q.startsWith("'") && q.endsWith("'"));
    assert.equal(q.slice(1, -1).split("'\\''").join("'"), a, 'single quotes are escaped as quote-backslash-quote-quote');
  }
  const root = tmp();
  try {
    fs.writeFileSync(path.join(root, 'ok.md'), 'fine\n');
    gitInit(root);
    const hook = installHook(root, { extraArgs: ['--allow-path', '$(touch pwned)', '--allow-path', "it's `x` \"y\""] });
    const body = fs.readFileSync(hook, 'utf8');
    assert.ok(body.includes("'$(touch pwned)'"));
    assert.ok(body.includes(shq("it's `x` \"y\"")));
    assert.ok(!body.includes('"$(touch pwned)"'));
    // Where a POSIX shell is available, run the hook: the injected command must not execute.
    const sh = spawnSync('sh', ['-c', 'echo ok'], { encoding: 'utf8' });
    if (sh.status === 0) {
      spawnSync('sh', [hook], { cwd: root, input: '', encoding: 'utf8' });
      assert.ok(!fs.existsSync(path.join(root, 'pwned')), 'the injected command did not run');
    }
  } finally { rm(root); }
});
