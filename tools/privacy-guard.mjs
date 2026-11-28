#!/usr/bin/env node
// privacy-guard.mjs - blocks secrets, personal data and banned terms before they reach a repository.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs, isMain, runCli, readIf, listFiles, rel, Findings, formatFindings, exitFor, wordRegex, isDir } from './lib/common.mjs';

const HELP = `
privacy-guard - find secrets, personal data and banned terms in a folder or git repository.

Usage:
  node tools/privacy-guard.mjs [--root <dir>] [--denylist <file>] [--allow-path <path>]...
  node tools/privacy-guard.mjs --git                 scan tracked files only
  node tools/privacy-guard.mjs --install-hook        write .git/hooks/pre-push that runs this guard
  node tools/privacy-guard.mjs --pre-push            (used by the hook) scan every commit being pushed

What it flags:
  secrets (key patterns, private keys, passwords/tokens assigned in text, credentials in URLs),
  email addresses and phone numbers not listed in .growth-os/privacy-allow.txt
  (example.com/.org/.test emails and 555-01xx phones are always allowed),
  VIN-like strings, card numbers (Luhn-valid), US SSN patterns,
  look-alike or hidden characters (mixed-script words, zero-width, bidi controls),
  and denylist terms.

Options:
  --root <dir>        folder to scan (default: current folder)
  --allow <file>      allow-list file (default: <root>/.growth-os/privacy-allow.txt)
  --denylist <file>   one term per line; "re:" lines are case-sensitive regex; others are
                      case-insensitive whole words. Lines starting with # are comments.
  --allow-path <p>    exact relative file path (e.g. LICENSE) exempt from denylist hits only.
                      Secret, personal-data and look-alike hits are never exempted. Repeatable.
  --git               scan files tracked by git instead of walking the folder
  --install-hook      install the pre-push hook (add --force to replace a foreign hook)
  --help              this text

Exit code: 0 clean, 1 findings, 2 usage error.
`;

const ZERO = '0'.repeat(40);
const BINARY_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.pdf', '.zip', '.gz', '.woff', '.woff2', '.ttf', '.mp4', '.mov', '.mp3', '.xlsx', '.docx']);
const HOOK_MARK = '# growth-os privacy guard (pre-push)';

export function parseAllow(text = '') {
  const a = { emails: new Set(), domains: new Set(), phones: new Set(), literals: new Set() };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    if (!line) continue;
    a.literals.add(line.toLowerCase());
    if (line.includes('@') && !line.startsWith('@')) a.emails.add(line.toLowerCase());
    else if (line.startsWith('@')) a.domains.add(line.slice(1).toLowerCase());
    else if (/^[+\d(][\d\s().+-]{6,}$/.test(line)) a.phones.add(line.replace(/\D/g, '').slice(-10));
    else a.domains.add(line.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, ''));
  }
  return a;
}

const domainOk = (d, set) => [...set].some((x) => d === x || d.endsWith('.' + x));
function emailAllowed(email, allow) {
  const e = email.toLowerCase();
  const d = e.split('@')[1];
  if (d === 'example.com' || d === 'example.org' || d.endsWith('.example.com') || d.endsWith('.example.org') || d.endsWith('.test')) return true;
  return allow.emails.has(e) || domainOk(d, allow.domains);
}
function phoneAllowed(match, allow) {
  const digits = match.replace(/\D/g, '');
  const last10 = digits.slice(-10);
  if (/^55501\d\d$/.test(last10.slice(3)) || (/55501\d\d$/.test(digits) && digits.length <= 11)) return true;
  return allow.phones.has(last10);
}
function luhn(num) {
  let sum = 0, alt = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let n = num.charCodeAt(i) - 48;
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
}
const mask = (s) => (s.length <= 8 ? '***' : `${s.slice(0, 4)}***(${s.length} chars)`);

