# Intake form specification (M12-R03, M12-R07)

Use for: service requests, custom orders, wholesale or stockist applications, creator applications, returns and exchanges. One form per purpose; keep each short.

## Delivery
- Per-lead link with an expiry (starting value: 7 days) and a submission limit (starting value: 5).
- The token travels in a header, never in logs or the URL where avoidable.
- Bot protection that fails closed in production.
- Success is shown only when the server returns a record id; on failure the visitor's data stays on screen and a fallback channel (email or phone) is offered.
- Signed server-to-server delivery with an idempotent id and the source (RI06).

## Fields
| Field | Required | Notes |
|---|---|---|
| Name | yes | |
| Email or phone (at least one) | yes | Dedupe key |
| What do you need? (free text) | yes | Quote exact words into the record |
| Item, size, quantity, deadline, location | by purpose | |
| How did you hear about us? | **yes** | Stored as customer-said source, separate from verified source (RI07) |
| Photos or files (up to 6) | optional | Convert image formats in the browser; strip metadata on the server |
| Consent to be contacted by [channel] | yes (separate, unticked) | Store text, source, timestamp |
| Consent to marketing | no (separate, unticked) | Store text, source, timestamp |

## On submit
1. Create or update the open lead (dedupe on email or phone).
2. Write only the fields the owner ticks to the customer-facing record; never overwrite existing values.
3. Move the lead to "form in" (ready to book or quote).
4. Record the source, campaign tags and landing page that arrived with it.
5. Acknowledge by email (transactional wording: "We have your request and will reply within [window]").

## Tests
- Submit with the source question empty: rejected.
- Submit twice: one open lead.
- Submit with a photo: stored, metadata removed.
- Submit after link expiry or the limit: rejected with a clear message.
- Server unreachable: visitor sees the fallback and keeps their text.
