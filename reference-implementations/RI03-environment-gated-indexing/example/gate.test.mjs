import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveEnvironment, gate, renderTags, formTarget } from './gate.mjs';

const productionHosts = ['www.example.com'];

test('production needs the flag AND an allow-listed host', () => {
  assert.equal(resolveEnvironment({ deployEnv: 'production', host: 'www.example.com', productionHosts }), 'production');
  assert.equal(resolveEnvironment({ deployEnv: 'production', host: 'WWW.EXAMPLE.COM', productionHosts }), 'production');
  assert.equal(resolveEnvironment({ deployEnv: 'production', host: 'branch-123.preview.example.org', productionHosts }), 'preview');
  assert.equal(resolveEnvironment({ deployEnv: 'staging', host: 'www.example.com', productionHosts }), 'preview');
});

test('fails closed on missing input', () => {
  assert.equal(resolveEnvironment({ productionHosts }), 'preview');
  assert.equal(resolveEnvironment({ deployEnv: 'production', productionHosts }), 'preview');
  assert.equal(resolveEnvironment({ deployEnv: 'production', host: 'www.example.com', productionHosts: [] }), 'preview');
});

test('preview: noindex, disallow all, no sitemap, no tags, sandbox form', () => {
  const g = gate({ deployEnv: 'preview', host: 'x.preview.example.org', productionHosts });
  assert.equal(g.indexable, false);
  assert.match(g.robotsMeta, /noindex/);
  assert.equal(g.robotsTxt, 'User-agent: *\nDisallow: /\n');
  assert.equal(g.emitSitemap, false);
  assert.equal(renderTags(g, ['<script>pixel</script>']), '');
  assert.equal(formTarget(g, { realUrl: 'https://api.example.com/real', sandboxUrl: 'https://api.example.com/sandbox' }), 'https://api.example.com/sandbox');
});

test('production: indexable, sitemap, tags, real form', () => {
  const g = gate({ deployEnv: 'production', host: 'www.example.com', productionHosts });
  assert.equal(g.indexable, true);
  assert.match(g.robotsTxt, /Sitemap: https:\/\/www\.example\.com\/sitemap\.xml/);
  assert.equal(g.emitSitemap, true);
  assert.equal(renderTags(g, ['<a>', '<b>']), '<a>\n<b>');
  assert.equal(formTarget(g, { realUrl: 'real', sandboxUrl: 'sandbox' }), 'real');
});
