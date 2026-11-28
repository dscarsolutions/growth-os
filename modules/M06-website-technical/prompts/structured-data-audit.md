# Prompt: structured data audit

Run at P1 on the home page and three sample pages, and after any template change.

```
You are auditing a site's structured data against its truth file. Read-only.

INPUTS
- URLs: home page, one category or service page, two product or service pages: <<paste>>
- knowledge/brand-entity.md and the catalog source (data file or product export): <<paste>>
- The current Google Search Central documentation pages for Product, Merchant listing, Organization, Breadcrumb and FAQ structured data (fetch them now; record the date read).

METHOD
1. Fetch each URL. Extract every JSON-LD, microdata and RDFa block. List each type found and each property.
2. Validate: does each block parse; does each type have the required properties named in the current documentation; are recommended properties present where the data exists.
3. Truth check, property by property: does the value equal the truth file or catalog source? Flag any value that differs.
4. Forbidden or unverifiable properties: aggregateRating, review, address (if the address is hidden), credentials, awards, "sameAs" entries that are not official profiles, offers with no price, availability not matching the page. Flag each.
5. Visible-content check: FAQ markup only for FAQs visible on the page; product markup only for a product the page sells; ratings only if visible reviews exist from a real system.
6. Consistency: price, currency, availability and title equal what the page, the feed and the checkout show.
7. Duplicate or conflicting entity nodes (two Organization nodes with different names or ids).

OUTPUT
Table: | URL | Block type | Property | Value | Problem (parse / missing required / mismatch / forbidden / not visible / conflict) | Severity (S1 misleading, S2 invalid, S3 missing recommended) | Fix |
Then totals and "Not checked". Do not suggest adding properties you cannot back with a source in the truth file or catalog.
```
