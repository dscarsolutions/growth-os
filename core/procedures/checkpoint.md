# Procedure: checkpoint

## Purpose
Leave the record in a state where a fresh session, with no memory of this one, can continue exactly. Saved means pushed.

## When
- Before you stop for any reason, without being asked.
- After any decision, approval, publish or change of state.
- At about 60% of your context window (hand-off).
- Before a release, a freeze or a founder catch-up.

## Steps
1. **Collect the facts from the system, not from memory.** List files changed (`git status`, `git diff --stat`), platform drafts created, messages sent, items published. *Why:* the source business's checkpoints drifted when written from recollection. `[D-PROVEN]`
2. **Write the evidence first.** For each item you will claim, add an `EV` row in `evidence/EVIDENCE.md` with the matching state and artefact (`templates/` row rules at the top of that file). *Why:* a claim without a row cannot be checked by the next session.
3. **Update the stages in `PROJECT.md`.** Check a box only if the cited EV row has the matching state. Update `updated` to the current UTC time. *Why:* stages kept separate stop "sent" being read as "done". `[D-PROVEN]`
4. **Record decisions and corrections.** Quote the founder's words in the log. Append any `decision`, `rule`, `permission` or `missed` rows (`templates/decision.md`, `templates/permission.md`). *Why:* the ledger is the one authority; private memory and old plans mislead. `[D-IMPLEMENTED]`
5. **Move facts to their home.** Any business fact learned goes into the right `knowledge/` file with source, date and `founder-stated` or `verified`. Do not leave it only in the log. *Why:* one home per fact. `[D-IMPLEMENTED]`
6. **Write the checkpoint file** from `templates/checkpoint.md` to `projects/<id>-<slug>/log/YYYY-MM-DD-HHMM.md`. Include exactly one next action and at most one founder card. *Why:* a single next action makes a hand-off exact.
7. **Run verify.** `node tools/verify.mjs`, or the manual twin checklist from the framework `verification/` folder. Save output to `evidence/artefacts/verify-YYYY-MM-DD-HHMM.txt`. Fix every failure you caused. If a failure is not yours, record it in the checkpoint under Blocked. *Why:* later checks found stale checkpoint claims, so the rule needs the verifier. `[D-PROVEN]`
8. **Commit and push.** One coherent commit with a clear message. Push to the remote. *Why:* saved = pushed.
9. **Confirm the push.** Fetch the remote and check that the short SHA of your last commit is on the main branch, or read the checkpoint file back from the remote. Write the short SHA and the confirmation into the checkpoint file in a follow-up commit, or in the final message if you cannot commit again. *Why:* "saved locally" has been confused with saved. `[D-PROVEN]`
10. **Tell the founder in six lines or fewer:** goal, done, truly live, blocked, next, decision needed. Include the short SHA.

## Decision points
- Push fails: write "NOT SAVED" and the exact error (minus tokens and credentialed URLs) in the checkpoint, keep the commit local, report it as a blocker, and do not say "saved".
- verify fails and you cannot fix it: still write the checkpoint, mark the failure under Blocked, and do not set any new state.
- Nothing changed: write no file; say "no change since <SHA>".

## Checks
- [ ] Every "done" line cites an EV row; every "live" line cites a `published` EV row.
- [ ] `PROJECT.md` `updated` is today.
- [ ] No secrets or personal data in the diff (privacy guard or manual scan of the diff).
- [ ] Short SHA confirmed on the remote.

## Evidence produced
`log/` checkpoint file; `evidence/artefacts/verify-*.txt`; EV rows for each stage claimed; the commit SHA on the remote.
