# RI05 — Consent by region

**Provenance:** `[D-IMPLEMENTED]` Designed and built in the source business (a local mobile service business, 2026) for one region; no outcome measured. The multi-region table is an example for illustration, not legal advice.
**Module:** [M05 Truth, claims, compliance](../../modules/M05-truth-claims-compliance/MODULE.md), [M03](../../modules/M03-measurement-attribution/MODULE.md).
**Example:** `example/consent.mjs`, tests in `example/consent.test.mjs`.

## Capability
Decide, per visitor region, whether a consent banner is shown and what is on by default. Gate scripts by category. Check that the privacy policy names every tool that actually runs.

## When to use
Any site that runs analytics or ad tags. A business selling or marketing across borders needs the table reviewed for every region it serves.

## Inputs
Visitor country code, stored choice (analytics, ads), browser opt-out signal, script list with categories, tools named in the policy.

## Outputs
Effective consent (analytics, ads), `showBanner`, `mode` (`opt-in` or `opt-out`), `optOutLink`; allowed scripts; policy mismatches.

## Rules
1. Opt-in regions: banner shown, non-essential off until an explicit yes.
2. Opt-out regions: no banner required, tools on by default, a visible opt-out link, and a browser opt-out signal turns ads off until the visitor chooses.
3. Unknown region gets the strict default.
4. A stored choice wins and hides the banner.
5. Necessary scripts always run; everything else is gated by category.
6. The policy lists every running tool; a tool that runs without being listed, or is listed but does not run, is a defect.
7. The region table is data owned by the founder with legal review; it has a review date (`Verify by: 2027-05-31` for this table).

## Edge cases
- No geo lookup available: treat every visitor as unknown (strict).
- Consent withdrawn: remove stored cookies for that category and stop sending.
- Business serves only one region: still keep strict default for visitors from elsewhere.

## Acceptance tests (in words)
1. An opt-in country gets a banner and only necessary scripts.
2. An opt-out country gets no banner, all scripts, and an opt-out link.
3. Unknown and missing regions behave as opt-in.
4. A stored choice overrides defaults and hides the banner.
5. The browser opt-out signal disables ads in opt-out regions unless the visitor chose otherwise.
6. Policy mismatches are reported in both directions.

## Implement on hosted platforms without code
1. Use the platform's consent or cookie banner feature and set region-based behaviour (many support "EU/UK only" or "all regions" modes).
2. Set the default for non-essential categories to off in opt-in regions.
3. List every installed app and tag; paste into the privacy policy page; re-check after each install.
4. Add a "Do not sell or share my information"-style link where the region needs one.
5. Record the region table, who reviewed it and the date in `memory/DECISIONS.md`.
