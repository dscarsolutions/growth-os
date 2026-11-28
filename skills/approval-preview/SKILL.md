---
name: approval-preview
description: Use when asking the founder to approve a visible change. Builds a before-and-after preview package the founder can judge in seconds and binds the approval to that exact version.
module: M02
label: D-IMPLEMENTED
---
# Approval preview (before and after)

## When to use
- A page, design, listing, email, ad, price display or screen layout needs founder approval.

## Inputs
- The current live version (or "none").
- The proposed version, frozen, with hash or draft ID.
- The change brief (`core/templates/change-brief.md`) and review record.
- `core/templates/approval-card.md`.

## Steps
1. Capture the current version as text and an image where visual. **Why:** the founder judges a change against what exists, not against memory.
2. Render the proposed version in a preview that is not indexable and not linked from the public site. **Why:** previews must never leak to search or customers.
3. Show before and after side by side, with the changed parts marked and a one-line reason for each change. **Why:** the founder sees what changed without hunting.
4. Add the expected effect as a labelled estimate and the metric that will check it. **Why:** every change needs a measurable purpose.
5. Add the review verdict and any open findings. **Why:** the founder should know what a reviewer flagged.
6. Name the exact version being approved (hash, draft ID) on the card. **Why:** approval is version-bound; any edit needs a new approval.
7. Ask for one reply: approve, approve with named edits, or reject. **Why:** a one-line decision is recordable.
8. Record the reply verbatim (`skills/authorization-records/SKILL.md`). Publish only the approved hash. **Why:** otherwise the approval means nothing.

## Pitfalls
- Showing a mock-up that differs from what will ship.
- Several changes in one card; the founder approves what they did not read.
- Edits after approval carried in "while I was there".
- Previews reachable by search engines.

## Checks before done or sending
- [ ] Before and after both shown.
- [ ] Preview is private and noindex.
- [ ] Version hash or draft ID on the card.
- [ ] Review verdict attached.
- [ ] Effect, metric and rollback stated.

## Scope limits
- A preview is not publication. Publishing follows the approval and `skills/live-check/SKILL.md`.

## Output
An approval card: before, after, reasons, estimate, review verdict, version ID, and the three reply options.
