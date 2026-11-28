# RI07 — Attribution classes

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026); no outcome measured.
**Module:** [M03 Measurement and attribution](../../modules/M03-measurement-attribution/MODULE.md), [M12](../../modules/M12-leads-customers/MODULE.md).
**Example:** `example/attribution.mjs`, tests in `example/attribution.test.mjs`.

## Capability
Record where each lead or order came from in three separate classes that are never merged: `verified` (the system captured it), `entered` (a team member chose it), `customer_said` (the customer's own words, mapped to a source). Unknown is a value of its own and is never counted as zero. AI chat tools are a source.

## When to use
Every business that takes leads or orders. It matters most when tracking is weak (phone calls, in-person, marketplaces, consent declined).

## Inputs
Capture data (click ID, tagged-link medium, referrer type, AI referrer flag), entered source, free-text "how did you hear about us".

## Outputs
Record with `verified`, `entered`, `customer_said`, original text, `primary_class`, `primary_source`; summary tables per class; rates that are `null` when not measurable.

## Rules
1. Keep the three classes in separate fields and separate report tables.
2. Primary class is picked by evidence strength (verified, then entered, then customer said); the others are kept.
3. Disagreement between classes is reported, not resolved.
4. No answer is `unknown`, counted and reported as a share.
5. A rate with a zero denominator is `null` (`not-measured`), never 0.
6. Source list is fixed (search, maps, social, email, paid, referral, direct, marketplace, ai_chat, other, unknown); add a source by decision, not by typing a new one.
7. The "how did you hear about us" question is optional, free text, on every lead form and at order/job entry.

## Edge cases
- Customer says "Google" but the click ID says paid: both are kept; report the disagreement.
- Repeat customer: attribution belongs to the first record; later orders get their own entered source only.
- Consent declined: verified is empty, not wrong; the other classes still work.

## Acceptance tests (in words)
1. Free text maps to sources including AI chat tools; blank is unknown.
2. A record with all three classes keeps all three and flags disagreement.
3. Fallback order entered, then customer said, then unknown.
4. An AI referrer is a verified `ai_chat` source.
5. Summaries keep classes in separate tables and count unknown.
6. Zero denominators return null.

## Implement on hosted platforms without code
1. Add three fields to the CRM or order notes: `source_verified`, `source_entered`, `source_said`, plus a free-text field.
2. Turn on the platform's referrer and campaign-tag capture and map it to `source_verified`.
3. Add the optional question to every form and to the order or job entry screen.
4. Build the weekly report as three separate tables plus an "unknown" count; never add the tables together.
