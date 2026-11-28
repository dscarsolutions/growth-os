---
id: CHG-0001
asset: <the one page, listing, ad set, email flow, profile or price this change touches>
metric: <one metric name from knowledge/measurement-plan.md>
baseline: <value · source · date>
expected_effect: <estimate, labelled "estimate": direction and size, why>
window_start: YYYY-MM-DD
window_end: YYYY-MM-DD
pass_rule: <metric and threshold, fixed before the change>
fail_rule: <metric and threshold, fixed before the change>
rollback: <exact steps and who does them>
approval: DEC-0000
status: proposed
---

# CHG-0001 — Short title

> Path: `changes/CHG-0001-<slug>/BRIEF.md`. Write this before the change starts. The read-back goes in `READBACK.md` in the same folder. `status` moves proposed, live, reading, closed. A change made without a brief is not allowed to be counted: record it in `changes/UNMEASURED.md`.

## What changes
<before and after, in plain words; link the draft or the SHA>

## Why we expect it to work
<reasoning; the rule or hypothesis behind it, with its provenance label (`[D-PROVEN]`, `[EXT]`, `[HYP]` and so on)>

## Baseline
- Metric: <name> · Value: <value> · Source: <export or platform view> · Period: <dates> · Evidence: EV-0000
- If not measured: write `not-measured`, the reason and the fix date. Do not start the window.

## Window
- Start and end dates above. Minimum length: long enough for <N> events at the baseline rate (state N and the arithmetic). If the arithmetic says the window cannot reach N, write "inconclusive by design" and pick another metric or a longer window.
- Overlap check: no other `live` brief on this asset between window_start and window_end. (Two `live` briefs on one asset with overlapping windows is an error.)

## Pass and fail
- Pass: <rule>
- Fail: <rule>
- Between pass and fail: `inconclusive`; extend once or close without a label.

## Guards (must hold during the window)
- <other metric that must not drop, for example unknown-source share, complaint count, refund rate>

## Approval
- Approval row: DEC-0000 (names the exact version) or `n/a: <reason>` for internal changes with no public effect.

## Rollback
<steps, owner, how to confirm rollback happened>

## Log
- YYYY-MM-DD — status set to live — EV-0000 (published evidence)
