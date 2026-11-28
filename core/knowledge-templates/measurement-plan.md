# Measurement plan

> Instance path: `knowledge/measurement-plan.md`. The one home for what is measured, where each number comes from, how events and sources are captured and which numbers are known to be unreliable. Readings go to `metrics/readings.csv` (`date,metric,value,source,note`). Missing is `not-measured` with a reason and a fix date, never 0.

**Rules.** One home per fact. Each row: Source, Date, `founder-stated` or `verified` (verified = read from the platform export or API and reproduced by a second check). Prefer exports and APIs over numbers typed from screens; screens are the weakest evidence. Measure what the business can act on.

Approved by the founder: DEC-xxxx

## Core metrics (activate those that apply to the model)
| Metric | Definition (formula) | Source system and exact report | Frequency | Owner | Baseline (value, period) | Status (measured / not-measured, fix date) |
|---|---|---|---|---|---|---|
| Orders or qualified leads | | | weekly | | | |
| Revenue or booked value | | | weekly | | | |
| Conversion rate (visit to order or lead) | | | weekly | | | |
| Average order or job value | | | weekly | | | |
| Acquisition cost per order or lead | | | weekly | | | |
| Share of orders or leads with unknown source | | | weekly | | | |
| Repeat purchase or retention rate (if repeat customers) | | | monthly | | | |
| Review requests sent and review rate (if customers) | | | monthly | | | |
| Response time to enquiries | | | weekly | | | |
| Organic visits and search impressions | | | weekly | | | |

## Event layer (capabilities; platform steps in `adapters/analytics/`)
| Event | When it fires | Where (browser / server) | Properties (no personal data) | Verified in (debug view, test order) | EV |
|---|---|---|---|---|---|
| view of offer or product | | | | | |
| add to cart or start enquiry | | | | | |
| begin checkout or submit form | | | | | |
| purchase or lead (with a unique ID to prevent duplicates) | | | | | |
| click to call, message or book | | | | | |

## Source capture
| Item | Rule | Marking | Source | Date |
|---|---|---|---|---|
| Tagged-link convention (UTM or platform equivalent) | | | | |
| Source classes (for example paid, organic search, social, email, referral, direct, marketplace, offline, unknown) | | | | |
| First-touch source stored on the customer or lead record: where | | | | |
| How offline and phone sources are asked and recorded | | | | |
| Consent and region rules for tags and cookies (decision record link) | | | | |

## Closed-loop test (P1 criterion 1)
Trace one real or test order or lead from a tagged link to the recorded sale or lead, with the source captured automatically. Evidence: EV-____ (date, steps, exports). Conversion events checked in the platform debug view: EV-____.

## Known data problems
| Problem | Effect on numbers | Fix | Fix date |
|---|---|---|---|

## Weekly read
Procedure: pull each source's export on the same weekday; append to `readings.csv`; compare with last week; list what changed and what is not explained; never state a cause without a read-back.

## Dashboards and reports (links only)
-
