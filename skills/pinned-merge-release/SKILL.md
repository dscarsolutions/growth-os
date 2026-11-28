---
name: pinned-merge-release
description: Use when merging a change or releasing a site, store or app. Merges only the exact reviewed version, produces a release-readiness report, and never deploys without approval.
module: M02
label: D-IMPLEMENTED
---
# Pinned merge and release readiness

## When to use
- Merging a pull request or branch into the main line.
- Preparing a release of a website, theme, app or automation.

## Inputs
- The change (PR or branch) and the head SHA that was reviewed.
- Test output, the independent review record, and the approval record.
- The risk tier of the change (low: copy typo, internal docs; medium: content, config; high: checkout, tracking, pricing, forms, auth, data).

## Steps
1. Record the head SHA that was reviewed and tested. **Why:** a merge must apply that exact version and nothing added since.
2. Check that the current head equals the pinned SHA; if not, stop and re-review. **Why:** commits pushed after review slip in unreviewed code.
3. Confirm checks: tests ran after the build with 0 failed and 0 skipped (or approved skips), test count did not drop. **Why:** a skipped test is a failure.
4. Confirm the independent review record for medium and high tiers, and a founder approval for high tier and for anything public. **Why:** risk decides how many people must see it.
5. Merge using the pinned SHA (host option "merge only if head is this SHA", or a check in the script). **Why:** the host enforces the pin.
6. Write the release-readiness report: what changed, risk tier, tests, review, approvals, rollback steps, what is not covered. **Why:** the founder approves on a page they can read.
7. Do not deploy or publish. Deployment needs the founder's approval bound to the merged SHA (`skills/authorization-records/SKILL.md`). **Why:** release is irreversible in effect even when the code is.
8. After release, run `skills/live-check/SKILL.md`. **Why:** merged is not live.

## Pitfalls
- Merging a head that moved after review.
- Counting "CI green" with skipped tests.
- A release report that omits the rollback.
- Treating a merge as a deployment approval.

## Checks before done or sending
- [ ] Pinned SHA equals reviewed SHA.
- [ ] Tests 0 failed, 0 skipped; count not dropped.
- [ ] Review and approval present for the tier.
- [ ] Rollback stated.
- [ ] No deploy without approval.

## Scope limits
- Produces a report and performs the approved merge. Never force-pushes or deploys on its own authority.

## Output
Release-readiness report and, if merged, `Merged {pinned SHA} into {branch}; deploy: awaiting approval | approved by DEC-{id}`.
