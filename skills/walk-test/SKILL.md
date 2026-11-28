---
name: walk-test
description: Use monthly, before a level gate and after big record changes. A fresh AI with no memory recovers the business status from files alone, and the result is scored against reality.
module: M01
label: D-PROVEN
---
# Walk test

## When to use
- Monthly, at the end of P1, and whenever several agents have heavily edited the record.
- Not a status report: it tests the record, not the work.

## Inputs
- A fresh context: a new session with no chat history.
- The instance repo and its entry file `AGENTS.md`.
- The question prompt `prompts/walk-test-questioner.md`.
- A pass bar fixed before the run (default: at least 4 of 5 items correct).

## Steps
1. Fix the pass bar and write it down before starting. **Why:** thresholds that move to make a test pass prove nothing.
2. Start a fresh session. Tell it to read only what `AGENTS.md` points to. **Why:** the test is whether the record, not the chat, carries the knowledge.
3. Ask five items: current state of each active project, the next step, open blockers, the last evidence, and what needs the founder. Use `prompts/walk-test-questioner.md`. **Why:** these are what a returning AI needs first.
4. A second session (the checker), which can see the real record, scores each answer: pass, stale, wrong or missing. **Why:** the answerer must not mark its own work.
5. For every non-pass, find the file that misled the answerer and fix it (fold in newer logs, correct stage lines, add the missing pointer). **Why:** the test's value is the repair.
6. Save the dated result with the score and fixes, and append an evidence row. **Why:** the monthly trend is the health measure.
7. If the score is below the bar, repeat after fixes; two failures in a row go to the founder. **Why:** repeated failure means the structure, not one file, is wrong.

## Pitfalls
- Source business (a local mobile service business, 2026): the first walk test scored 0 of 4 because project status files lagged dozens of newer logs, although an earlier pilot had passed. The record decayed under heavy multi-agent logging.
- Hinting the answers in the prompt.
- Letting the answerer browse other sources.
- Scoring "close enough" as a pass.

## Checks before done or sending
- [ ] Pass bar written before the run.
- [ ] Answerer was a fresh context limited to the entry file's pointers.
- [ ] Scorer was a different session.
- [ ] Every non-pass has a fix or a recorded reason.
- [ ] Dated result and evidence row saved.

## Scope limits
- The answerer is read-only. Fixes are made by the checker after scoring.
- Does not test the quality of the business work.

## Output
A dated file `walk-test-{date}.md`: score per item, misleading files, fixes made, overall pass or fail against the bar.