const SECRET_PATTERNS = [
  ['private key block', /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY(?: BLOCK)?-----/],
  ['AWS access key id', /\bAKIA[0-9A-Z]{16}\b/],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/],
  ['Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['Stripe live key', /\b[sr]k_live_[0-9A-Za-z]{16,}\b/],
  ['API secret key (sk-...)', /\bsk-[A-Za-z0-9_-]{20,}\b/],
  ['JSON web token', /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/],
  ['bearer token', /\bBearer\s+[A-Za-z0-9._~+/-]{24,}={0,2}/],
  ['credentials inside a URL', /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]+:[^\s/@]{3,}@[^\s/]+/i],
];
const ASSIGN = /\b(?:password|passwd|pwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|token)\b["']?\s*[:=]\s*["']?([^\s"'<>,;)]{8,})/gi;
const PLACEHOLDER = /^(?:your|<|\$\{|\{\{|xxx|\*{3}|changeme|example|placeholder|todo|redacted|env\.|process\.|none$|null$|true$|false$|undefined)/i;

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g;
const PHONE_US = /(?<![\d.])(?:\+?1[\s.-]?)?(?:\(\d{3}\)\s?|\d{3}[\s.-])\d{3}[\s.-]\d{4}(?!\d)/g;
const PHONE_INTL = /(?<![\d.])\+\d{1,3}[\s.-]?\d{1,4}(?:[\s.-]?\d{2,4}){2,4}(?!\d)/g;
const VIN = /(?<![A-Za-z0-9])[A-HJ-NPR-Za-hj-npr-z0-9]{17}(?![A-Za-z0-9])/g;
const CARD = /(?<![\d-])(?:\d[ -]?){12,18}\d(?![\d-])/g;
const SSN = /(?<![\d-])(?!000|666|9\d\d)\d{3}-(?!00)\d{2}-(?!0000)\d{4}(?![\d-])/g;
const HIDDEN = /[\u200B-\u200F\u2060\u202A-\u202E\u2066-\u2069\uFEFF]/;
const FULLWIDTH = /[\uFF21-\uFF3A\uFF41-\uFF5A]/;

export function loadDenylist(text = '') {
  const out = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('re:')) out.push({ term: line, re: new RegExp(line.slice(3), 'g') });
    else out.push({ term: line, re: wordRegex(line, 'giu') });
  }
  return out;
}

/** Scan one text. Returns [{rule, line, message}]. */
export function scanText(text, { allow = parseAllow(''), denylist = [] } = {}) {
  const hits = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const n = idx + 1;
    const add = (rule, message) => hits.push({ rule, line: n, message });
    for (const [label, re] of SECRET_PATTERNS) {
      const m = re.exec(line);
      if (m) add('secret', `Looks like a ${label}: ${mask(m[0])}. Remove it and rotate the credential.`);
    }
    ASSIGN.lastIndex = 0;
    let am;
    while ((am = ASSIGN.exec(line))) {
      if (!PLACEHOLDER.test(am[1])) add('secret', `A password, key or token is written in plain text (${mask(am[1])}). Store it in a password manager, not in a file.`);
    }
    for (const m of line.matchAll(EMAIL)) {
      if (!emailAllowed(m[0], allow)) add('email', `Email address ${m[0]} is not on the allow-list. Remove it or add it to .growth-os/privacy-allow.txt if it is the business's own public address.`);
    }
    const phones = [...line.matchAll(PHONE_US), ...line.matchAll(PHONE_INTL)];
    for (const m of phones) {
      if (!phoneAllowed(m[0], allow)) add('phone', `Phone number ${m[0].trim()} is not on the allow-list. Remove it or add the business's own public number to .growth-os/privacy-allow.txt.`);
    }
    for (const m of line.matchAll(VIN)) {
      const v = m[0];
      const digits = (v.match(/\d/g) || []).length;
      if (digits >= 3 && v.length - digits >= 3 && /[A-Za-z]/.test(v)) add('vin', `${mask(v)} looks like a vehicle identification number (17 characters).`);
    }
    for (const m of line.matchAll(CARD)) {
      const digits = m[0].replace(/\D/g, '');
      if (digits.length >= 13 && digits.length <= 19 && luhn(digits)) add('card', `${mask(digits)} passes the card-number check. Never store card numbers.`);
    }
    for (const m of line.matchAll(SSN)) add('ssn', `${mask(m[0])} matches the US social security number pattern.`);
    if (HIDDEN.test(line)) add('lookalike', 'Hidden character (zero-width or text-direction control) found. It can disguise text; remove it.');
    if (FULLWIDTH.test(line)) add('lookalike', 'Full-width letters found; they imitate normal letters. Replace them with plain letters.');
    for (const w of line.match(/[\p{L}\p{M}]{2,}/gu) || []) {
      if (/\p{Script=Latin}/u.test(w) && /[\p{Script=Cyrillic}\p{Script=Greek}]/u.test(w)) {
        add('lookalike', `The word "${w}" mixes Latin letters with Cyrillic or Greek look-alikes.`);
      }
    }
    for (const d of denylist) {
      d.re.lastIndex = 0;
      if (d.re.test(line)) add('denylist', `A banned term matched (${d.term.startsWith('re:') ? 'pattern ' + d.term : '"' + d.term + '"'}).`);
    }
  });
  return hits;
}

