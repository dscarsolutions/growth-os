# Baseline: first readings (phase D3)

Every core metric for the business's model gets a first reading in `metrics/readings.csv`, with value, date and source, or a `not-measured` row with a reason and a fix date. Gaps become P1 backlog rows.

## 1. Rules

1. **Row format:** `date,metric,value,source,note`. Date is UTC `YYYY-MM-DD`. The file is append-only: never edit a row; a correction is a new row whose note says what it supersedes.
2. **Unknown is never zero.** `[D-OBSERVED]` Write `0` only when the source shows 0 for a window in which its tracking was verified working, and say so in the note. Otherwise write `not-measured`.
   - **Evidence:** Source business (a local mobile service business, 2026): 79% of 192 leads had no recorded source; a weekly monitor lost three weeks of traffic data when a browser session signed out, and missing weeks must be written as missing, not as zero.
3. **`not-measured` row:** value `not-measured`; note = `reason; fix by YYYY-MM-DD; owner`. Default fix date: within 30 days. From zero: launch day plus 7 days.
4. **Source column:** the name of the export file under `evidence/artefacts/d3/` or the platform report (name, date range). Exports beat transcriptions. `[D-OBSERVED]` If a number was read from a screen, write `screen-read` in the source and name the screenshot; it is the weakest evidence.
5. **Platform-reported conversions from different platforms are never added together.** One metric, one source.
6. **Window:** 30 days ending the day before the reading unless the metric says otherwise. Say the window in the note.
7. **Attribution classes** are never merged: `verified` (tracked automatically), `entered` (staff entered), `customer-said` (customer's words). Use metric names with a suffix (`leads_30d_verified`).
8. **Cadence:** after D3, take every metric weekly. The P1 gate needs 14 or more days of readings for each activated core metric, or `not-measured` rows with fix dates.

## 2. Core metrics: all models

| Metric name | What it is | Source | How to read it | If missing |
|---|---|---|---|---|
| `sessions_30d` | Visits to the site or store in 30 days | Analytics report; or cookieless counter; or store's own report | Export "sessions by day" for the window. Use one tool only. | `not-measured`, "no analytics installed" |
| `unknown_source_share_30d` | Share of orders or leads with no recorded source | Orders or leads export with a source column | Count rows with source empty or "unknown" divided by all rows. Report as a percent with the counts in the note | If there is no source column: `not-measured`, "source not captured" (this is a P1 task) |
| `revenue_30d` | Revenue recognised in 30 days (from the payment or order system) | Payment or accounting export | Sum of paid order totals less refunds; note currency; do not compute in free text, show the sum | `not-measured` if no export |
| `marketing_spend_30d` | Money spent on ads, tools and agencies for marketing | Ad account exports, invoices | Sum from exports; note tools | `not-measured` if not known |
| `review_count` and `review_rating` | Public reviews on each platform | Public profile page | Read the page; one row per platform (metric `review_count_<platform>`) | `0` allowed only if the profile exists and shows 0; else `not-measured`, "no profile" |
| `review_ask_rate_30d` | Review requests sent divided by orders or jobs | Messaging tool send log; orders export | Sent count / orders count for the window | `not-measured`, "no review request running" (P1 task) |
| `response_time_median_hours` | Median hours from a customer's first message or request to the first human reply | Inbox timestamps for a sample of 20 recent messages per channel | Take the last 20 inbound messages; compute median in hours; show the list in the artefact | `not-measured`, "no timestamps available" |
| `followers_<platform>` | Followers on each social account | Account page | Read once a week | Not applicable if no account |
| `content_posts_30d` | Posts published on all accounts in 30 days | Platform post history | Count from history | `not-measured` if unavailable |
| `email_list_size` and `email_list_consented` | Subscribers; with recorded consent | Email tool report | Read counts; consent rows from the subscription source report | `not-measured`, "consent not recorded" |
| `path_tests_passed` | Contact or order paths tested end to end in the last 30 days (form, checkout, DM, email, phone) | Test records in `evidence/artefacts/` | Count paths with a dated test record out of paths in CHN-12 | `0 of N` is valid here: the test either exists or it does not |

## 3. Core metrics by model

Add these to section 2. Names are fixed so later weeks compare.

### E-commerce (including apparel)

| Metric | What it is | Source | How to read it |
|---|---|---|---|
| `orders_30d` | Paid orders | Store orders export | Count paid orders in the window, excluding test orders |
| `aov_30d` | Average order value | Store export | Revenue divided by orders (show the sum) |
| `conversion_rate_30d` | Orders divided by sessions | Store analytics or analytics tool | Use the platform's session count and the order count; both from the same window |
| `add_to_cart_rate_30d`, `checkout_start_rate_30d` | Share of sessions that add to cart and begin checkout | Analytics funnel (needs purchase events) | Read the funnel report; `not-measured` if events are not set up |
| `cart_abandon_rate_30d` | Carts started that did not complete | Store report | Carts created minus orders, divided by carts created |
| `revenue_by_channel_30d_<channel>` | Revenue by source channel | Orders with source captured | Group orders by recorded source; keep `unknown` as its own row |
| `repeat_purchase_rate_180d` | Customers with 2 or more orders divided by customers with any order in 180 days | Orders export with customer IDs | Count by customer ID; from zero `not-measured`, "pre-launch" |
| `return_rate_90d` | Returned items divided by items shipped | Returns log or store report | Items, not orders; show the counts |
| `return_reason_fit_share_90d` (apparel) | Share of returns for size or fit | Returns log with reasons | Count returns with a size or fit reason divided by all returns |
| `stockout_skus_now` and `stockout_share_best_sellers` | SKUs (styles, sizes) with zero stock now; share of best sellers out of at least one size | Inventory export | Count today; one reading per week |
| `days_of_cover_best_sellers` | Units in stock divided by average daily units sold | Inventory and orders exports | Compute for the top five styles; show the arithmetic |
| `sell_through_last_drop` (drops) | Units sold divided by units released for the last drop, over 30 days | Inventory and orders exports | Show the counts; `not-measured` if no drop yet |
| `marketplace_orders_30d_<marketplace>` | Orders per marketplace | Marketplace dashboard export | Export; if payout not set up, note it |
| `landed_cost_per_unit_<style>` | Unit cost plus freight, duty, packaging | Supplier invoices | Founder-stated or invoice; never estimated by the AI |

### Local service and service-area

| Metric | What it is | Source | How to read it |
|---|---|---|---|
| `leads_30d_<class>` | Enquiries by attribution class | Phone log, form inbox, message inboxes, booking tool | Count each; keep a line per class; unknown source is its own row |
| `calls_30d_answered`, `calls_30d_missed` | Calls received, answered and missed | Phone provider log | Export call log; `not-measured` if the phone has no log |
| `missed_call_rate_30d` | Missed divided by all calls | Phone log | Show the counts |
| `bookings_30d` | Jobs booked | Scheduling tool or job list | Count |
| `lead_to_booking_rate_30d` | Bookings from leads divided by leads | Lead list with outcomes | Needs outcomes recorded; else `not-measured` |
| `quote_acceptance_rate_30d` | Quotes accepted divided by quotes sent | Quote records | Count |
| `jobs_completed_30d`, `avg_job_value_30d` | Completed jobs and their average value | Invoices | Export; show the sum |
| `capacity_utilisation_30d` | Booked hours divided by available hours | Calendar | Show the hours; `not-measured` if no calendar |
| `days_to_next_free_slot` | Days until the first open slot | Booking calendar | Read on reading day |
| `jobs_turned_away_30d` | Requests declined for lack of capacity | Founder tally; no tool needed | Founder-stated count; `not-measured` if untracked |
| `repeat_or_referral_share_90d` | Jobs from past customers or referrals divided by all jobs | Invoices with customer IDs and the source field | Count |
| `profile_calls_30d`, `profile_direction_requests_30d`, `profile_views_30d` | Map profile actions | Map profile insights | Read the dashboard export; the platform's numbers are platform-reported |
| `review_rate_per_job_30d` | New reviews divided by jobs completed | Public reviews and invoices | Show counts |

### B2B, professional service

| Metric | Source | How to read it |
|---|---|---|
| `inquiries_30d_<class>` | Form inbox, email, phone | Count by class |
| `meetings_booked_30d` | Calendar | Count |
| `proposals_sent_30d`, `win_rate_90d` | Quote or proposal records | Won divided by decided |
| `sales_cycle_days_median` | Records from first contact to signed | Median of the last 10 deals, or `not-measured` |
| `pipeline_value_now` | CRM or list | Sum of open proposals; founder-stated if no CRM |
| `outreach_reply_rate_30d` | Outreach tool or inbox | Replies divided by sent (both counted from the same list) |
| `referral_share_90d` | Inquiry source field | Count |
| `utilisation_30d` (professional) | Billable hours divided by available hours | Time records |

### SaaS and app

| Metric | Source | How to read it |
|---|---|---|
| `visitors_30d` | Website analytics | Unique visitors |
| `signups_30d` | Product database or analytics | Count of new accounts, excluding test accounts |
| `activation_rate_30d` | Product events | Signups reaching the defined first-value event divided by signups; define the event in `knowledge/measurement-plan.md` first |
| `trial_to_paid_rate_90d` | Billing records | Paid divided by trials started |
| `mrr_now` and `churn_rate_30d` | Billing records | Recurring revenue now; cancelled divided by active at start |
| `support_first_reply_hours_median` | Support inbox | Median of the last 20 tickets |

### Creator

| Metric | Source | How to read it |
|---|---|---|
| `audience_<platform>` | Platform analytics | Followers or subscribers once a week |
| `views_per_post_median_30d_<platform>` | Platform analytics | Median over posts in the window |
| `email_list_size` | Email tool | Count |
| `offer_conversion_rate_30d` | Sales page analytics and orders | Orders divided by visitors |
| `sponsorship_revenue_90d` | Invoices | Sum |

Hybrid businesses take the union of the primary and secondary model lists.

## 4. Pre-launch (from zero) readings

All metrics that depend on customers or traffic get `not-measured` with the note `reason: pre-launch; fix by <launch day + 7>; owner: <role>`. Record these facts as readings with a real value, because they exist today:

- `skus_planned`, `units_ordered_first_run` (founder-stated, with the supplier order as source)
- `landed_cost_per_unit_<style>` (supplier invoice as source)
- `email_list_size` (waitlist count, from the tool) and `followers_<platform>`
- `path_tests_passed` (probably `0 of N`, a valid reading)

Then add backlog rows: "install analytics with purchase events before launch", "capture source on every order", "test checkout end to end".

## 5. Worked example (*Synthetic example.* Harbor Lane Plumbing, service-area)

```
date,metric,value,source,note
2026-11-28,leads_30d_verified,64,evidence/artefacts/d3/form-inbox-export.csv + booking-widget-export.csv,"web forms and online bookings with source captured; window 2026-10-29..2026-11-27"
2026-11-28,leads_30d_entered,41,evidence/artefacts/d3/dispatch-notes.csv,"office entered; source as told by caller"
2026-11-28,unknown_source_share_30d,53%,evidence/artefacts/d3/leads-all.csv,"56 of 105 leads without source"
2026-11-28,calls_30d_missed,not-measured,phone system has no call log,"reason: the phone line has no log; fix by 2026-12-12; owner: office manager"
2026-11-28,days_to_next_free_slot,9,booking calendar read on 2026-11-28,"screen-read; screenshot evidence/artefacts/d3/calendar.png"
2026-11-28,review_count_maps_profile,212,public profile page read 2026-11-28,"rating shown 4.8"
2026-11-28,review_ask_rate_30d,not-measured,no review request is recorded,"reason: asks are not logged; fix by 2026-12-12; owner: founder"
```

The same row set for Kestrel Apparel (from zero) would show `sessions_30d,not-measured,"reason: pre-launch; fix by 2027-01-15; owner: founder"` for most metrics and real values for `units_ordered_first_run`, `email_list_size` and `landed_cost_per_unit_<style>`.

## 6. Output checks (D3 exit)
- [ ] Every metric in the model's table (sections 2 and 3) has at least one row.
- [ ] Every row is a value or `not-measured`, and every `not-measured` note has reason, fix date and owner.
- [ ] No `0` without a note that tracking was verified.
- [ ] Every value row names a source that exists.
- [ ] Each `not-measured` metric has a P1 backlog row.
- [ ] The next weekly reading date is set.
