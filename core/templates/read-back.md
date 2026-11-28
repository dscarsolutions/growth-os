---
id: CHG-0001
reading: <the value read after the window, with unit>
source: <the source named in the brief: export, API, platform report>
read_on: YYYY-MM-DD
result: inconclusive
label_result: none
---

# Read-back — CHG-0001

> Path: `changes/CHG-0001-<slug>/READBACK.md`. Write after `window_end`, never before. `result` is `pass`, `fail` or `inconclusive`. `label_result` is `LOCAL-PROVEN`, `LOCAL-OBSERVED`, `LOCAL-REJECTED` or `none`.

## Brief rules (copied, not reworded)
- Metric and baseline: <from BRIEF.md>
- Pass rule: <from BRIEF.md>
- Fail rule: <from BRIEF.md>

## Reading
- Value: <reading> · Source: <same source as the baseline> · Period: <window dates> · Evidence: EV-0000 (type `read-back`; attach the export)
- Sample size: <events or sessions>
- Guards: <each guard metric, value, held or broken>

## Result
- Result: pass | fail | inconclusive, by applying the rule above with no change to it.
- Confounders seen in the window (other launches, seasonality, outages, promotions, ad spend changes): <list, or none found after checking <where>>

## Label decision
- `LOCAL-PROVEN`: the result passed on a sample that met the brief's minimum, with no known confounder.
- `LOCAL-OBSERVED`: direction as expected, but a small sample or a confounder.
- `LOCAL-REJECTED`: the fail rule was met.
- `none`: inconclusive.
- Chosen: <label> because <reason>. The original rule label (`[EXT]` or `[HYP]`) stays visible beside this result.

## Next
- Keep the change | roll back | rerun with a longer window | new brief. Decision: DEC-0000 (needed for `outcome-accepted`).
- Set BRIEF.md `status` to `closed` (or `unmeasured` if no reading was possible, with the reason).
- Add the local result as a rule or note in the relevant `knowledge/` file with this read-back as the source.
