---
name: independent-review
description: Use before anything public goes out and before any code or configuration change is accepted. A different model or a fresh context reviews the work with review lenses and never sees the author's conclusion.
module: M02
label: D-PROVEN
---
# Independent review (with lenses)

## When to use
- Any public item (page, post, ad, email, listing, profile, price display).
- Any code, configuration, automation or tracking change.
- Not for the author's own self-check. That does not count as review.

## Inputs
- The work itself (diff, file, draft ID or content hash). Not the author's summary, reasoning or verdict.
- The brief the work was meant to satisfy.
- `prompts/independent-reviewer.md` and `prompts/review-lenses.md`.
- The claims file `knowledge/claims.md` for public items.

## Steps
1. Freeze the exact version and record its SHA, draft ID or content hash. **Why:** a review applies to one version; later edits void it.
2. Choose the reviewer: a different model, or a fresh context of the same model with no access to the author's thread. The reviewer must not be the author. **Why:** the author's blind spots are shared by their own session.
3. Give the reviewer the work and the brief only. Do not send the author's conclusion, a "this looks fine" note, or the author's test results. **Why:** a stated conclusion anchors the reviewer; the reviewer must reach their own.
4. Attach the lenses from `prompts/review-lenses.md`. For code: silent failures, trust boundaries, guard bypasses (the same flaw in another form), test gaps. For public copy: truth against the claims file, first sentence makes sense alone, the reason is stated, nothing unsafe or missing. **Why:** a plain "please review" finds far fewer defects than a lens request.
5. Require each finding to give location, a concrete input or quote, the wrong result, and whether it was confirmed by running or checking. **Why:** vague findings cannot be fixed or disproved.
6. The author fixes confirmed findings and returns the new version. Run at most 2 fix rounds. **Why:** endless rounds hide a design problem and burn budget.
7. After round 2 with open high findings, escalate to the founder with a decision card. **Why:** the founder, not the loop, decides to accept a known risk.
8. Save the review record (verdict, findings, reviewer identity, version hash) and append an evidence row with state `reviewed`. **Why:** "reviewed" without a record is a claim.

## Pitfalls
- Source business (a local mobile service business, 2026): in a blind trial on a file with 3 known defects, a plain review request found 0 of 3 and a request carrying the four lenses found 2 of 3, with fewer tokens. One run each, small sample.
- Same-model same-thread review: it agrees with itself.
- Reviewer shown the author's summary.
- Reviewing a version different from the one that ships.
- Counting a reviewer's silence or "LGTM" with no findings list as proof; ask what was checked.

## Checks before done or sending
- [ ] Reviewer is a different model or fresh context, not the author.
- [ ] Reviewer saw the work and brief, not the author's conclusion.
- [ ] Lenses applied; each finding has location, input, result, confirmation.
- [ ] Version hash in the record matches the shipping version.
- [ ] Fix rounds at most 2; escalation recorded if needed.
- [ ] Evidence row appended.

## Scope limits
- Reviewer reads and reports. The reviewer does not edit, publish or approve. Approval is the founder's.

## Output
`REVIEW {version hash}: PASS | FAIL`, then a findings table (severity, location, input, wrong result, confirmed y/n) and the reviewer identity.
