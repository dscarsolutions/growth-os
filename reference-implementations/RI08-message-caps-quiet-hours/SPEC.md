# RI08 — Message caps, quiet hours, honest hand-off

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026); no outcome measured.
**Module:** [M10 Messaging and customer response](../../modules/M10-messaging-customer-response/MODULE.md).
**Example:** `example/caps.mjs`, tests in `example/caps.test.mjs`.

## Capability
Before any outbound message, one gate answers: allowed now, or not and why and until when. It enforces opt-out, per-channel frequency caps, and quiet hours in the recipient's time zone. Message status is honest: a message is "sent" only with a provider receipt.

## When to use
Any automated or AI-drafted marketing, follow-up, reminder or nurture message. Transactional messages (order confirmation, appointment details) skip caps and quiet hours but still respect channel opt-out.

## Inputs
Kind (marketing or transactional), channel, current time, recipient time zone, message history with states, opt-outs, policy (per day, per week, quiet start and end hour).

## Outputs
`allow`, `reason` (`ok`, `opted_out`, `quiet_hours`, `daily_cap`, `weekly_cap`, `unknown_time_zone`, `transactional`), `nextAllowedAt`. Message state machine: `drafted`, `handed_off`, `sent`, `delivered`, `failed`, `cancelled`.

## Rules
1. Opt-out always wins.
2. Quiet hours are in the recipient's local time, wrap midnight, and block marketing.
3. Unknown time zone blocks marketing (fail closed).
4. Caps count only messages in state `sent` or `delivered`, per channel.
5. `sent` requires a provider receipt ID; `delivered` requires a receipt; `failed` requires a reason.
6. Hand-off to a sending service is described as "handed off, not confirmed", never "sent".
7. Defaults here (1 per day, 3 per week, quiet 21:00 to 08:00) are starting values to review per business and law; set final values by decision.

## Edge cases
- Recipient travelling: use the time zone of the number or address on record; if unsure, block.
- Daylight-saving changes: hour is computed with the time zone database, not fixed offsets.
- Provider returns no receipt: message stays `handed_off`; the obligations queue (M12) lists it.

## Acceptance tests (in words)
1. Quiet hours depend on time zone; 07:00 local is quiet, 08:00 is not.
2. Marketing in quiet hours is blocked with a next allowed time that is outside quiet hours.
3. Drafts and failures do not count toward caps; real sends do.
4. Caps are per channel.
5. Opt-out blocks everything; unknown zone blocks marketing; transactional skips caps.
6. Marking sent without a receipt throws; illegal state jumps throw; failure needs a reason; failed can be retried.

## Implement on hosted platforms without code
1. Set the email or SMS platform's frequency limit and quiet-hours (send-time) settings to the policy values.
2. Make the platform use recipient time zone if it has the option; otherwise send only in a window safe for all recipients.
3. Keep message status from the platform's delivery log, not from your own "scheduled" label.
4. Review the "failed" and "handed off" lists weekly (M12 obligations).
