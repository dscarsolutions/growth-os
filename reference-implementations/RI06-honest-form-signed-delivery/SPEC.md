# RI06 — Honest form with signed delivery

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026); no outcome measured.
**Module:** [M06 Website and technical](../../modules/M06-website-technical/MODULE.md), [M12 Leads and customers](../../modules/M12-leads-customers/MODULE.md).
**Example:** `example/form.mjs`, tests in `example/form.test.mjs`.

## Capability
A form tells the visitor "received" only when the server returned a receipt ID. If anything fails, the typed data stays on screen and a fallback channel is offered. The server-to-CRM hand-off is signed (HMAC), carries an idempotency key and a source label, and creates one record per key.

## When to use
Every lead, contact, quote, wholesale or support form. Checkout is excluded (the payment platform owns it).

## Inputs
Client: endpoint, form data, fallback channel text. Server: shared secret, raw body, headers `x-timestamp`, `x-signature`, `idempotency-key`; body with `source` and `inquiry`.

## Outputs
Client: `success` with `receiptId`, or `failed` with `keepData`, `retryKey`, message naming the fallback. Server: 201 with receipt ID, 200 duplicate with the same receipt ID, 400 or 401 with a reason.

## Rules
1. Success requires an HTTP success status and a well-formed receipt ID in the body. A bare 200 is not success.
2. On failure (error status, no receipt, bad body, network) keep all typed fields, show the fallback, and reuse the same idempotency key on retry.
3. Sign `timestamp.body` with HMAC-SHA256; compare in constant time; reject timestamps outside five minutes.
4. `source` and `idempotency-key` are mandatory; a second request with the same key returns the first receipt and creates nothing.
5. The secret lives in the platform's secret store, never in the page or the repository.
6. The receipt ID becomes the `lead_id` for RI04 and the record ID for RI10.
7. Preview builds post to a sandbox sink (RI03).

## Edge cases
- Double-click on submit: same key, one record.
- Slow network, user retries: same key, one record.
- Spam: add a honeypot field and rate limit at the server; do not tell bots which check failed.
- CRM down: the server stores the inquiry first, returns a receipt, forwards later; the receipt must reflect storage, not forwarding.

## Acceptance tests (in words)
1. Receipt in the response gives success; 200 without receipt does not.
2. Server error, non-JSON body and network error all give failure with the data kept and a retry key.
3. A malformed receipt value is rejected.
4. A valid signed request gets a receipt and stores source.
5. The same key twice yields one record and the same receipt.
6. Tampered body, wrong secret and stale timestamp are refused.
7. Missing source or key is refused.

## Implement on hosted platforms without code
1. Use the platform's form tool that stores submissions and shows them in an admin list; the stored submission is the receipt.
2. Set the confirmation message to say "received" only on the platform's success state; test by switching the connection off and confirming the form shows an error and keeps the text.
3. Add a visible fallback (email address or phone) under the form.
4. Connect to the CRM with the platform's automation tool; include a source field and the submission ID as the unique key so retries do not duplicate. If the tool supports signed webhooks, enable signing and store the secret in its secret field.
5. Send one test submission and one deliberately failing test; record both in the evidence log.
