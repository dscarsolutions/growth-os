# Page-to-query map (template)

Instance location: `knowledge/page-to-query-map.md`. Extends `knowledge/page-intent-map.md` (M06). One row per page. One main query per page. A new page is built only if it passes all three gates (M07-R06; this rule is an experiment `[HYP]`, so each new page is a change brief with a window).

| Page | Page type | Main query | Register (expert / everyday / problem) | Tag (measured / hypothesis) | 3-month impressions (own data) | 3-month clicks | Second query? (yes = split the page) | What it sells (product line or service) | Contribution per unit vs floor (from M16) | Stock or capacity OK? | Demand gate (pass / fail / not measurable: reason) | Uniqueness gate (what is unique) | Margin gate (pass / fail / hold) | Decision (build / hold / merge / noindex / promote / do not promote) | Revisit trigger (number and date) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|

## Gate definitions
- **Demand gate:** own search data shows at least 30 impressions in 3 months for the main query or its close variants; or the query is a registered `hypothesis` and the founder accepts a labelled experiment with a window; "not measurable" is allowed only for things that have no page yet and is recorded as such (Search Console has no data for a service or product without a page).
- **Uniqueness gate:** the page will contain something no other page has: original photos, measurements, test results, a real story, own data. If the answer is "nothing", do not build.
- **Margin gate:** the line's contribution per unit (price less landed cost, shipping and fees, or labour at the floor rate) is at or above the floor and the line is in stock or has capacity. A line below the floor is not promoted; record "hold: reprice first (M16)". Do not copy the margin figures into any public file.

## Checks
1. Sort by Main query: any duplicate means merge or differentiate.
2. Any row with a failed gate and Decision "build" is an error.
3. Count pages with a second query: must be 0 or planned for splitting.
4. Revisit every row with a trigger when its date passes.
