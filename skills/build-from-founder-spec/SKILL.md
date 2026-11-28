---
name: build-from-founder-spec
description: Use when the founder supplies a spec as slides, a document, sketches or voice notes and wants it built. Converts it to a checkable spec first, then builds only what it says.
module: M02
label: D-IMPLEMENTED
---
# Build from a founder spec

## When to use
- The founder provides slides, a document, a mock-up, a screenshot set or notes describing something to build (page, flow, template, report).

## Inputs
- The founder's material, saved unchanged in the project folder.
- Brand and claims files: `knowledge/voice.md`, `knowledge/claims.md`.

## Steps
1. Save the original material unmodified and cite its path. **Why:** the build is judged against the source.
2. Extract the spec item by item into a numbered list in the founder's own wording: each element, its text, its behaviour. **Why:** the list is what the build is checked against.
3. Mark each item: clear, unclear, conflicts with a rule or claim. **Why:** unclear items guessed at become rework.
4. Ask the founder about unclear and conflicting items, one decision card each, only after checking the record. **Why:** their time is the scarce resource.
5. Build exactly the clear items. Add nothing the spec does not say; list suggested extras separately. **Why:** unrequested additions are unapproved changes.
6. Check the built result item by item against the list: present, text matches, behaves as written. **Why:** this is the acceptance test.
7. Run review and approval preview (`skills/independent-review/SKILL.md`, `skills/approval-preview/SKILL.md`). **Why:** the founder's spec does not exempt it from review or claims checks.
8. Record the item checklist as evidence. **Why:** it proves what was built matches what was asked.

## Pitfalls
- Reading slides loosely and reinterpreting the founder's design.
- Copying text containing a claim that is not in the claims file; flag it instead.
- Treating a screenshot's example data as real data.
- Building the extras.

## Checks before done or sending
- [ ] Original saved; numbered spec in founder's words.
- [ ] Unclear items asked, not guessed.
- [ ] Every item verified in the build.
- [ ] Claims checked; review done.
- [ ] Extras listed apart.

## Scope limits
- Builds drafts only. Publishing needs approval.

## Output
The numbered spec with a status per item (built, verified, open) plus links to the build and evidence.
