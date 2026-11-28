# Claims and never-say list

> Instance path: `knowledge/claims.md`. The only list of claims the business may make publicly, and the words it must never use. Tools parse this file: keep the two headings and the table columns exactly as written. A claim on any public surface that is not in `## Approved claims` is a finding. Compliance sources for each regulated claim are in `evidence/`.

**Rules.** One home per fact: claim text lives only here; pages, ads and replies copy it exactly or link to the CLAIM ID. A claim needs evidence that exists now (a document, an export, a test result, a licence, a read-back), not an intention. Mark the evidence cell `founder-stated` (nothing checked) or `verified` (artefact in `evidence/`, with EV ID and date). A `founder-stated` claim may not be used in ads or regulated categories until verified. Approval is a decision row (DEC) naming the exact claim wording. Reviews, ratings, testimonials, awards, certifications, scarcity ("only 3 left") and customer counts are claims: they need real, current evidence and must never be invented. Apparel, cosmetics, food, health, financial, green and "made in" claims, endorsements and review use are regulated per market: record the official source for each in the evidence cell before approval. `[EXT]` (check each regulator's current rule; **Verify by:** 2027-05-31)

How to add a claim: append a row with the next `CLAIM-001`-style ID, the exact text, the evidence reference, the approving DEC and where it may appear (surfaces). To retire one, add its ID to the weekly review and set its Surfaces to `retired`, then remove it from every surface and live-check.

## Approved claims

| CLAIM | Claim text | Evidence | Approved (DEC) | Surfaces |
|---|---|---|---|---|

## Never say
One term or phrase per bullet. Tools match these case-insensitively against drafts and live pages. Add: invented credentials, superlatives you cannot prove ("best", "number one", "guaranteed"), medical or financial outcome promises, competitor names where not allowed, words the founder bans, internal names, private data patterns.
- <term or phrase>

## What we may show as trust (evidence on hand) and what we must not fabricate
| Trust item | On hand now? | Evidence (EV) | Rule |
|---|---|---|---|
| Customer reviews (real, with source and count) | | | Never fabricate, never buy, never filter by sentiment where a platform forbids it |
| Ratings shown in schema | | | Only from real, visible, first-party reviews |
| Testimonials with names | | | Only with the person's recorded consent |
| Awards and certifications | | | Only with the document |
| "As seen in" | | | Only with the link |
| Photos (real work, real product) | | | Pass the privacy check in `content-rules.md` |
| Scarcity and countdowns | | | Only if true and verifiable from stock or the end date |

## Legacy audit (quarterly)
Old pinned and top-performing public items made before these rules carry the largest claim risk (a price, an unsupported credential, an unavailable offer). `[D-OBSERVED]`
| Surface | Item | Checked on | Problem | Action |
|---|---|---|---|---|
