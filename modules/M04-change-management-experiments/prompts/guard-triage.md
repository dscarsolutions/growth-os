# Prompt — drop-guard triage (rank guard and conversion guard)

Run daily when the guard flags a fall, and read-only. Uses `metrics/drop-guard.md`.

```
The guard flagged a fall in <METRIC> for <ASSET OR PAGE GROUP>.

1. Open metrics/drop-guard.md. Read the noise floor and the mode for this metric. If the fall is smaller than the floor, log the row as "below floor" and stop.
2. If mode is "log-only", write the row and stop. Do not act.
3. Pull the data from the export or API (not from a screen). Compare the latest value (allowing for data lag) with the 7-day average and the 8-week normal range.
4. Work the cause checklist in this order and write the finding for each item:
   a. Own changes in the last 14 days: list changes/CHG-* briefs (status live or reading), changes/UNMEASURED.md rows, theme, app or plugin updates, price, shipping or checkout changes, ad changes, tracking changes. If any plausible own change exists, say which and when.
   b. Measurement outage: is there a gap, a new property, a consent change, a tag failure, or a not-measured row?
   c. Seasonality or calendar.
   d. Platform or algorithm change: only if you can cite an announcement.
   e. Competitor or external event.
5. Decide: if (a) is plausible and the fall is above the floor for at least 3 consecutive days (or one day if a checkout or form break), recommend rollback of that change first, using its rollback note, then investigate. If the cause is outside your control, record it and watch.
6. Write the ledger row (templates/drop-guard-ledger.md): date, metric, value vs 7-day average, floor, below floor, cause, fix, result after 7 days (fill 7 days later).
7. If a rollback needs approval under the Authority matrix, send one decision card with the evidence. Do not roll back public pages without it unless the matrix allows.
8. Do not claim a cause that you did not check. Say "cause not found" when that is the case.
Output: the ledger row, the cause finding, the recommended action, and who must approve it.
```
