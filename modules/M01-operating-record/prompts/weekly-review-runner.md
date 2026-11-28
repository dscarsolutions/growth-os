# Prompt — weekly review runner

```
Run the weekly review for the week starting <MONDAY DATE>. Work only from the repository.

1. Copy modules/M01-operating-record/templates/weekly-review.md (or the instance copy) to reviews/weekly-<MONDAY DATE>.md.
2. Status table: list every project under projects/. For each, read PROJECT.md. Tick-state only what has an EV row. Mark "stale" if updated is older than stale_after_days.
3. Idea triage: list every file in inbox/. For each, choose start now (only by swapping with a named project, which needs a decision row), schedule (date), park, or drop. Write the reason. Do not start any idea.
4. Missed log: for each row with Status current and no fix row, name the fix and write the rule or decision row (or ask the founder with one card).
5. WIP-limit exceptions: compare the number of active projects to the limit in the Authority matrix. List each exception with the founder quote path.
6. Registry reconciliation: open knowledge/automation-registry.md. For each platform listed, compare the registry rows to the platform's own list of scheduled tasks, apps and automations. List differences. Any row not reconciled in 7 days: reconcile now or mark paused.
7. Unmeasured changes: list rows added to changes/UNMEASURED.md this week. State that they are not progress.
8. Founder cards: count cards sent this week against the cap.
9. Lessons: any lesson that appeared twice becomes a rule row (with a founder quote) or a decision card.
10. Metrics: link the weekly metrics sheet (M03). If it is missing, say so; do not invent numbers.
11. Run verify. Save the output as an EV row. Fix errors.
12. Checkpoint: commit, push, write the 7-character SHA in the review file.
Report to the founder with one status table and at most the number of decision cards allowed by the cap.
```
