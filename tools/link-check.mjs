#!/usr/bin/env node
// link-check.mjs - checks Markdown links. Relative links offline; external links only with --external.
import path from 'node:path';
import { parseArgs, isMain, runCli, readIf, listFiles, rel, exists, Findings, formatFindings, exitFor, isDir } from './lib/common.mjs';

const HELP = `
link-check - find broken links in Markdown files.

Usage: node tools/link-check.mjs [--root <folder>] [--external] [--timeout <seconds>] [--include-fixtures]

  (default)     check every relative link points to a file or folder that exists. Works offline.
  --external    also request every http(s) address (Markdown links and bare URLs such as on "Source:" lines)
                with HEAD, then GET if HEAD is refused, and report the status.
                ERROR:   404 and other 4xx/5xx, or no response (DNS or connection failure).
                WARNING: 401, 403 and 429 (the site blocks robots) and timeouts. A warning does not fail the run.
                Never fetched: example.com and example.org, localhost, addresses with {placeholders}, and any URL
                listed in .growth-os/link-check-skip.txt (one URL per line, # comments).
  --timeout     seconds to wait per external link (default 10)
  --include-fixtures   also check files under folders named "fixtures" (skipped by default)

Private, loopback and link-local addresses (localhost, 10/8, 172.16/12, 192.168/16, 127/8, 169.254/16, ::1, fc00::/7)
and redirects to them are refused with an error and never requested. Run --external only on repositories you trust:
it requests every address written in the files.

Links inside code blocks and inline code are ignored. Anchors (#section) are not checked.
Exit code: 0 clean, 1 findings, 2 usage error.
`;