/** Exact relative path match only (no prefixes, no globs). Used for denylist exceptions. */
function pathAllowed(relPath, paths) {
  const norm = (p) => p.replace(/\\/g, '/').replace(/^\.\//, '');
  return paths.some((p) => norm(p) === relPath);
}
/** Drop denylist hits for exact-path exceptions. Secret, PII and look-alike hits always stay. */
function filterHits(hits, relPath, allowPaths) {
  return pathAllowed(relPath, allowPaths) ? hits.filter((h) => h.rule !== 'denylist') : hits;
}
const looksBinary = (buf) => buf.subarray(0, 8000).includes(0);

/** Scan a folder or a list of files. Returns Findings. */
export function scanTree(root, opts = {}) {
  const f = opts.findings || new Findings();
  const allowText = opts.allowText ?? readIf(path.join(root, '.growth-os', 'privacy-allow.txt')) ?? '';
  const allow = parseAllow(allowText);
  const denylist = opts.denylist || [];
  const allowPaths = opts.allowPaths || [];
  let files = opts.files;
  if (!files) files = listFiles(root);
  for (const file of files) {
    const rp = rel(root, file);
    if (rp === '.growth-os/privacy-allow.txt') continue;
    if (BINARY_EXT.has(path.extname(file).toLowerCase())) continue;
    let buf;
    try { buf = fs.readFileSync(file); } catch { continue; }
    if (looksBinary(buf)) continue;
    for (const h of filterHits(scanText(buf.toString('utf8').replace(/^\uFEFF/, ''), { allow, denylist }), rp, allowPaths)) {
      f.error(`privacy`, `${rp}:${h.line}`, `[${h.rule}] ${h.message}`);
    }
  }
  return f;
}

const git = (cwd, args, input) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], input, maxBuffer: 64 * 1024 * 1024 });

function scanPush(root, stdinText, opts) {
  const f = new Findings();
  const allow = parseAllow(opts.allowText ?? readIf(path.join(root, '.growth-os', 'privacy-allow.txt')) ?? '');
  const seen = new Set();
  for (const line of stdinText.split(/\r?\n/).filter(Boolean)) {
    const [, localSha, , remoteSha] = line.split(/\s+/);
    if (!localSha || localSha === ZERO) continue;
    const range = remoteSha === ZERO ? [localSha, '--not', '--remotes'] : [`${remoteSha}..${localSha}`];
    let commits;
    try { commits = git(root, ['rev-list', ...range]).split('\n').filter(Boolean); }
    catch { commits = [localSha]; }
    for (const c of commits) {
      const names = git(root, ['diff-tree', '-z', '--no-commit-id', '--name-only', '-r', '--diff-filter=AM', '--root', c]).split('\0').filter(Boolean);
      for (const name of names) {
        if (name === '.growth-os/privacy-allow.txt') continue;
        const key = c + ':' + name;
        if (seen.has(key)) continue;
        seen.add(key);
        let content;
        try { content = execFileSync('git', ['show', `${c}:${name}`], { cwd: root, maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }); }
        catch (e) { f.error('privacy', `${name} (commit ${c.slice(0, 7)})`, `[unreadable] The guard could not read this file from the commit (${String(e.stderr || e.message).trim().split('\n')[0]}), so it was not checked. Fix the problem; the push stays blocked until then.`); continue; }
        if (looksBinary(content) || BINARY_EXT.has(path.extname(name).toLowerCase())) continue;
        for (const h of filterHits(scanText(content.toString('utf8'), { allow, denylist: opts.denylist || [] }), name, opts.allowPaths || [])) {
          f.error('privacy', `${name}:${h.line} (commit ${c.slice(0, 7)})`, `[${h.rule}] ${h.message}`);
        }
      }
    }
  }
  return f;
}

