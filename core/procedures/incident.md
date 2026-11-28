# Procedure: incident

## Purpose
Handle an error with outside effect (wrong public content, unauthorized send, leaked data, unexpected spend, harmed customer) fast, with evidence preserved, root cause found and a control added.

## When
Anything in `templates/incident.md` summary applies, or the weekly review finds a registry or history mismatch.

## Steps
1. **Classify severity.** S1: customer or money harm, legal risk, leaked secret or personal data. S2: public error or an unexpected outbound message. S3: internal error with no outside effect. S1 and S2: tell the founder now in three lines (what, since when, what is contained). Do not wait for a card.
2. **Open the file** `reviews/incidents/INC-YYYYMMDD-N.md` from `templates/incident.md`. No secrets or personal data in it.
3. **Contain.** If any automation may be involved, or severity is S1, run `procedures/freeze.md`. Otherwise pause only the automations involved. *Why:* containing first limits harm; investigating second keeps evidence. `[D-IMPLEMENTED]`
4. **Preserve evidence before changing anything:** capture the item as published, the platform's own activity or audit log, sent history and a time-stamped export. Build the timeline from the platform's records, not from memory.
5. **Fix the harm.** Remove or correct the item; the founder decides on notifying people or a platform and on any refund. Check the legal duty to notify from the official source for the region, and mark the conclusion `founder-stated` or `verified`. Credentials: the account owner rotates; never paste values.
6. **Verify the fix with a live check** (URL or history fetched after the fix). Add an EV row (`published`, type `live-check`, item "incident fix").
7. **Find the cause, in two layers:** the direct cause, and which control should have stopped it (missing rule, permission too wide, stale registry, skipped review, missing test).
8. **Add a control** for every missing control: a rule row, a knowledge fact, a registry correction, a test or a checklist line. If a known rule was ignored, add a `missed` row and fix the router or file the AI failed to read. *Why:* every repeated correction becomes a rule. `[D-OBSERVED]`
9. **Close** with the founder's recorded decision on lifting the freeze or restoring service. Promote lessons. Checkpoint.

## Checks
- [ ] Containment time and detection time are in the timeline.
- [ ] Evidence existed before any removal.
- [ ] At least one control added, or a written reason none is needed.

## Evidence produced
Incident file; export artefacts; EV rows (live checks); decision and missed rows; the control changes with their commits.
