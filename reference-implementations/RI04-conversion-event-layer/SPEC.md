# RI04 — Conversion event layer

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026) for contact events; no outcome measured. The `purchase` and `add_to_cart` events are new here and covered by tests only.
**Module:** [M03 Measurement and attribution](../../modules/M03-measurement-attribution/MODULE.md).
**Example:** `example/events.mjs`, tests in `example/events.test.mjs`.

## Capability
A small, fixed set of intent-named events with placement labels, deduplication IDs, and no personal data: `purchase`, `add_to_cart`, `lead`, `contact` (call, email, chat, form, map).

## When to use
Always, before paid acquisition (M14). Stores need `purchase` and `add_to_cart`; service businesses need `lead` and `contact`; hybrids need all four.

## Inputs
Event name plus parameters. `purchase`: `order_id`, `value`, `currency`, `items` (sku, quantity, price). `add_to_cart`: `value`, `currency`, `items`. `lead`: `lead_id` (the server receipt ID from RI06), `form`. `contact`: `method`, `placement`. `placement` is one of a fixed list.

## Outputs
A payload with `name`, `event_id`, and only allow-listed fields; or a reason it was not sent (`disabled`, `duplicate`).

## Rules
1. Names describe intent, not the click (`contact` with method `call`, not `button_3_click`).
2. Each event carries a placement label so the same action in different places can be compared.
3. `event_id` is deterministic: `purchase_<order_id>`, `lead_<lead_id>`, so the browser and the server can both send and the platform keeps one. Contact events dedupe per method, placement and time bucket.
4. Only allow-listed fields are sent; others are dropped.
5. A value that looks like an email or phone number rejects the event. Personal data never enters analytics or ad platforms.
6. The tracker is disabled in preview (RI03) and without consent (RI05).
7. Unknown event names, methods and placements are errors.

## Edge cases
- Page reload on the thank-you page: same `order_id` gives `duplicate`.
- Order refunded or cancelled: send a refund event through the platform's own mechanism; do not delete the purchase.
- Phone tap on a device that cannot call: still a `contact` intent; record the method as `call`.
- Consent declined: nothing is sent; count conversions from the orders table instead (RI07 unknown stays unknown).

## Acceptance tests (in words)
1. A purchase is sent once, with id `purchase_<order>`, even if triggered twice.
2. add_to_cart, lead and contact each send and each reject missing required fields.
3. Two taps in the same bucket and placement count once; after the bucket, again.
4. Different placements are separate events.
5. Emails and phone numbers in values reject the event; extra fields are stripped.
6. A disabled tracker sends nothing.

## Implement on hosted platforms without code
1. Use the platform's native purchase and add-to-cart events (most store platforms emit them); confirm each has the order ID as the transaction ID.
2. For `lead` and `contact`, create analytics events by tag-manager rules on form-success page and on tel:, mailto: and chat-open actions; name them exactly as above.
3. Put the placement in an event parameter.
4. Turn off any feature that sends customer email or phone to ad platforms unless the privacy policy and consent cover it (M05).
5. Test with the platform's debug view; save a screenshot or export to the evidence log (M02).
