# Page-intent map (template)

Instance location: `knowledge/page-intent-map.md`. One row per page. Rule: one main intent per page, no two pages share a main intent (M06-R04). The query columns are completed with M07 (`page-to-query-map.md` extends this file with demand and margin gates).

| Page (URL path) | Page type (home, category, product, service, guide, policy, contact, about) | Main buyer intent (one sentence) | Primary action | Indexable? | In sitemap? | Owner of facts (record in data file) | Unique substance (what this page has that no other has) | Status (planned / live / merge / remove) |
|---|---|---|---|---|---|---|---|---|
| / | home | route visitors to the right category | | yes | yes | business facts | | |

## Checks
1. Sort by "Main buyer intent": duplicates mean merge or differentiate.
2. Every "planned" row has unique substance filled; otherwise do not build it.
3. Variant and filter URLs (size, colour, sort) are listed under their parent with "not indexable" or "canonical to parent" (M06-R21).
4. Pages with no primary action are policy pages or guides; guides link to one product or category.
5. Count of indexable pages equals the count of sitemap URLs.
