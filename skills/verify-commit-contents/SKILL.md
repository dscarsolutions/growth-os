---
name: verify-commit-contents
description: Use before reporting that a file was saved or committed. Reads back the committed file contents from the remote, not just the commit message or status.
module: M02
label: D-IMPLEMENTED
---
# Verify commit contents

## When to use
- After any commit or push whose content matters: records, claims, configuration, copy, tests.
- Before telling anyone a file contains something.

## Inputs
- The commit SHA and branch.
- The expected content (key lines, counts, headings).

## Steps
1. Get the SHA that the remote reports for the branch, not the local one. **Why:** local and remote can differ after a failed or partial push.
2. Print the committed file at that SHA (`git show {sha}:{path}` or the host's raw view). **Why:** the working copy may hold changes that were never committed.
3. Compare to the expected content: specific lines, row counts, headings, no placeholder text. **Why:** an empty or truncated file still produces a commit.
4. List the files in the commit and confirm only the intended ones changed. **Why:** accidental inclusions (secrets, large files, others' work) ride along.
5. Run the privacy guard on the commit's diff. **Why:** a secret in history is hard to remove.
6. Re-run any test that reads the file. **Why:** structure checks catch format errors that eyes miss.
7. Report SHA, file list and the verified lines. **Why:** a reader can repeat the check.

## Pitfalls
- Reporting from `git status` or the commit message instead of the file.
- Verifying the working copy while the pushed version is stale.
- Line-ending or encoding changes that make a table unparseable.
- Editing a ledger row instead of appending.

## Checks before done or sending
- [ ] Remote SHA confirmed.
- [ ] Committed contents read back, expected lines present.
- [ ] Only intended files changed.
- [ ] Privacy guard clean.
- [ ] Structure tests pass.

## Scope limits
- Read-only. It does not amend commits or rewrite history.

## Output
`VERIFIED {sha}: files {list}; lines checked {n}; guard clean; tests {pass/fail}`.
