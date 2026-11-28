---
name: status-update-tables
description: Use when reporting progress to the founder. Replaces prose reports with a short table of state, evidence and next step per item.
module: M01
label: D-OBSERVED
---
# Status update tables

## When to use
- Any progress report, daily or weekly summary, or "where are we?" answer.
- Not for requests for decisions (use `skills/founder-decision-cards/SKILL.md`).

## Inputs
- `projects/*/PROJECT.md` stage lines and their EV rows.
- `evidence/EVIDENCE.md`, `changes/` briefs and read-backs, `metrics/readings.csv`.
- The date and time window the report covers.

## Steps
1. Read the project files and evidence ledger, not memory of the conversation. **Why:** chat memory drifts; the record is the only shared truth.
2. Make one row per project or change. Columns: Item, State (proposed, built, tested, reviewed, approved, published, measured, outcome-accepted), Evidence (EV id or path), Next step, Owner, Blocked on. **Why:** a fixed state vocabulary stops "done" meaning different things.
3. Report a state only if its evidence row exists. If the evidence is missing, report the lower state. **Why:** progress without proof is the most common reporting failure.
4. Put items that need the founder at the top as "Needs you", one line each, linking to a card. **Why:** the founder should see the ask before the detail.
5. Add a "Not measured" line for any metric with no reading, with the fix date. **Why:** an empty cell reads as zero, and zero is a claim.
6. Keep the report to one screen: one line of overall status and the table, no paragraphs. **Why:** long reports are skimmed and the one important line is missed.
7. Label estimates as estimates and measured values with their source. **Why:** the founder may act on the number.

## Pitfalls
- Writing "done" for something only built or scheduled. Scheduled is not published; sent to an agent is not done; saved locally is not saved.
- Mixing last week's and this week's numbers without dates.
- Dropping a blocked item because it is awkward.
- Counting an unmeasured change as progress.

## Checks before done or sending
- [ ] Every state cites an EV row or path that exists.
- [ ] "Needs you" is first and empty only if true.
- [ ] Every number has a source and date.
- [ ] Blocked items are listed.
- [ ] Fits one screen.

## Scope limits
- Reports facts from the record. Does not change states; state changes go through the evidence ledger.
- No forecasts without a label and basis.

## Output
```
Overall: {one line}
Needs you: {item - card link} (or "nothing")
| Item | State | Evidence | Next | Owner | Blocked on |
Not measured: {metric - fix date}
```