/** Quote one argument for a POSIX shell: wrap in single quotes; a single quote becomes '\''. */
export function shq(a) { return "'" + String(a).split("'").join("'\\''") + "'"; }

export function installHook(root, { force = false, extraArgs = [] } = {}) {
  const top = git(root, ['rev-parse', '--show-toplevel']).trim();
  const hooks = path.resolve(root, git(root, ['rev-parse', '--git-path', 'hooks']).trim());
  fs.mkdirSync(hooks, { recursive: true });
  const hookFile = path.join(hooks, 'pre-push');
  const existing = readIf(hookFile);
  if (existing !== null && !existing.includes(HOOK_MARK) && !force) {
    throw new Error(`A different pre-push hook already exists at ${hookFile}. Add --force to replace it, or call this guard from it.`);
  }
  const self = fileURLToPath(import.meta.url);
  const relSelf = path.relative(top, self).split(path.sep).join('/');
  const toolRef = relSelf.startsWith('..') ? shq(self.split(path.sep).join('/')) : `"$(git rev-parse --show-toplevel)"${shq('/' + relSelf)}`;
  const quoted = extraArgs.map(shq).join(' ');
  const script = `#!/bin/sh\n${HOOK_MARK}\n# Blocks the push when a commit contains secrets, personal data or banned terms.\nexec node ${toolRef} --pre-push ${quoted}\n`;
  fs.writeFileSync(hookFile, script, { mode: 0o755 });
  try { fs.chmodSync(hookFile, 0o755); } catch { /* ignore on filesystems without modes */ }
  return hookFile;
}

export async function main(argv) {
  const o = parseArgs(argv, { bool: ['git', 'install-hook', 'pre-push', 'force'], string: ['root', 'allow', 'denylist'], multi: ['allow-path'] });
  if (o.help) { console.log(HELP.trim()); return 0; }
  const root = path.resolve(o.root || process.cwd());
  if (!isDir(root)) throw new Error(`Folder not found: ${root}`);
  const extra = [];
  if (o.denylist) extra.push('--denylist', path.resolve(o.denylist));
  for (const p of o['allow-path']) extra.push('--allow-path', p);
  if (o['install-hook']) {
    const file = installHook(root, { force: o.force, extraArgs: extra });
    console.log(`Installed pre-push hook: ${file}`);
    return 0;
  }
  let denylist = [];
  if (o.denylist) {
    const t = readIf(path.resolve(o.denylist));
    if (t === null) throw new Error(`Denylist file not found: ${o.denylist}`);
    denylist = loadDenylist(t);
  }
  const allowText = o.allow ? (readIf(path.resolve(o.allow)) ?? '') : undefined;
  let findings;
  if (o['pre-push']) {
    const stdin = fs.readFileSync(0, 'utf8');
    findings = scanPush(root, stdin, { denylist, allowPaths: o['allow-path'], allowText });
    if (findings.errors.length) console.error('Push blocked by the Growth OS privacy guard.');
  } else if (o.git) {
    const files = git(root, ['ls-files', '-z']).split('\0').filter(Boolean).map((p) => path.join(root, p));
    findings = scanTree(root, { files, denylist, allowPaths: o['allow-path'], allowText });
  } else {
    findings = scanTree(root, { denylist, allowPaths: o['allow-path'], allowText });
  }
  console.log(formatFindings(findings.items));
  return exitFor(findings.items);
}

if (isMain(import.meta.url)) await runCli(main);
