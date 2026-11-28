import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { extractLinks, checkRelative, checkExternal } from './link-check.mjs';
import { tmp, rm, runTool } from './lib/fixture.mjs';

const put = (root, p, text) => { const f = path.join(root, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };

test('extractLinks ignores code spans and fenced blocks', () => {
  const links = extractLinks('[a](a.md)\n`[b](b.md)`\n```\n[c](c.md)\n```\n![img](i.png) [d](d.md#sec "title")');
  assert.deepEqual(links.map((l) => l.target), ['a.md', 'i.png', 'd.md#sec']);
});

test('relative links: good, broken, anchors, folders, root-absolute, encoded, skipped schemes', () => {
  const root = tmp();
  try {
    put(root, 'a/one.md', '[ok](two.md) [anchor](two.md#x) [dir](../b/) [root](/b/three.md) [enc](sp%20ace.md) [mail](mailto:x@example.com) [top](#top) [bad](missing.md) [bad2](../b/nope.md#h)');
    put(root, 'a/two.md', 'x');
    put(root, 'a/sp ace.md', 'x');
    put(root, 'b/three.md', 'x');
    put(root, 'fixtures/skipped.md', '[bad](nope.md)');
    const { findings } = checkRelative(root);
    assert.deepEqual(findings.errors.map((e) => e.message.match(/"([^"]+)"/)[1]).sort(), ['../b/nope.md#h', 'missing.md']);
    assert.equal(checkRelative(root, { includeFixtures: true }).findings.errors.length, 3);
  } finally { rm(root); }
});

test('external links: status is reported; 404, timeout and HEAD-refused fallbacks', async () => {
  const server = http.createServer((req, res) => {
    if (req.url === '/ok') { res.writeHead(200); res.end('ok'); }
    else if (req.url === '/head-refused') { if (req.method === 'HEAD') { res.writeHead(405); res.end(); } else { res.writeHead(200); res.end('ok'); } }
    else if (req.url === '/slow') { setTimeout(() => { res.writeHead(200); res.end('late'); }, 1500); }
    else { res.writeHead(404); res.end('no'); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const mk = (p) => ({ url: base + p, file: 'x.md', line: 1 });
    const { findings, results } = await checkExternal([mk('/ok'), mk('/head-refused'), mk('/gone'), mk('/slow')], { timeoutMs: 300, allowPrivate: true });
    const by = Object.fromEntries(results.map((r) => [r.url.replace(base, ''), r]));
    assert.equal(by['/ok'].status, 200);
    assert.equal(by['/head-refused'].status, 200);
    assert.equal(by['/gone'].status, 404);
    assert.ok(by['/slow'].err);
    assert.equal(findings.errors.length, 1);
    assert.equal(findings.warnings.length, 1, 'a timeout is a warning');
    const all = findings.items.map((e) => e.message).join('\n');
    assert.match(all, /HTTP 404/);
    assert.match(all, /timed out/);
  } finally { server.closeAllConnections(); server.close(); }
});

test('CLI --external refuses private addresses with an error and never requests them; without --external nothing is fetched', async () => {
  const hits = [];
  const server = http.createServer((req, res) => { hits.push(req.url); res.writeHead(200); res.end('x'); });
  await new Promise((r) => server.listen(0, '0.0.0.0', r));
  const root = tmp();
  try {
    put(root, 'a.md', 'Source: http://10.255.255.1/a and http://192.168.1.5:' + server.address().port + '/b and http://[::1]:' + server.address().port + '/c');
    const { spawn } = await import('node:child_process');
    const run = (args) => new Promise((resolve) => {
      const p = spawn(process.execPath, [path.resolve('tools/link-check.mjs'), ...args], { cwd: path.resolve('.') });
      let out = '';
      p.stdout.on('data', (d) => { out += d; });
      p.on('close', (code) => resolve({ code, out }));
    });
    assert.equal((await run(['--root', root])).code, 0);
    const online = await run(['--root', root, '--external', '--timeout', '2']);
    assert.equal(online.code, 1);
    assert.match(online.out, /ERROR \[link-private\]/);
    assert.equal((online.out.match(/link-private/g) || []).length, 3);
    assert.deepEqual(hits, [], 'nothing was requested');
  } finally { rm(root); server.close(); }
});

test('isPrivateHost: loopback, private, link-local, unique-local and local names are private; public hosts are not', async () => {
  const { isPrivateHost } = await import('./link-check.mjs');
  for (const h of ['localhost', 'app.localhost', 'printer.local', '127.0.0.1', '127.9.9.9', '10.0.0.1', '172.16.0.1', '172.31.255.255', '192.168.0.1', '169.254.169.254', '0.0.0.0', '::1', '[::1]', 'fc00::1', 'fd12:3456::1', 'fe80::1', '::ffff:10.0.0.1']) assert.ok(isPrivateHost(h), h);
  for (const h of ['docs.example.net', '8.8.8.8', '172.15.0.1', '172.32.0.1', '192.169.0.1', '11.0.0.1', '2606:4700::1111']) assert.ok(!isPrivateHost(h), h);
});

test('checkExternal refuses a private host even when called directly, and does not request it', async () => {
  const hits = [];
  const server = http.createServer((req, res) => { hits.push(req.url); res.writeHead(200); res.end('x'); });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  try {
    const url = 'http://127.0.0.1:' + server.address().port + '/x';
    const { findings } = await checkExternal([{ url, file: 'x.md', line: 1 }], { timeoutMs: 500 });
    assert.deepEqual(findings.errors.map((e) => e.check), ['link-private']);
    assert.deepEqual(hits, []);
  } finally { server.closeAllConnections(); server.close(); }
});

test('redirects are followed by hand and a redirect to a private address is refused', async () => {
  const hits = [];
  const target = http.createServer((req, res) => { hits.push('target'); res.writeHead(200); res.end('x'); });
  await new Promise((r) => target.listen(0, '127.0.0.1', r));
  const first = http.createServer((req, res) => { res.writeHead(302, { location: 'http://127.0.0.1:' + target.address().port + '/secret' }); res.end(); });
  await new Promise((r) => first.listen(0, '127.0.0.1', r));
  try {
    // The first hop is allowed here only so the redirect itself can be observed; a private redirect target is then refused.
    const { request } = await import('./link-check.mjs');
    await assert.rejects(() => request('http://127.0.0.1:' + first.address().port + '/', 'GET', 500, false), /http/);
    assert.deepEqual(hits, []);
  } finally { first.closeAllConnections(); target.closeAllConnections(); first.close(); target.close(); }
});

test('CLI: --help 0, clean 0, broken 1, bad option 2', () => {
  assert.equal(runTool('link-check.mjs', ['--help']).code, 0);
  const root = tmp();
  try {
    put(root, 'a.md', '[x](b.md)');
    assert.equal(runTool('link-check.mjs', ['--root', root]).code, 1);
    put(root, 'b.md', 'x');
    assert.equal(runTool('link-check.mjs', ['--root', root]).code, 0);
    assert.equal(runTool('link-check.mjs', ['--bogus']).code, 2);
  } finally { rm(root); }
});

test('extractBareUrls finds bare URLs outside code and strips trailing punctuation', async () => {
  const { extractBareUrls } = await import('./link-check.mjs');
  const md = '- **Source:** Guide · https://docs.example.net/a/b. Next\nSee (https://docs.example.net/c), and **https://docs.example.net/d**\n`https://docs.example.net/code`\n```\nhttps://docs.example.net/fenced\n```\n';
  assert.deepEqual(extractBareUrls(md).map((x) => x.target), ['https://docs.example.net/a/b', 'https://docs.example.net/c', 'https://docs.example.net/d']);
});

test('skippedUrl: example domains, localhost and placeholders are never fetched', async () => {
  const { skippedUrl } = await import('./link-check.mjs');
  for (const u of ['https://example.com/x', 'https://shop.example.org/', 'http://localhost:3000/a', 'http://127.0.0.1/x', 'https://site.net/{slug}', 'https://site.net/<id>']) assert.ok(skippedUrl(u), u);
  assert.ok(!skippedUrl('https://docs.example.net/x'));
});

test('checkRelative collects bare and Markdown URLs once each, and leaves out skipped ones', () => {
  const root = tmp();
  try {
    put(root, 'a.md', '- **Source:** Doc https://docs.example.net/one and [same](https://docs.example.net/one)\nSee https://example.com/skip and https://docs.example.net/two.\n');
    const { external } = checkRelative(root);
    assert.deepEqual(external.map((e) => `${e.url}@${e.line}`).sort(), ['https://docs.example.net/one@1', 'https://docs.example.net/two@2']);
  } finally { rm(root); }
});

test('external statuses: 401, 403, 429 are warnings; 404 and 500 are errors; skip file and example hosts are not fetched', async () => {
  const hits = [];
  const server = http.createServer((req, res) => {
    hits.push(req.url);
    const code = { '/s401': 401, '/s403': 403, '/s429': 429, '/s404': 404, '/s500': 500, '/ok': 200 }[req.url] ?? 200;
    res.writeHead(code); res.end('x');
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const mk = (p) => ({ url: base + p, file: 'x.md', line: 1 });
    const { findings } = await checkExternal([mk('/s401'), mk('/s403'), mk('/s429'), mk('/s404'), mk('/s500'), mk('/ok'), mk('/skipme')], { timeoutMs: 1000, allowPrivate: true, skip: new Set([base + '/skipme']) });
    assert.equal(findings.warnings.length, 3);
    assert.equal(findings.errors.length, 2);
    assert.ok(!hits.includes('/skipme'));
  } finally { server.closeAllConnections(); server.close(); }
});

test('loadSkipFile reads .growth-os/link-check-skip.txt (one URL per line, comments allowed)', async () => {
  const { loadSkipFile } = await import('./link-check.mjs');
  const root = tmp();
  try {
    assert.equal(loadSkipFile(root).size, 0);
    put(root, '.growth-os/link-check-skip.txt', '# private\nhttps://private.example.net/repo\n\nhttps://other.example.net/x # note\n');
    assert.deepEqual([...loadSkipFile(root)], ['https://private.example.net/repo', 'https://other.example.net/x']);
  } finally { rm(root); }
});
