# Example — Kestrel Apparel closes its measurement loop

*Synthetic example.* Kestrel Apparel is a from-zero online clothing brand. One founder. Hosted store at `kestrel.example.com`. Main constraint: founder attention. The founder wants to start posting content and test paid social in six weeks.

## Step 1 — the plan (week 1)
The AI builds `knowledge/measurement-plan.md`. Routes: checkout, marketplace orders (a social shop), email sign-up. Goal metrics: orders, revenue net of refunds, conversion rate, repeat rate, Unknown share. Sources of truth: the store's order export and the analytics property. Two metrics are `not-measured` on day one because the analytics property does not exist: the founder must create it (one sign-in); fix date 5 days out. The AI never receives the password.

## Step 2 — events and the first-touch field (week 1 to 2)
Event dictionary: `view_item`, `add_to_cart`, `begin_checkout`, `purchase`. The purchase event fires from the order-complete confirmation with the store's order number as `transaction_id`. The AI adds a customer-record field pair `first_touch_source` and `first_touch_medium`, filled from the landing-session UTM values and written once at account creation. Order record gets `channel` (web order, social shop) and the three source columns. The founder approves a ledger rule row for the source table and the UTM table.

## Step 3 — the path test (week 2)
Route: checkout. Tagged link `?utm_source=path-test&utm_medium=path-test&utm_campaign=20270316`. Test order, smallest priced item.

| # | Hop | Observed | Pass |
|---|---|---|---|
| 1 | Link opens product page | OK | yes |
| 2 | `add_to_cart` and `begin_checkout` in debug view | OK, one each | yes |
| 3 | Order placed | confirmation shown | yes |
| 4 | Order record created | 1 record | yes |
| 5 | Source captured automatically | `verified_source` empty, first-touch fields empty | **no** |
| 6 | `purchase` event in debug view | 2 events with the same transaction ID | **no** |

Findings: the checkout page lost the UTM parameters at the payment redirect (source not stored), and the purchase event fired both from the browser and from the store's built-in integration (duplicate). Fixes: store UTM values in the cart attributes before checkout; disable one of the two purchase senders. Re-test: all hops pass, one purchase event. The AI saves the debug-view export and records EV-0031. P1 criterion "closed loop traced" is now met for checkout.

## Step 4 — the survey and first reads (weeks 3 to 6)
The post-purchase question is added to the confirmation page and the first email. After 4 weeks of reads:

| Week | Orders | Verified source | Customer-said | Unknown | Unknown share |
|---|---|---|---|---|---|
| 1 | 23 | 14 | 6 | 6 | 26% |
| 2 | 27 | 19 | 5 | 5 | 19% |
| 3 | 31 | 20 | 9 | 5 | 16% |
| 4 | 26 | 17 | 7 | 4 | 15% |

(A record can have both a Verified and a Customer-said source; the classes are shown side by side and not added.) Customer-said answers include 4 "an AI tool" answers over the 4 weeks; the Verified data had 1 order from an AI referrer. Both appear under the source "AI answer tool" in their own class columns. Weekly top reason for Unknown: orders from the social shop have no UTM; the fix is to read the social shop's own order export as a Verified channel.

The founder asks "is Instagram working?" The AI answers from the table: Instagram is the largest Verified organic social source (counts shown), the repeat rate is not yet readable (fewer than 30 days of orders), and no cause is claimed because no change brief window has closed.

## What this shows
- The path test found two defects the dashboard would have hidden.
- Unknown was reported every week, shown as its own row.
- The AI answer tool source exists in the source table before the first AI-referred order.
- The ad test waited for the path test (M14 gate).
