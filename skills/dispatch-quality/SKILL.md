---
name: dispatch-quality
description: Use when handing work to another agent or person and when receiving their result. Checks the brief before sending, the result when it returns, and never relays an unchecked claim.
module: M02
label: D-IMPLEMENTED
---
# Dispatch quality (handoff checks)

## When to use
- Delegating to another AI, a sub-agent, a freelancer or a scheduled job, and when their result comes back.

## Inputs
- The labelled brief from `skills/task-intake/SKILL.md`.
- The worker's result: pushed checkpoint, files, evidence rows.

## Steps
1. Check the brief before sending: required labelled fields present, a "Why", a "Done looks like", acceptance criteria checkable, and any risky action covered by a recorded authorization. **Why:** a brief missing these produces work that cannot be accepted.
2. State what the worker must not touch and the fix-round cap (2). **Why:** boundaries given afterward arrive too late.
3. Require the worker to return a result on the shared record (pushed, with SHA), not only in chat. **Why:** results held in one chat vanish with the session.
4. On return, run the result check: the result exists on the remote, timestamps are honest, cited commits and files exist, and each acceptance criterion has its evidence. **Why:** workers pass along claims they have not verified.
5. Re-check independently: open the artefact, run the test or live check yourself. **Why:** the sender is accountable for what they relay.
6. Do not forward the worker's claim to the founder until step 5 passes. **Why:** agents relaying each other's claims unchecked is how false "done" spreads.
7. If the result fails, return it with the failing criterion quoted, once or twice, then escalate. **Why:** bounded loops end.
8. Record the handoff (brief, result, check) in the project log. **Why:** work was lost between agents when nothing was recorded.

## Pitfalls
- Source business (a local mobile service business, 2026): in one day, 10 handoffs all ended PASS only after a bug in the checking tool, which had reported a false "1 of 1 verified", was found and fixed. The check itself must be tested. It also does not judge the quality of the work, only that the evidence exists.
- Sending a brief that asks for a risky action with no authorization.
- Accepting "done" with no artefact.
- Quality of the work is a separate review (`skills/independent-review/SKILL.md`).

## Checks before done or sending
- [ ] Brief fields complete; authorization cited if risky.
- [ ] Result is on the remote with a SHA.
- [ ] Every criterion has evidence the sender opened.
- [ ] Handoff logged.

## Scope limits
- Verifies handoff completeness, not work quality.

## Output
`HANDOFF RESULT: PASS | FAIL` with a list of criteria and their evidence, or the failing criterion.
