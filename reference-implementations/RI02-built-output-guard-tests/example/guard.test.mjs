import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkBuiltOutput, assertBuildExists, BuildOutputMissingError } from './guard.mjs';

function page({ title = 'Everyday Tee | Kestrel Apparel', desc = 'Heavyweight cotton tee from Kestrel Apparel, made in small batches.', canonical = 'https://www.example.com/', h1 = 1, robots = '', ld = '' } = {}) {
  return `<html><head>${title ? `<title>${title}</title>` : ''}${desc ? `<meta name="description" content="${desc}">` : ''}${canonical ? `<link rel="canonical" href="${canonical}">` : ''}${robots ? `<meta name="robots" content="${robots}">` : ''}${ld}</head><body>${'<h1>Hi</h1>'.repeat(h1)}<p>Body text</p></body></html>`;
}

function build(files) {
  const dir = mkdtempSync(join(tmpdir(), 'ri02-'));
  for (const [name, body] of Object.entries(files)) {
    const p = join(dir, name);
    mkdirSync(join(p, '..'), { recursive: true });
    writeFileSync(p, body);
  }
  return dir;
}

test('missing build directory FAILS (throws), it does not skip or pass', () => {
  const missing = join(tmpdir(), 'ri02-does-not-exist-' + Date.now());
  assert.throws(() => checkBuiltOutput(missing), BuildOutputMissingError);
  assert.throws(() => assertBuildExists(undefined), BuildOutputMissingError);
});

test('empty build directory also fails', () => {
  const dir = build({ 'robots.txt': 'x' });
  assert.throws(() => checkBuiltOutput(dir), BuildOutputMissingError);
  rmSync(dir, { recursive: true });
});

test('a clean production build has no problems', () => {
  const dir = build({
    'index.html': page({ ld: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Kestrel Apparel"}</script>' }),
    'about/index.html': page({ title: 'About Kestrel Apparel and how we work', desc: 'Who makes Kestrel Apparel clothing and how each batch is produced.', canonical: 'https://www.example.com/about' }),
    'sitemap.xml': '<urlset/>',
  });
  assert.deepEqual(checkBuiltOutput(dir), []);
  rmSync(dir, { recursive: true });
});

test('detects duplicates, bad lengths, h1 count, canonical, bad JSON-LD, ratings, banned words', () => {
  const dir = build({
    'a.html': page({ h1: 2, ld: '<script type="application/ld+json">{bad json</script>' }),
    'b.html': page({ canonical: 'http://x', title: 'Short' }),
    'c.html': page({ ld: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","aggregateRating":{"ratingValue":5}}</script>' }).replace('Body text', 'the best tee ever'),
    'sitemap.xml': '<urlset/>',
  });
  const problems = checkBuiltOutput(dir, { bannedWords: ['best'] }).join('\n');
  assert.match(problems, /a\.html: expected exactly 1 h1, found 2/);
  assert.match(problems, /a\.html: JSON-LD does not parse/);
  assert.match(problems, /b\.html: canonical missing or not absolute/);
  assert.match(problems, /b\.html: title length/);
  assert.match(problems, /duplicates/);
  assert.match(problems, /c\.html: rating\/review markup/);
  assert.match(problems, /c\.html: banned word "best"/);
  rmSync(dir, { recursive: true });
});

test('preview mode requires noindex everywhere, disallow-all robots and no sitemap', () => {
  const bad = build({ 'index.html': page(), 'robots.txt': 'User-agent: *\nAllow: /', 'sitemap.xml': '<urlset/>' });
  const p = checkBuiltOutput(bad, { mode: 'preview' }).join('\n');
  assert.match(p, /indexable/);
  assert.match(p, /robots\.txt must disallow/);
  assert.match(p, /must not ship sitemap/);
  const ok = build({ 'index.html': page({ robots: 'noindex, nofollow' }), 'robots.txt': 'User-agent: *\nDisallow: /\n' });
  assert.deepEqual(checkBuiltOutput(ok, { mode: 'preview' }), []);
  rmSync(bad, { recursive: true });
  rmSync(ok, { recursive: true });
});
