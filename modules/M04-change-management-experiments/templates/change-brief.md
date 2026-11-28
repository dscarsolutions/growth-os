---
id: CHG-<nnnn>
asset: <exact page URL, listing ID, ad set, flow or profile>
metric: <one primary metric and its source (export or API name)>
baseline: <value · source · date>
expected_effect: <estimate: number or range, for example "estimate: +0.4 to +0.8 points add-to-cart rate">
window_start: <YYYY-MM-DD>
window_end: <YYYY-MM-DD>
pass_rule: <measurable condition written before the window>
fail_rule: <measurable condition written before the window>
rollback: <what to do and who does it; link to rollback note>
approval: <DEC-xxxx or "n/a: reason">
status: proposed
---

# CHG-<nnnn> — <short title>

Save at `changes/CHG-<nnnn>-<slug>/BRIEF.md`. Status values: proposed, live, reading, closed, unmeasured. Do not edit `pass_rule`, `fail_rule` or the window after `window_start`; close the brief and open a new one instead.

## 1. Reason (data, not opinion)
<What the data shows, with file or export path and date. One to five lines. If there is no data, do not make this change.>

## 2. Change (one change only)
<Exactly what changes on the asset. Before and after text or image paths. One change per asset per window.>

## 3. Guardrail metric
<Metric that must not get worse, with its limit. For example: conversion rate must not fall by more than 0.3 points; sessions within ±15% of baseline.>

## 4. Baseline detail
<Period used (at least 14 days where available), the export file path, the weekly count of the outcome, and the noise floor if known.>

## 5. Confounders to watch
<Other briefs or unmeasured rows on this asset or its feeder pages in the last 14 days; planned launches, sales, holidays, ad changes, price changes, tracking changes.>

## 6. Pass, fail and in-between
- Pass: <repeat pass_rule in words>
- Fail: <repeat fail_rule in words>
- Between or too few events (under about 30 outcomes in the window): inconclusive.

## 7. Overlap check
Briefs live or proposed on this asset or feeder assets: <none | CHG ids with windows>. Checked on: <date>. Result: <no overlap | waiting | merged>.

## 8. Gates (M02)
built <EV> · tested <EV> · reviewed <EV> · approved <DEC> · published <EV live check>

## 9. Result
See `READBACK.md` after `window_end` (within 7 days).