const TRAIL = /[.,;:!?*_'")\]}]+$/;

/** Extract [text](target) links outside code. Returns [{target, line}]. */
export function extractLinks(md) {
  const out = [];
  let fence = false;
  md.split(/\r?\n/).forEach((raw, i) => {
    if (/^\s*(```|~~~)/.test(raw)) { fence = !fence; return; }
    if (fence) return;
    const line = raw.replace(/`[^`]*`/g, '');
    for (const m of line.matchAll(/!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^)]*["'])?\s*\)/g)) out.push({ target: m[1], line: i + 1 });
  });
  return out;
}

/** Bare http(s) URLs outside code, with trailing punctuation removed. Returns [{target, line}]. */
export function extractBareUrls(md) {
  const out = [];
  let fence = false;
  md.split(/\r?\n/).forEach((raw, i) => {
    if (/^\s*(```|~~~)/.test(raw)) { fence = !fence; return; }
    if (fence) return;
    const line = raw.replace(/`[^`]*`/g, '');
    for (const m of line.matchAll(/https?:\/\/[^\s<>"'`|^]+/gi)) {
      let url = m[0];
      // Drop an unbalanced closing bracket (a URL inside "(...)"), then trailing punctuation.
      url = url.replace(TRAIL, '');
      if (url) out.push({ target: url, line: i + 1 });
    }
  });
  return out;
}

/** URLs that are never fetched: examples, local addresses and placeholders. */
export function skippedUrl(url) {
  if (/[{}<>$*]|%7B|%7D/i.test(url)) return true;
  let host;
  try { host = new URL(url).hostname.toLowerCase(); } catch { return true; }
  return host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0'
    || host === 'example.com' || host.endsWith('.example.com') || host === 'example.org' || host.endsWith('.example.org');
}

export function loadSkipFile(root) {
  const text = readIf(path.join(root, '.growth-os', 'link-check-skip.txt')) ?? '';
  return new Set(text.split(/\r?\n/).map((l) => l.replace(/#.*$/, '').trim()).filter(Boolean));
}

function collectExternal(root, skipDirs) {
  const seen = new Set();
  const out = [];
  for (const file of listFiles(root, { skipDirs, filter: (p) => p.toLowerCase().endsWith('.md') })) {
    const md = readIf(file) ?? '';
    const mdLinks = extractLinks(md).filter((l) => /^https?:\/\//i.test(l.target));
    for (const { target, line } of [...mdLinks, ...extractBareUrls(md)]) {
      const url = target.replace(TRAIL, '');
      const key = `${url}|${rel(root, file)}|${line}`;
      if (seen.has(key) || skippedUrl(url)) continue;
      seen.add(key);
      out.push({ url, file: rel(root, file), line });
    }
  }
  return out;
}

export function checkRelative(root, opts = {}) {
  const f = opts.findings || new Findings();
  const skip = ['.git', 'node_modules', ...(opts.includeFixtures ? [] : ['fixtures'])];
  for (const file of listFiles(root, { skipDirs: skip, filter: (p) => p.toLowerCase().endsWith('.md') })) {
    const md = readIf(file) ?? '';
    for (const { target, line } of extractLinks(md)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#') || target.startsWith('//')) continue;
      let p = target.split('#')[0].split('?')[0];
      if (!p) continue;
      try { p = decodeURIComponent(p); } catch { /* keep raw */ }
      const abs = p.startsWith('/') ? path.join(root, p) : path.resolve(path.dirname(file), p);
      if (!exists(abs)) f.error('link-broken', `${rel(root, file)}:${line}`, `Link target "${target}" does not exist.`);
    }
  }
  return { findings: f, external: collectExternal(root, skip) };
}

/** True for loopback, private, link-local and unique-local hosts (IPv4 and IPv6) and local-only names. */
export function isPrivateHost(hostname) {
  let h = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '');
  if (!h || h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal') || h.endsWith('.lan')) return true;
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(h);
  if (mapped) h = mapped[1];
  const v4 = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(h);
  if (v4) {
    const [a1, b1] = [Number(v4[1]), Number(v4[2])];
    return a1 === 0 || a1 === 10 || a1 === 127 || (a1 === 169 && b1 === 254) || (a1 === 172 && b1 >= 16 && b1 <= 31) || (a1 === 192 && b1 === 168) || (a1 === 100 && b1 >= 64 && b1 <= 127);
  }
  if (h.includes(':')) return h === '::1' || h === '::' || /^f[cd][0-9a-f]{0,2}:/.test(h) || /^fe[89ab][0-9a-f]?:/.test(h);
  return false;
}

class PrivateHostError extends Error {}

export async function request(url, method, timeoutMs, allowPrivate) {
  let current = url;
  for (let hop = 0; hop <= 5; hop++) {
    if (!allowPrivate && isPrivateHost(new URL(current).hostname)) throw new PrivateHostError(current);
    const res = await fetch(current, { method, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs), headers: { 'user-agent': 'growth-os-link-check' } });
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) { current = new URL(res.headers.get('location'), current).href; continue; }
    return res;
  }
  throw new Error('too many redirects');
}

const SOFT = new Set([401, 403, 429]);

export async function checkExternal(links, { timeoutMs = 10000, findings, concurrency = 6, skip = new Set(), allowPrivate = false } = {}) {
  const f = findings || new Findings();
  const byUrl = new Map();
  for (const l of links) {
    if (skip.has(l.url)) continue;
    if (!byUrl.has(l.url)) byUrl.set(l.url, []);
    byUrl.get(l.url).push(l);
  }
  const urls = [...byUrl.keys()];
  const results = [];
  let next = 0;
  const worker = async () => {
    while (next < urls.length) {
      const url = urls[next++];
      let status, err, timedOut = false, refused = false;
      try {
        let res = await request(url, 'HEAD', timeoutMs, allowPrivate);
        if (res.status >= 400) res = await request(url, 'GET', timeoutMs, allowPrivate);
        status = res.status;
      } catch (e) {
        refused = e instanceof PrivateHostError;
        timedOut = e.name === 'TimeoutError';
        err = timedOut ? `timed out after ${timeoutMs / 1000}s` : (e.cause?.code || e.message);
      }
      results.push({ url, status, err, timedOut });
      const first = byUrl.get(url)[0];
      const at = `${first.file}:${first.line}`;
      if (refused) f.error('link-private', at, `${url} points at a private, local or link-local address (or redirects to one). It was not fetched. Use a public address.`);
      else if (timedOut) f.warn('link-external', at, `${url} -> no answer (${err}). The site may be slow; check it by hand.`);
      else if (err) f.error('link-external', at, `${url} -> no response (${err}).`);
      else if (SOFT.has(status)) f.warn('link-external', at, `${url} -> HTTP ${status}. The site blocks robots; open it in a browser to confirm.`);
      else if (status >= 400) f.error('link-external', at, `${url} -> HTTP ${status}.`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, worker));
  return { findings: f, results };
}

export async function main(argv) {
  const o = parseArgs(argv, { bool: ['external', 'include-fixtures'], string: ['root', 'timeout'] });
  if (o.help) { console.log(HELP.trim()); return 0; }
  const root = path.resolve(o.root || process.cwd());
  if (!isDir(root)) throw new Error(`Folder not found: ${root}`);
  const timeout = o.timeout ? Number(o.timeout) : 10;
  if (!(timeout > 0)) throw new Error('--timeout must be a positive number of seconds.');
  const { findings, external } = checkRelative(root, { includeFixtures: o['include-fixtures'] });
  if (o.external) {
    const { results } = await checkExternal(external, { timeoutMs: timeout * 1000, findings, skip: loadSkipFile(root) });
    for (const r of results.sort((a, b) => a.url.localeCompare(b.url))) console.log(`${r.err ? 'ERR ' : r.status} ${r.url}`);
  } else if (external.length) {
    const n = new Set(external.map((e) => e.url)).size;
    console.log(`(${n} external address${n > 1 ? 'es' : ''} not checked; add --external to check them.)`);
  }
  console.log(formatFindings(findings.items));
  return exitFor(findings.items);
}

if (isMain(import.meta.url)) await runCli(main);
