import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTruth, organizationSchema, productSchemas, serviceSchemas, llmsTxt, sitemapXml, buildAll, jsonLdScript } from './truth-to-schema.mjs';
import { kestrel, harbor } from './fixtures.mjs';

test('store: Organization and Product/Offer from one file', () => {
  const org = organizationSchema(kestrel);
  assert.equal(org['@type'], 'Organization');
  const products = productSchemas(kestrel);
  assert.equal(products.length, 3);
  assert.equal(products[0].offers.price, '28.00');
  assert.equal(products[0].offers.priceCurrency, 'USD');
  assert.equal(products[0].offers.availability, 'https://schema.org/InStock');
  assert.equal(products[1].offers.availability, 'https://schema.org/PreOrder');
});

test('local service: LocalBusiness with phone, address and area', () => {
  const org = organizationSchema(harbor);
  assert.equal(org['@type'], 'LocalBusiness');
  assert.equal(org.telephone, '+1-202-555-0100');
  assert.equal(org.areaServed.length, 2);
  assert.equal(serviceSchemas(harbor)[0].provider['@id'], 'https://www.example.org#organization');
});

test('no aggregateRating unless verified reviews exist', () => {
  assert.equal('aggregateRating' in organizationSchema(kestrel), false);
  const bad = { ...kestrel, reviews: { source: 'x', verified: false, count: 3, average: 5 } };
  assert.throws(() => organizationSchema(bad), /verified/);
  const good = { ...kestrel, reviews: { source: 'Review platform', verified: true, count: 12, average: 4.6 } };
  assert.equal(organizationSchema(good).aggregateRating.reviewCount, 12);
});

test('validation catches bad price, duplicate sku, missing local fields', () => {
  const bad = structuredClone(kestrel);
  bad.products[0].price = '28';
  bad.products[1].sku = 'KT-001';
  const errs = validateTruth(bad);
  assert.ok(errs.some((e) => /price/.test(e)));
  assert.ok(errs.some((e) => /duplicate/.test(e)));
  const noPhone = structuredClone(harbor);
  delete noPhone.org.phone;
  assert.ok(validateTruth(noPhone).some((e) => /phone/.test(e)));
});

test('llms.txt states the same facts as the schema', () => {
  const txt = llmsTxt(kestrel);
  assert.match(txt, /# Kestrel Apparel/);
  assert.match(txt, /Everyday Tee\]\(https:\/\/www\.example\.com\/p\/everyday-tee\): 28\.00 USD, in stock/);
  assert.match(llmsTxt(harbor), /Areas served: Exampleton, Sample Heights/);
});

test('sitemap omits noindex pages and discontinued products', () => {
  const sm = sitemapXml(kestrel);
  assert.ok(sm.includes('https://www.example.com/about'));
  assert.ok(!sm.includes('/thanks'));
  assert.ok(!sm.includes('retired-cap'));
  assert.ok(sm.includes('trail-hoodie'));
});

test('JSON-LD script cannot be broken out of', () => {
  const s = jsonLdScript({ name: '</script><b>' });
  assert.ok(!s.slice(1).includes('</script><b>'));
});

test('buildAll is deterministic', () => {
  assert.deepEqual(buildAll(kestrel), buildAll(structuredClone(kestrel)));
});
