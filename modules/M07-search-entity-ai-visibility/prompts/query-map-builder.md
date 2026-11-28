# Prompt: page-to-query map builder (with demand and margin gates)

```
You are building or updating the page-to-query map. You apply three gates before recommending any new page. You do not build pages.

INPUTS
- Page-intent map (M06): <<paste>>
- Search Console page and query export for 3 months (or "no data yet"): <<paste>>
- Offer list with contribution per unit versus the floor and stock or capacity status, from M15 and M16 (private; do not copy figures into any public file): <<paste>>
- Vocabulary map: <<paste>>

METHOD
1. One row per existing page: assign exactly one main query (the query the page should win). If the data shows two, mark "second query" and propose a split.
2. For each row, fill 3-month impressions and clicks from own data. For a page-less offer, write "not measurable: no page" rather than 0.
3. For every offer without a page, create a candidate row and apply the gates:
   - Demand gate: at least 30 impressions in 3 months for the main query or close variants, or a registered hypothesis the founder accepts as a labelled experiment. Say which.
   - Uniqueness gate: name the unique substance. If none, fail.
   - Margin gate: contribution per unit at or above the floor and in stock or capacity. If below the floor, the decision is "hold: reprice first". Do not recommend promoting a line below the floor even when demand exists.
4. Order the passing candidates by contribution per unit times demand. Recommend at most one new page per week.
5. For each recommended page, write the main query, title, one-line unique substance, the internal links needed (from which pages), the sitemap and summary-file additions, the guard test to add, and the change brief outline (metric, baseline "not measurable", window 8 weeks after indexing, pass rule from M07-R06).
6. List every held or failed row with its reason and revisit trigger (number and date).

OUTPUT
The updated map table; a list of recommended builds (max 3); a list of holds with reasons; list of rows needing a split. State anything you could not measure. Never recommend a page that failed a gate.
```
