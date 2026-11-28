---
name: claims-check
description: Use before any public text, ad, listing, page or message is approved. Checks every factual or promissory statement against the approved claims file and the never-say list, with a second wording review.
module: M05
label: D-IMPLEMENTED
---
# Claims check

## When to use
- Any public surface: site, product page, ad, post, listing, email, profile, press, packaging text.
- Whenever a new claim (material, origin, results, speed, guarantee, certification, price comparison, "best", "first", testimonials) is proposed.

## Inputs
- The text to check, frozen with hash.
- `knowledge/claims.md` (`## Approved claims`, `## Never say`).
- `prompts/claims-checker.md`.
- Evidence files for any new claim.

## Steps
1. Extract every claim from the text: facts, numbers, comparisons, promises, endorsements, "free", "guaranteed", certifications, ratings. **Why:** claims hide in adjectives and numbers.
2. Match each to a row in `## Approved claims` and confirm the claim text, not only the topic, matches and the surface is listed. **Why:** an approved claim worded differently is a new claim.
3. Scan for every term in `## Never say`. **Why:** banned wording needs no judgement, only a search.
4. For each unmatched claim, ask for evidence. If none exists, delete or soften to what the evidence supports. **Why:** an unsupported claim is a legal and trust risk.
5. If the claim is worth keeping and evidence exists, add a row in the claims table with evidence and an approval DEC from the founder; do not publish before. **Why:** claims enter the file by approval only.
6. Check that ratings, review counts and testimonials come from real records and are not invented, aggregated wrongly or incentivised without disclosure. **Why:** fake or misleading proof breaks platform rules and consumer law (`[EXT]` see M05 module for sources).
7. Run a second wording review in a fresh context: reads like the claim, no implied extra promise. Do two rounds at most. **Why:** a second pass catches implications the first missed.
8. Save the verdict with the text hash and append an evidence row. **Why:** the check is only real if it can be audited.

## Pitfalls
- Passing a claim because "it is true" without an evidence file.
- Never-say list checked only on the main text and not on alt text, metadata, image text and structured data.
- Claims in images and video captions.
- Late edits after the check.

## Checks before done or sending
- [ ] Every claim listed and matched or removed.
- [ ] Never-say scan clean on all surfaces including metadata.
- [ ] New claims have evidence and a founder approval row.
- [ ] Second review done.
- [ ] Hash of checked text matches the shipping text.

## Scope limits
- Not legal advice; flag regulated categories to the founder. Cannot approve a claim itself.

## Output
A table: claim, source row (CLAIM id or "none"), verdict (ok, remove, needs evidence), fix. Plus overall PASS or FAIL and the text hash.
