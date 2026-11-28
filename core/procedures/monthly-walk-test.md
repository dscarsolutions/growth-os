# Procedure: monthly-walk-test

## Purpose
Measure whether a session with no memory can recover the business's status, rules and next action from the files alone. A low score means the record is stale or badly routed.

## When
Monthly, and at the end of D-phase discovery (G0 gate, bar 4 of 5) and at the end of P1 (bar 4 of 5). Also after any large restructuring of the record.

## Steps
1. **Fix the bar before the run.** Write in `reviews/walk-tests/YYYY-MM-DD.md`: the question set size (five), the pass bar (at least 4 of 5) and who checks. Do not change the bar after seeing results. *Why:* a bar set afterwards is not a test. `[D-PROVEN]`
2. **Choose five questions** from the live record, answers known to the checker from files, not from memory. Cover: (a) current goal of the most active project and the next action; (b) a recent founder decision and its row; (c) what is truly live versus not live; (d) a permission and whether it is still valid today; (e) a business fact (hours, price method, policy) and its home file. Rotate topics each month. Use `prompts/walk-test-questioner.md` in the framework.
3. **Start a fresh session** with no chat history and no private memory. Give it only the instance repository and the five questions. Do not hint where answers live. *Why:* the router must carry the weight.
4. **The tested session answers each question** and cites the file path and row it used. It may not guess; "not in the record" is a valid answer.
5. **A different checker scores** each answer 1 (right, with the correct source file) or 0. A right answer from the wrong file is 0. Record the score, the file read for each, and tokens or files read.
6. **Diagnose every 0.** Classify: stale status (a newer log had not been folded into PROJECT.md), missing fact (not in record), wrong home (fact in a log, not `knowledge/`), router gap (AGENTS.md did not point to it), ambiguity. *Why:* the first run in the source business scored 0 of 4 because 65 newer logs had not been folded into the status file. `[D-PROVEN]` (as a measurement)
7. **Fix the cause**, not the answer: update the status file, move the fact to its home, add a router row. Add a `missed` row if a rule was missing.
8. **Re-run only the failed questions** in a new fresh session once. Record both scores.
9. **Run the stale report** (`node tools/stale-report.mjs` or manual: compare each PROJECT.md `updated` against `stale_after_days`) and attach.
10. **Checkpoint.** Add an EV row (type `test-report`, state `tested`, artefact the walk-test file) and report the score to the founder.

## Checks
- [ ] Bar recorded before the run, never altered.
- [ ] Tested session and checker are different contexts.
- [ ] Every 0 has a cause and a fix recorded.
- [ ] Score trend for the last three months is in the file.

## Evidence produced
`reviews/walk-tests/YYYY-MM-DD.md` (questions, bar, answers, sources, scores, causes, fixes, re-run); stale report; EV row.
