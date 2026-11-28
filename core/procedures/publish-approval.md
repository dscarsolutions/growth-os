# Procedure: publish-approval

## Purpose
Make sure nothing public, outbound or paid goes out without the right review, a founder approval tied to the exact version, a change brief, and a live check afterwards.

## When
Before publishing or sending anything new to the public or to customers: pages, product listings, posts, ads, email or message flows, profile edits, price changes, claims. Also before changing any of these.
Exempt, by the authority matrix only: transactional messages and lifecycle messages the founder approved as templates, and actions the matrix lists as "AI alone". If a row does not clearly cover the action, it needs approval. `[D-OBSERVED]`: in the source business a page was merged with no approval on record.

## Steps
1. **Check authority.** Read `memory/DECISIONS.md` (`## Authority matrix`, `## Permissions`) and `knowledge/authority-matrix.md`. Classify the action: `alone`, `approval`, or `never`. `never` stops here and goes to the founder as information, not as a request. *Why:* the matrix is the single authority for outward actions. `[D-IMPLEMENTED]`
2. **Write the change brief** (`templates/change-brief.md`) unless the change has no public or marketing effect. Check no other live brief exists on the same asset in the window. *Why:* no unmeasured marketing change. `[D-IMPLEMENTED]`
3. **Build the draft as a frozen version.** Record its identity: commit SHA, platform draft ID, or content hash of the final text and images. Add an EV row (`built`).
4. **Run the truth checks:** every claim is in `knowledge/claims.md` (or flagged for approval); no term from `## Never say`; facts match `knowledge/brand-entity.md` and `knowledge/offer-and-catalog-truth.md`; prices match `knowledge/pricing-method.md` and the live checkout; real photos pass the privacy keep-out list in `knowledge/content-rules.md`; links carry source tags.
5. **Independent review.** A different model or a fresh context reviews the exact version with the review lenses (framework `prompts/review-lenses.md`), without seeing the author's conclusion. Fix findings; at most two fix rounds, then escalate to the founder. Any fix changes the version: go back to step 3. Add an EV row (`reviewed`, type `review`, reviewer is not the author). *Why:* lenses found 2 of 3 planted bugs versus 0 of 3 without. `[D-PROVEN]`
6. **Send one approval card** (`templates/approval-card.md`): recommendation, the exact version identity, preview link, checks done, risk, rollback.
7. **Record the approval.** Quote the founder's words and time in the log; append a `decision` row; add an EV row (`approved`, type `approval`) that names the exact version. If the version changes after this, the approval is void: new card.
8. **Publish only that version.** If an automation publishes, it must be in `knowledge/automation-registry.md` with an off switch. "Scheduled" is not "published".
9. **Live check.** Fetch the live URL or post after release. Compare with the approved version (text, price, images, links, tags). Save the fetch (response text or screenshot, timestamp, hash) in `evidence/artefacts/`. Add an EV row (`published`, type `live-check`). *Why:* a post-publish check catches platform edits and failed releases. `[D-IMPLEMENTED]`
10. **Set the brief to `live`** with the window start; schedule the read-back date in `PROJECT.md`.

## Decision points
- Live check differs from the approved version: treat as an incident (`procedures/incident.md`); do not mark `published`.
- Founder edits the copy in the reply: the edited text is a new version; re-run steps 4, 5 and 6 as needed.
- Urgent legal takedown: act, then record in `changes/UNMEASURED.md` and a decision row the same day.

## Checks
- [ ] Brief exists and window does not overlap.
- [ ] EV rows exist for built, reviewed, approved (same version identity), published.
- [ ] Claims scan passed.

## Evidence produced
Change brief; review record; approval card and the founder's words; live-check artefact; four EV rows; decision row.
