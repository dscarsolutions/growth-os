import test from 'node:test';
import assert from 'node:assert/strict';
import { regionPolicy, effectiveConsent, allowedScripts, policyMismatches } from './consent.mjs';

const scripts = [
  { id: 'cart-session', category: 'necessary' },
  { id: 'analytics-tool', category: 'analytics' },
  { id: 'ads-pixel', category: 'ads' },
];

test('opt-in region: banner, everything non-essential off by default', () => {
  const c = effectiveConsent({ country: 'de' });
  assert.equal(c.showBanner, true);
  assert.deepEqual(allowedScripts(scripts, c).map((s) => s.id), ['cart-session']);
});

test('opt-out region: no banner, on by default, opt-out link present', () => {
  const c = effectiveConsent({ country: 'US' });
  assert.equal(c.showBanner, false);
  assert.equal(c.optOutLink, true);
  assert.equal(allowedScripts(scripts, c).length, 3);
});

test('unknown or missing region gets the strict default', () => {
  assert.equal(regionPolicy(undefined).mode, 'opt-in');
  assert.equal(regionPolicy('ZZ').banner, true);
  assert.equal(effectiveConsent({}).ads, false);
});

test('stored choice wins and hides the banner', () => {
  const eu = effectiveConsent({ country: 'FR', stored: { analytics: true, ads: false } });
  assert.equal(eu.analytics, true);
  assert.equal(eu.ads, false);
  assert.equal(eu.showBanner, false);
  const us = effectiveConsent({ country: 'US', stored: { analytics: false } });
  assert.equal(us.analytics, false);
});

test('browser privacy signal turns ads off in opt-out regions until the visitor chooses', () => {
  assert.equal(effectiveConsent({ country: 'US', globalPrivacySignal: true }).ads, false);
  assert.equal(effectiveConsent({ country: 'US', globalPrivacySignal: true, stored: { ads: true } }).ads, true);
});

test('policy must match what runs', () => {
  const m = policyMismatches(['analytics-tool', 'old-widget'], scripts);
  assert.deepEqual(m.runsButNotDeclared, ['ads-pixel', 'cart-session']);
  assert.deepEqual(m.declaredButNotRunning, ['old-widget']);
  assert.deepEqual(policyMismatches(['a'], [{ id: 'a', category: 'analytics' }]), { runsButNotDeclared: [], declaredButNotRunning: [] });
});
