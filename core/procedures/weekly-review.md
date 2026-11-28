# Procedure: weekly-review

## Purpose
Once a week, check that the record is honest, automations match reality, changes get read, ideas get decisions and the next week has three priorities.

## When
Every week, same day. If none exists for a week, the next session writes the missing one first. A review that is not a dated file in `reviews/weekly/` did not happen. `[D-OBSERVED]`: the source business had no dated weekly-review output and its plans went stale.

## Steps
1. **Open `templates/weekly-review.md`** and save as `reviews/weekly/YYYY-MM-DD.md` (Monday of the week reviewed).
2. **Record health.** Run verify; save output; list stale status files (compare `updated` with `stale_after_days`); update them. Set expired permission rows to `expired`. List Missed-log rows and check each has a fix in a rule, knowledge file or router. *Why:* record rot is the main failure under heavy use. `[D-PROVEN]`
3. **Read the numbers** from `metrics/readings.csv` and the sources named in `knowledge/measurement-plan.md`. Add this week's rows (append-only). Report the unknown-source share. Missing values are `not-measured` with a reason and a fix date, never 0. *Why:* unknown is not zero.
4. **Changes.** List live briefs; refuse any overlap on one asset; list read-backs due; write overdue ones; count new `UNMEASURED.md` rows. *Why:* overlapping changes make a read-back meaningless. `[D-IMPLEMENTED]`
5. **Reconcile the automation registry** against each platform's own list of scheduled tasks, apps with send scopes, auto-replies and auto-listings. Compare sent and posted history with the records. Update `Last reconciled` on every row you checked; unreconciled `on` rows older than 7 days are errors. Any difference is an incident (`procedures/incident.md`). *Why:* automations everyone believed retired kept sending in the source business. `[D-OBSERVED]`
6. **Public surfaces.** List what was published; each needs a review record, an approval and a live check. Run the claims scan against `knowledge/claims.md`.
7. **Triage the inbox** (`procedures/capture-idea.md`): every idea gets `do`, `later` or `drop`. *Why:* untriaged ideas pile up. `[D-OBSERVED]`
8. **Promote lessons:** each lesson becomes a rule row, a knowledge fact or a checklist change, with the file named. Add `[LOCAL-…]` results from completed read-backs next to the original label.
9. **Work in progress.** Count active projects against the limit; list every exception and its approving decision row. *Why:* exceptions are allowed but must be visible. `[D-REJECTED]` for enforcing the limit by rule alone.
10. **Spend and tools.** Report tool and AI spend against outcomes; list tools past their value-test decision date.
11. **Founder cards.** Count sent against the weekly cap; list waiting.
12. **Top three for next week.** A new item displaces one; it does not add.
13. **Gate check.** Update `plan/LEVEL.md` `gate_checked` and the criteria table.
14. **Send the founder a status table** (not prose) and at most the cards that need a decision. Then run `procedures/checkpoint.md`.

## Checks
- [ ] File exists with all 11 sections filled (or "none").
- [ ] Two consecutive weekly reviews exist before claiming P1.
- [ ] Registry reconciliation date is within 7 days for every `on` row.

## Evidence produced
`reviews/weekly/YYYY-MM-DD.md`; verify output; reconciliation record (platform lists as exports) in `evidence/artefacts/`; updated registry, ledger, readings, LEVEL.md.
