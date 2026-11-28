# Manual twin: ledger lint

Same checks as [`tools/ledger-lint.mjs`](../ledger-lint.mjs), done by hand. Open `memory/DECISIONS.md` and `evidence/EVIDENCE.md`.

Date: ________  Checked by: ________

## Decision ledger
1. [ ] The file has five sections: Decisions, Rules, Permissions, Authority matrix, Missed log. Each has a table with the columns ID, Date (UTC), Type, Statement, Scope, Expires, Source, Status, in that order.
2. [ ] IDs are DEC-0001, DEC-0002 and so on across all sections together. No ID twice. No number skipped. (Write down the highest, then count the rows: they must match.)
3. [ ] Type is one of decision, rule, permission, authority, missed, and matches its section (Decisions = decision, Rules = rule, Permissions = permission, Authority matrix = authority, Missed log = missed).
4. [ ] Every date is a real date written YYYY-MM-DD (a time may follow as THH:MMZ).
5. [ ] Expires is a date (YYYY-MM-DD), the word `standing`, or `-`.
6. [ ] Status is `current`, `withdrawn`, `expired`, or `superseded by DEC-nnnn` where that row exists.
7. [ ] Every permission row has a Source (the log that quotes the founder) and an Expires that is a date or `standing`, never `-`.
8. [ ] No permission row has an Expires date before today while its Status is still `current`. If one does, set it to `expired`.

## Evidence ledger
9. [ ] The table has the columns EV, Date (UTC), Item, State claimed, Evidence type, Artefact, Produced by, Verified by, Notes.
10. [ ] IDs are EV-0001, EV-0002 and so on: unique, none skipped. Dates are valid.

## Append-only
11. [ ] Compare each ledger with the last saved version (the last commit, or a saved copy). In version control: `git diff HEAD -- memory/DECISIONS.md evidence/EVIDENCE.md`.
12. [ ] Every old row is still there, in the same section.
13. [ ] No old cell changed, except a Status cell that changed from `current` to something else. In the evidence ledger no cell changed at all.
14. [ ] If you cannot compare (no version control, no saved copy): write "append check not done" here and save a copy of both files now so the next check can run: ____________________

Result: pass / fail. Problems and what was done: ____________________
