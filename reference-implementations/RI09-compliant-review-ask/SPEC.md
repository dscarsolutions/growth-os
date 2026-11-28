# RI09 — Compliant review ask

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026); no outcome measured.
**Module:** [M11 Reviews and reputation](../../modules/M11-reviews-reputation/MODULE.md).
**Example:** `example/review-ask.mjs`, tests in `example/review-ask.test.mjs`.

## Capability
A one-tap review request: a short neutral message with one link to the review page. It is sent once per order or job, only after completion, with no incentive, no suggested wording and no filtering of who is asked by expected satisfaction.

## When to use
Any business with completed orders or jobs and a review profile on a platform the business has chosen (M11).

## Inputs
Item (id, type, status, completion time, open issue flag, opt-out), history of asks, current time, review link, business name, optional first name.

## Outputs
Eligibility with a reason, the message text, and the list of items to ask now.

## Rules
1. One ask per order or job ID, ever.
2. Ask only completed items, after a minimum wait (default 3 days) and before a maximum (default 30).
3. Do not ask while a complaint or issue is open; resolve it first. This is a timing rule on the item, not a filter on happy customers: after resolution the item is asked like any other.
4. No incentive of any kind (discount, gift, entry, refund, credit).
5. No suggested text, no star rating mentioned, no "if you are happy".
6. Exactly one https link in the message.
7. Selection never uses a rating, survey score or sentiment guess.
8. Respect opt-out.
9. Platform rules on review solicitation change; re-check the chosen platform's policy by `Verify by: 2027-05-31`.

## Edge cases
- Multiple items in one order: the order is the unit; ask once.
- Business name contains a trigger word: the validator blocks it; change the wording, not the validator.
- Customer replies with a complaint to the ask: route to M10, no second ask.

## Acceptance tests (in words)
1. The built message is link-only and passes validation.
2. Incentives, satisfaction filters, scripted wording and star mentions are rejected.
3. Exactly one link is required.
4. A second ask for the same order or job is refused.
5. Too soon, too late, not completed, open issue and opt-out each refuse with a reason.
6. Every eligible item is planned regardless of any rating field.

## Implement on hosted platforms without code
1. Create a "completed" trigger in the store, booking or CRM tool and a delay step of the minimum wait.
2. Add a condition: no open support ticket, not opted out, no previous ask flag on this order or job.
3. Send the neutral message with the review link only; set the ask flag when the platform confirms the send.
4. Do not use any review-gating app that routes unhappy customers elsewhere.
