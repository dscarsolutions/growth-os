# Manual twin: stale-status report

Same checks as [`tools/stale-report.mjs`](../stale-report.mjs), done by hand. Do it in every weekly review. Save the result as `reviews/stale-report-YYYYMMDD.md`.

Date (UTC): ________  Checked by: ________

Copy this table and fill one row per item. Status is STALE, OVERDUE, EXPIRED or fine.

| Kind | Item | Date to compare | Days old | Limit | Status |
|---|---|---|---|---|---|
| project | | `updated` in PROJECT.md | | `stale_after_days` (default 14) | |
| automation | | Last reconciled | | 7 | |
| change | | window_end | | read-back due when the window ends | |
| permission | | Expires | | must not be past; flag if within 7 days | |

1. [ ] **Projects.** For every open project in `projects/`, days since `updated` is at most `stale_after_days` (14 if the key is missing). Closed projects (outcome-accepted, closed, done, archived) are skipped. An `updated` that is not a real date is a fail.
2. [ ] **Automations.** In `knowledge/automation-registry.md`, every row with Status `on` was reconciled in the last 7 days. A blank date is stale. Rows that are off or paused are listed but not stale.
3. [ ] **Changes.** In `changes/*/BRIEF.md`, every brief with status `live` whose window_end is before today has a `READBACK.md`. If not, it is OVERDUE.
4. [ ] **Permissions.** In `memory/DECISIONS.md`, every permission with Status `current` has an Expires date that is not past. A past date is EXPIRED: set the Status to `expired`. A date within 7 days is "expires soon": ask the founder whether to renew.
5. [ ] Any STALE, OVERDUE or EXPIRED row has an owner and a date to fix it in the weekly review.

Result: nothing stale / items need attention (count: ____).
