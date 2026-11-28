# Procedure: change-goal

## Purpose
Change a locked project goal only through a recorded founder decision, so plans, briefs and evidence stay consistent.

## When
- The world changed (a constraint, a result, a platform rule) and the goal no longer fits.
- The founder asks to change scope, metric, target or deadline.
- A read-back shows the goal's metric cannot be measured as written.
Not for: a better way to reach the same goal; that is a plan change inside the project.

## Steps
1. **Stop work that depends on the old goal** (do not undo it). Note which items are in flight. *Why:* effort spent on a goal that is about to change is the cost to avoid.
2. **Write the request** from `templates/goal-change.md` to `projects/<id>-<slug>/log/YYYY-MM-DD-HHMM-goal-change.md`. Quote the current goal and its DEC row; write the full replacement text; list what changed in the world with evidence; list impact on other projects, briefs, permissions and running windows. *Why:* reasons recorded now answer "why did we change it" later. `[D-PROVEN]`
3. **Give options with a recommendation first:** keep, change as proposed, smaller change. One card, one decision (`templates/approval-card.md`).
4. **Wait for the founder's answer.** Silence is not approval. Do not edit GOAL.md before the answer is recorded.
5. **Record the decision.** Write the founder's words in the log. Append a `decision` row; set the old goal row's Status to `superseded by DEC-<new>` (the only allowed edit).
6. **Replace GOAL.md** content; update "Locked on" and "Decision row". *Why:* the file is locked and changes only with the row.
7. **Repair downstream records:** update PROJECT.md aliases and status; for each running change brief on this project, check that its metric and window still serve the goal (if not, close it as `unmeasured` with the reason); update permissions that named the old goal (supersede, do not edit).
8. **Add an EV row** (state `approved`, type `approval`, artefact the log path, naming the new GOAL.md content hash or SHA). Then run `procedures/checkpoint.md`.

## Checks
- [ ] A new `decision` row exists and the old goal row is `superseded by DEC-<new>`.
- [ ] GOAL.md names the new DEC ID.
- [ ] No brief or permission still points at the old goal.

## Evidence produced
Goal-change request file; decision row; EV `approval` row; updated GOAL.md and PROJECT.md; checkpoint.
