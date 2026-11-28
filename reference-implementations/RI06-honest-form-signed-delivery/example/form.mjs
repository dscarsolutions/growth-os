// RI06: honest form (client side) + signed delivery (server side). Zero dependencies.
import { createHmac, timingSafeEqual, randomUUID } from 'node:crypto';

const RECEIPT = /^rcpt_[A-Za-z0-9-]{8,}$/;

/**
 * Client logic. Success is claimed ONLY when the server returns a receipt id.
 * On any other outcome the typed data is returned untouched and a fallback channel is offered.
 */
export async function submitInquiry({ fetchFn, endpoint, data, fallback }) {
  const idempotencyKey = data.__key ?? randomUUID();
  const { __key, ...fields } = data;
  void __key;
  try {
    const res = await fetchFn(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'idempotency-key': idempotencyKey },
      body: JSON.stringify(fields),
    });
    let body = null;
    try { body = await res.json(); } catch { /* not json */ }
    if (res.ok && body && RECEIPT.test(body.receiptId ?? '')) {
      return { status: 'success', receiptId: body.receiptId, message: `Received. Your reference is ${body.receiptId}.` };
    }
    return failure(fields, idempotencyKey, fallback, res.ok ? 'no receipt returned' : `server status ${res.status}`);
  } catch (err) {
    return failure(fields, idempotencyKey, fallback, `network error: ${err.message}`);
  }
}

function failure(fields, key, fallback, reason) {
  return {
    status: 'failed',
    reason,
    keepData: fields, // the form must repopulate from this
    retryKey: key, // resend with the same key so a retry cannot create a duplicate
    message: `We could not confirm your message was received. Nothing was lost; you can try again or use ${fallback}.`,
  };
}

// ---- Signing (sender and receiver share a secret) ----

export function sign(secret, timestamp, rawBody) {
  return createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex');
}

export function buildWebhook({ secret, inquiry, source, now = () => Date.now(), idempotencyKey }) {
  if (!source) throw new Error('source is required');
  const body = JSON.stringify({ source, inquiry });
  const timestamp = String(Math.floor(now() / 1000));
  return {
    body,
    headers: {
      'content-type': 'application/json',
      'x-timestamp': timestamp,
      'x-signature': sign(secret, timestamp, body),
      'idempotency-key': idempotencyKey,
    },
  };
}

export function verifySignature({ secret, headers, rawBody, now = () => Date.now(), toleranceSeconds = 300 }) {
  const ts = headers['x-timestamp'];
  const sig = headers['x-signature'];
  if (!ts || !sig || !/^\d+$/.test(ts)) return { ok: false, reason: 'missing signature or timestamp' };
  if (Math.abs(now() / 1000 - Number(ts)) > toleranceSeconds) return { ok: false, reason: 'timestamp outside tolerance' };
  const expected = Buffer.from(sign(secret, ts, rawBody), 'hex');
  const given = Buffer.from(sig, 'hex');
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return { ok: false, reason: 'bad signature' };
  return { ok: true };
}

/** Receiver: verifies, requires source, dedupes by idempotency key, returns a receipt id. */
export function createReceiver({ secret, store = new Map(), now = () => Date.now() }) {
  let n = 0;
  return {
    store,
    handle({ headers, rawBody }) {
      const v = verifySignature({ secret, headers, rawBody, now });
      if (!v.ok) return { status: 401, body: { error: v.reason } };
      const key = headers['idempotency-key'];
      if (!key) return { status: 400, body: { error: 'idempotency-key required' } };
      if (store.has(key)) return { status: 200, body: { receiptId: store.get(key).receiptId, duplicate: true } };
      let parsed;
      try { parsed = JSON.parse(rawBody); } catch { return { status: 400, body: { error: 'invalid json' } }; }
      if (!parsed.source) return { status: 400, body: { error: 'source required' } };
      const receiptId = `rcpt_${String(++n).padStart(8, '0')}`;
      store.set(key, { receiptId, source: parsed.source, inquiry: parsed.inquiry });
      return { status: 201, body: { receiptId } };
    },
  };
}
