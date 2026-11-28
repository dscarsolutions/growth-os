import test from 'node:test';
import assert from 'node:assert/strict';
import { createTracker, dedupeId } from './events.mjs';

function setup(enabled = true) {
  const sent = [];
  let t = 1_000_000;
  const tr = createTracker({ send: (e) => sent.push(e), enabled, now: () => t });
  return { sent, tr, advance: (ms) => { t += ms; } };
}

test('purchase carries order-based dedupe id and sends once', () => {
  const { sent, tr } = setup();
  const p = { order_id: 'ORD-1001', value: 92, currency: 'USD', placement: 'thank_you', items: [{ sku: 'KT-001', quantity: 1, price: 28 }, { sku: 'KH-002', quantity: 1, price: 64 }] };
  assert.equal(tr.track('purchase', p).sent, true);
  assert.equal(tr.track('purchase', p).reason, 'duplicate'); // page reload
  assert.equal(sent.length, 1);
  assert.equal(sent[0].event_id, 'purchase_ORD-1001');
});

test('browser and server share the same id, so the platform can dedupe them', () => {
  assert.equal(dedupeId('purchase', { order_id: 'ORD-9' }), 'purchase_ORD-9');
  assert.equal(dedupeId('lead', { lead_id: 'rcpt_abc' }), 'lead_rcpt_abc');
});

test('add_to_cart, lead and contact events work and need their fields', () => {
  const { sent, tr } = setup();
  tr.track('add_to_cart', { value: 28, currency: 'USD', items: [{ sku: 'KT-001', quantity: 1, price: 28 }], placement: 'product_page' });
  tr.track('lead', { lead_id: 'rcpt_1', form: 'quote', placement: 'contact_page' });
  tr.track('contact', { method: 'call', placement: 'sticky_bar' });
  assert.deepEqual(sent.map((e) => e.name), ['add_to_cart', 'lead', 'contact']);
  assert.throws(() => tr.track('purchase', { value: 1, currency: 'USD' }), /order_id/);
  assert.throws(() => tr.track('contact', { method: 'pigeon', placement: 'header' }), /method/);
  assert.throws(() => tr.track('contact', { method: 'call', placement: 'nowhere' }), /placement/);
  assert.throws(() => tr.track('signup', {}), /unknown/);
});

test('repeated contact taps dedupe within a time bucket but count again in the next', () => {
  const { sent, tr, advance } = setup();
  tr.track('contact', { method: 'call', placement: 'header' });
  tr.track('contact', { method: 'call', placement: 'header' });
  assert.equal(sent.length, 1);
  advance(31 * 60 * 1000);
  tr.track('contact', { method: 'call', placement: 'header' });
  assert.equal(sent.length, 2);
});

test('different placements are different events', () => {
  const { sent, tr } = setup();
  tr.track('contact', { method: 'call', placement: 'header' });
  tr.track('contact', { method: 'call', placement: 'footer' });
  assert.equal(sent.length, 2);
});

test('personal data is rejected and unknown fields are stripped', () => {
  const { sent, tr } = setup();
  assert.throws(() => tr.track('lead', { lead_id: 'jo@example.com', form: 'quote', placement: 'inline' }), /personal data/);
  assert.throws(() => tr.track('lead', { lead_id: 'x', form: '555-0123-456', placement: 'inline' }), /personal data/);
  tr.track('lead', { lead_id: 'rcpt_2', form: 'quote', placement: 'inline', email: 'jo@example.com', full_name: 'Jo' });
  assert.equal('email' in sent[0], false);
  assert.equal('full_name' in sent[0], false);
});

test('disabled tracker (preview, no consent) sends nothing', () => {
  const { sent, tr } = setup(false);
  assert.equal(tr.track('contact', { method: 'call', placement: 'header' }).reason, 'disabled');
  assert.equal(sent.length, 0);
});
