---
name: checkpoint-and-save
description: Use at the end of any work session or before any handoff. Saves the work to the shared record so a fresh AI can continue, and states exactly what is and is not saved.
module: M01
label: D-PROVEN
---
# Checkpoint and save

## When to use
- End of a session, before switching tools or agents, before a long pause, and after any significant result.
- Before reporting "saved" or "done" to the founder.

## Inputs
- The instance repo and its remote.
- The session's changes, decisions, evidence and open questions.
- `core/templates/checkpoint.md`.

## Steps
1. List what changed: files, decisions, evidence, open items. **Why:** an honest checkpoint starts from the real diff, not from memory.
2. Run the instance `verify` checker (or the manual twin in `verification/`) and fix failures you caused. **Why:** a checkpoint that fails verification spreads a bad record.
3. Append new decision, permission or missed-item rows to `memory/DECISIONS.md` and evidence rows to `evidence/EVIDENCE.md`. Append only. **Why:** history that can be edited cannot be trusted.
4. Update the project file stage lines and its `updated` timestamp (UTC), citing EV rows for every checked stage. **Why:** stale status files are what a fresh agent reads first and believes.
5. Write the checkpoint note from the template: what was done, current state, next step, blockers, last evidence, what was not done. **Why:** the next session has no memory; this note is its memory.
6. Commit with a message that names the change, then push to the remote. **Why:** "saved" means pushed; local-only work is lost when the machine or session is.
7. Record the commit SHA and confirm the remote has it (remote branch log or the host's UI). Put the SHA in the report. **Why:** the SHA is the proof; without it "saved" is a claim.
8. If the push fails, say "not saved" and why. Never report saved. **Why:** a false "saved" is worse than an honest failure.

## Pitfalls
- Source business (a local mobile service business, 2026): a fresh-session walk test found 0 of 4 status files accurate because dozens of newer logs were never folded into the project files. Fold new facts into the project file at every checkpoint.
- Committing secrets, tokens or personal data. Run the privacy guard first.
- Checkpointing a half-finished change as if complete: write the real state.
- Editing past ledger rows instead of appending.
- Bundling unrelated work in one commit so it cannot be reviewed.

## Checks before done or sending
- [ ] `verify` run; result recorded.
- [ ] Ledger rows appended, none edited.
- [ ] Project `updated` timestamp current; every checked stage cites an EV row.
- [ ] Checkpoint note written, including "not done".
- [ ] Pushed; SHA quoted and confirmed on the remote.

## Scope limits
- Never force-push, rewrite history or delete branches without the founder's recorded approval.
- A checkpoint saves the record; it does not publish anything public.
- Where the founder asked for draft-only rounds, checkpoint drafts and mark them draft.

## Output
Checkpoint note plus: `Saved: {SHA} on {branch} at {UTC time}. Not saved: {list or none}. Verify: {pass/fail}.`
