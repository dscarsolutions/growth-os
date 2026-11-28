import test from 'node:test';
import assert from 'node:assert/strict';
import { submitInquiry, buildWebhook, verifySignature, createReceiver } from './form.mjs';

const data = { message: 'Do you restock the Everyday Tee?', contact: 'jo@example.com' };
const fallback = 'the email address on the contact page';
const resp = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => { if (body === undefined) throw new Error('no body'); return body; } });

test('success only with a server receipt id', async () => {
  const r = await submitInquiry({ fetchFn: async () => resp(201, { receiptId: 'rcpt_00000001' }), endpoint: '/api/inquiry', data, fallback });
  assert.equal(r.status, 'success');
  assert.equal(r.receiptId, 'rcpt_00000001');
});

test('HTTP 200 without a receipt is NOT success; data is kept', async () => {
  const r = await submitInquiry({ fetchFn: async () => resp(200, { ok: true }), endpoint: '/x', data, fallback });
  assert.equal(r.status, 'failed');
  assert.deepEqual(r.keepData, data);
  assert.match(r.message, /email address on the contact page/);
});

test('server error, non-JSON body, and network error all fail and keep data', async () => {
  for (const fetchFn of [async () => resp(500, { error: 'x' }), async () => resp(200), async () => { throw new Error('offline'); }]) {
    const r = await submitInquiry({ fetchFn, endpoint: '/x', data, fallback });
    assert.equal(r.status, 'failed');
    assert.deepEqual(r.keepData, data);
    assert.ok(r.retryKey);
  }
});

test('forged receipt shape is rejected', async () => {
  const r = await submitInquiry({ fetchFn: async () => resp(200, { receiptId: 'ok' }), endpoint: '/x', data, fallback });
  assert.equal(r.status, 'failed');
});

const hmacKey = 'unit-fixture-value-1';
const now = () => 1_800_000_000_000;

test('valid signed webhook is accepted and gets a receipt', () => {
  const rx = createReceiver({ secret: hmacKey, now });
  const w = buildWebhook({ secret: hmacKey, inquiry: { message: 'hi' }, source: 'site_form', now, idempotencyKey: 'k-1' });
  const out = rx.handle({ headers: w.headers, rawBody: w.body });
  assert.equal(out.status, 201);
  assert.match(out.body.receiptId, /^rcpt_/);
  assert.equal(rx.store.get('k-1').source, 'site_form');
});

test('same idempotency key does not create a second record', () => {
  const rx = createReceiver({ secret: hmacKey, now });
  const w = buildWebhook({ secret: hmacKey, inquiry: { message: 'hi' }, source: 'site_form', now, idempotencyKey: 'k-2' });
  const a = rx.handle({ headers: w.headers, rawBody: w.body });
  const b = rx.handle({ headers: w.headers, rawBody: w.body });
  assert.equal(b.status, 200);
  assert.equal(b.body.duplicate, true);
  assert.equal(b.body.receiptId, a.body.receiptId);
  assert.equal(rx.store.size, 1);
});

test('tampered body, wrong key, stale timestamp are rejected', () => {
  const w = buildWebhook({ secret: hmacKey, inquiry: { message: 'hi' }, source: 's', now, idempotencyKey: 'k-3' });
  assert.equal(verifySignature({ secret: hmacKey, headers: w.headers, rawBody: w.body + ' ', now }).ok, false);
  assert.equal(verifySignature({ secret: 'other', headers: w.headers, rawBody: w.body, now }).ok, false);
  assert.equal(verifySignature({ secret: hmacKey, headers: w.headers, rawBody: w.body, now: () => now() + 10 * 60 * 1000 }).reason, 'timestamp outside tolerance');
  assert.equal(verifySignature({ secret: hmacKey, headers: {}, rawBody: w.body, now }).ok, false);
});

test('source and idempotency key are mandatory', () => {
  assert.throws(() => buildWebhook({ secret: hmacKey, inquiry: {}, now, idempotencyKey: 'k' }), /source/);
  const rx = createReceiver({ secret: hmacKey, now });
  const w = buildWebhook({ secret: hmacKey, inquiry: {}, source: 's', now });
  assert.equal(rx.handle({ headers: { ...w.headers, 'idempotency-key': undefined }, rawBody: w.body }).status, 400);
});
