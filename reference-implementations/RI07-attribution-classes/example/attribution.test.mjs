import test from 'node:test';
import assert from 'node:assert/strict';
import { mapFreeText, buildAttribution, disagreements, summarise, rate, unknownShare } from './attribution.mjs';

test('free text maps to sources, including AI chat tools', () => {
  assert.equal(mapFreeText('ChatGPT told me about you'), 'ai_chat');
  assert.equal(mapFreeText('found you on google maps'), 'maps');
  assert.equal(mapFreeText('my neighbor recommended you'), 'referral');
  assert.equal(mapFreeText('saw a flyer'), 'other');
  assert.equal(mapFreeText('   '), 'unknown');
  assert.equal(mapFreeText(undefined), 'unknown');
});

test('classes are kept apart, strongest evidence is primary', () => {
  const r = buildAttribution({ capture: { utmMedium: 'cpc' }, enteredSource: 'search', customerSaid: 'a friend' });
  assert.equal(r.verified, 'paid');
  assert.equal(r.entered, 'search');
  assert.equal(r.customer_said, 'referral');
  assert.equal(r.primary_class, 'verified');
  assert.equal(r.primary_source, 'paid');
  assert.ok(disagreements(r));
});

test('falls back to entered, then customer_said, then unknown', () => {
  assert.equal(buildAttribution({ enteredSource: 'direct' }).primary_class, 'entered');
  const said = buildAttribution({ customerSaid: 'Instagram' });
  assert.equal(said.primary_class, 'customer_said');
  assert.equal(said.primary_source, 'social');
  const none = buildAttribution({});
  assert.equal(none.primary_class, 'unknown');
  assert.equal(none.primary_source, 'unknown');
});

test('AI referrer capture is a verified ai_chat source', () => {
  assert.equal(buildAttribution({ capture: { aiReferrer: true } }).primary_source, 'ai_chat');
});

test('summary never merges classes and counts unknown', () => {
  const recs = [
    buildAttribution({ capture: { clickId: 'x' } }),
    buildAttribution({ enteredSource: 'search' }),
    buildAttribution({ customerSaid: 'search' }),
    buildAttribution({}),
  ];
  const s = summarise(recs);
  assert.deepEqual(s.verified, { paid: 1 });
  assert.deepEqual(s.entered, { search: 1 });
  assert.deepEqual(s.customer_said, { search: 1 });
  assert.equal(s.unknown, 1);
  assert.equal(unknownShare(recs), 0.25);
});

test('unknown is never zero: empty denominators give null', () => {
  assert.equal(rate(0, 0), null);
  assert.equal(unknownShare([]), null);
  assert.equal(rate(1, 4), 0.25);
});
