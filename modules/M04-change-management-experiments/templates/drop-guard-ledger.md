# Drop-guard ledger (rank guard and conversion guard)

Save as `metrics/drop-guard.md`. Append-only. Write the noise floor for each guarded metric first; a fall smaller than the floor is not logged as a drop.

## Guarded metrics and noise floors
| Metric | Source (export or API) | Normal weekly variation (last 8 weeks) | Noise floor (minimum drop to log) | Mode (log-only or act) | Floor set on |
|---|---|---|---|---|---|
| Organic clicks, <page group> | Search export | | | | |
| Average position, <key query> | Search export | | | | |
| Conversion rate, <store or flow> | Analytics export | | | | |
| Revenue per session | Analytics export | | | | |
| Leads per week (lead models) | Lead list export | | | | |

Mode rule: at very low traffic the guard runs in log-only mode (no action, only a row).

## Cause checklist (work in this order)
1. Own changes in the last 14 days: change briefs, unmeasured rows, theme or app updates, price or shipping changes, ad changes, tracking changes.
2. Measurement outage: tag, property, consent change, export gap (check `not-measured` rows).
3. Seasonality or calendar: holiday, payday, school term, weather, event.
4. Platform or algorithm change: announced updates, marketplace changes.
5. Competitor or external event.

## Fix template
Cause · Action · Owner · Due · Rollback (if own change; roll back first, investigate second) · Evidence · Result after 7 days.

## Ledger
| Date (UTC) | Metric | Value vs 7-day average | Noise floor | Below floor? | Cause (checklist item) | Fix (action, owner, due) | Result after 7 days |
|---|---|---|---|---|---|---|---|
