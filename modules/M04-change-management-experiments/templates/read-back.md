---
id: CHG-<nnnn>
reading: <value from the source named in the brief, with unit and period>
source: <export or API named in the brief; file path under evidence/artefacts/>
read_on: <YYYY-MM-DD>
result: <pass|fail|inconclusive>
label_result: <LOCAL-PROVEN|LOCAL-OBSERVED|LOCAL-REJECTED|none>
---

# Read-back — CHG-<nnnn>

Save at `changes/CHG-<nnnn>-<slug>/READBACK.md`. Take the reading only after `window_end`, only from the source named in the brief, and judge only by the pass and fail rules as written.

## 1. Numbers
| | Baseline | Window result | Change |
|---|---|---|---|
| Primary metric | <value · source · date> | <value · source · date> | <difference> |
| Guardrail metric | | | |
| Outcome count in window (orders or leads) | | | |
| Sessions or exposure | | | |

## 2. Rule check
- Pass rule (copied exactly from the brief): <text> — met? <yes/no>
- Fail rule (copied exactly from the brief): <text> — met? <yes/no>
- Enough events (about 30 or more outcomes in the window)? <yes/no>

## 3. Confounders
<Other briefs, unmeasured rows, ad or price changes, outages, holidays, measurement changes during the window. If one dominates, the result is inconclusive.>

## 4. Result and label
- Result: <pass | fail | inconclusive> because <one line>.
- Label: LOCAL-PROVEN = pass, no dominant confounder, adequate count · LOCAL-REJECTED = fail under the same conditions · LOCAL-OBSERVED = direction seen but not decisive · none = inconclusive.

## 5. What changes
- Keep, roll back or iterate: <decision>
- Rule or knowledge file updated: <path and row; original provenance label stays visible beside the local label>
- Next brief (if any): <CHG id>
- Founder outcome acceptance requested: <yes (decision card) / no>

## 6. Evidence
Brief status set to `closed`: <date>. Evidence row (state `measured`): <EV-xxxx>.
