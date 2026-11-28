# Example — Kestrel Apparel: a product-page change from brief to read-back

*Synthetic example.* Kestrel Apparel (`kestrel.example.com`) sells a linen shirt. Traffic is modest: about 900 product-page sessions a week, 22 orders a week.

## Reason
Replays and the weekly funnel show 61% of shirt page visitors who scroll to the size options leave without adding to cart. Three customer emails in a month asked about fit. The founder wants a size guide.

## Overlap refusal first
The AI proposes the size guide and, in the same message, a new hero photo. The overlap check finds that both change `/products/linen-shirt`. It refuses the combined change: one change per asset per window. The hero photo is queued as a later brief and goes to the inbox. It also finds an unmeasured row from 8 days ago: a shipping-banner text fix on the same page. That row confounds the baseline until day 14, so the window starts after it.

## The brief (`changes/CHG-0004-shirt-size-guide/BRIEF.md`)
```
---
id: CHG-0004
asset: https://kestrel.example.com/products/linen-shirt
metric: add-to-cart rate on the page (sessions with add_to_cart ÷ page sessions), analytics export
baseline: 7.1% · analytics export evidence/artefacts/20270409-pdp-funnel.csv · 2027-03-26 to 2027-04-08
expected_effect: estimate: +0.5 to +1.0 points add-to-cart rate (based on 3 fit questions and replay drop-off; not a forecast)
window_start: 2027-04-12
window_end: 2027-05-10
pass_rule: add-to-cart rate at least 7.6% over the window, with page sessions within ±15% of baseline and begin_checkout rate not lower than 38%
fail_rule: add-to-cart rate at or below 6.7%, or begin_checkout rate below 35%
rollback: restore the previous theme version (version list); founder or AI under DEC-0011
approval: DEC-0012
status: proposed
---
```
Guardrail: begin_checkout rate. Weekly outcomes are about 22 orders, so two weeks would give fewer than about 30 outcomes at page level and a likely `inconclusive`. The AI first drafts a 2-week window, then lengthens it to 4 weeks (`window_end: 2027-05-10`) before approval. Editing a brief is allowed while it is still `proposed`; after `window_start` the rules and window cannot change.

## Ship through the gates
Built (theme draft ID `drf-7713`), tested (0 skipped), reviewed (independent session, lenses; finding: "true to size" claim not approved; removed), approved (DEC-0012 quoting the founder and naming `drf-7713`), published, live check matches. Brief status set to `live` on 2027-04-12.

## Read-back (`READBACK.md`, written 2027-05-12)
```
---
id: CHG-0004
reading: add-to-cart rate 7.9%; page sessions 3,510 (4 weeks); begin_checkout rate 40%; 83 orders
source: analytics export evidence/artefacts/20270512-pdp-funnel.csv
read_on: 2027-05-12
result: pass
label_result: LOCAL-OBSERVED
---
```
Rule check: add-to-cart 7.9% is at least 7.6%; sessions are within 15% of baseline (baseline 3,600 for 4 weeks, so -2.5%); begin_checkout 40% is not below 38%. Pass. Confounders: an email campaign ran in week 3 and raised sessions on all product pages; the guardrail held. Because of the email campaign and the order count (83, above 30, but one confounder in the window), the AI sets `LOCAL-OBSERVED`, not `LOCAL-PROVEN`. It proposes a follow-up in a quieter window and asks the founder to accept the outcome. The rule "size guides on high-fit-question products" gets `[LOCAL-OBSERVED]` beside its original `[HYP]` label.

## Conversion guard during the window
The conversion guard ledger has a noise floor of 1.0 point for page add-to-cart rate. On day 9 it logs 5.9%, a fall of 1.2 points. Cause checklist: own changes (the size guide, live 9 days; the AI checks the rollback trigger "begin_checkout below 35%": 39%, no trigger), then measurement (a consent banner change that morning reduced tracked sessions: confirmed). Result: cause "measurement"; no rollback; the row is annotated as a confounder in the read-back.

## What this shows
- The overlap check refused two simultaneous changes on one page.
- The window length was set from the outcome count.
- The label was set by the rules: pass with a confounder gives `LOCAL-OBSERVED`.
- The guard ledger found a measurement artefact and nothing was rolled back.
