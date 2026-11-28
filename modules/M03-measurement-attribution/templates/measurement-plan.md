# Measurement plan — <BUSINESS NAME>

Copy to `knowledge/measurement-plan.md`. Approved by: <DEC-xxxx> · Last reviewed (UTC): <date> · Model: <e-commerce | lead-based | SaaS | creator | hybrid>

## 1. Goal metrics
| Metric | Definition (exact formula) | Source of truth (report or export name) | Owner | Cadence | First reading date | Confidence (export / API / typed) |
|---|---|---|---|---|---|---|
| Orders | <count of paid orders, net of cancellations> | <order export> | <role> | weekly | <date> | <export> |
| Revenue | <sum of order totals net of refunds, currency> | <order export> | | weekly | | |
| Conversion rate | <orders ÷ sessions> | <analytics report> | | weekly | | |
| Leads (lead models) | <form + call + message leads, deduplicated> | <lead list export> | | weekly | | |
| Lead-to-customer rate | <customers ÷ leads, by source> | <customer list export> | | monthly | | |
| Repeat rate | <repeat orders ÷ all orders> | <order export> | | monthly | | |
| Unknown-source share | <records with no source in any class ÷ all records> | <order or lead export> | | weekly | | |
| Response time (lead models) | <median minutes to first reply> | <inbox log> | | weekly | | |

## 2. Routes to a sale or lead
| Route | Event name(s) | Record created in | Source captured how | Last path test (date, record) |
|---|---|---|---|---|
| Checkout | purchase | <store orders> | <platform order attribution + UTM> | |
| Contact form | form_submit | <lead list> | <hidden fields> | |
| Call | call_tap | <call log> | <tracking number or question> | |
| Text or message | text_tap, message_tap | <inbox> | <link used> | |
| Marketplace order | (platform) | <order export> | <channel> | |

## 3. Systems and accounts
| System | Purpose | Owner login (role, not password) | Backup admin | Export available (yes/no) |
|---|---|---|---|---|

## 4. Consent approach
<Regions served; consent method (M05); effect on Verified data; consent-granted share is reported weekly.>

## 5. Source classes
Verified / Entered / Customer-said, never merged. Unknown is a row. Source table: `knowledge/source-table.md`. UTM table: `knowledge/utm-naming-table.md`.

## 6. Not measured (with fix date)
| Metric | Why not measured | Fix | Fix date |
|---|---|---|---|

## 7. Reading routine
Weekly read: <day, role> using `weekly-metrics-sheet`. Monthly: repeat rate, channel roll-up, search exports. Recurring monitors run on <API or scheduled cloud job>, not a personal browser.
