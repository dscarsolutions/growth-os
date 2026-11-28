# Worked example: Kestrel Apparel launches on a hosted store platform

*Synthetic example.* Kestrel Apparel is a from-zero online clothing brand with six products (hoodies and base layers), a founder with 5 hours a week, a main constraint of founder attention, and a US and UK shipping plan. Domain `example.com`.

## 1. Path decision
The AI runs `prompts/platform-comparison.md`. Options: (A) nothing to keep, (B) a hosted store builder, (C) custom code, (D) marketplace only. Findings from the platforms' documentation pages read that day:
- Option C meets every capability, but the founder cannot maintain it and there is no tested release path.
- Option B meets all capabilities except one: "unindexed staging" is possible only by password protection of the whole store. That is acceptable until launch.
- Option D (marketplace only) is kept as a second channel (M13), not as the site.
Recommendation: B. Risk: platform lock-in; exit plan: product and customer export monthly, redirect map when leaving. Founder decision DEC-0008. Path recorded: `hosted-platform`.

## 2. Facts first
Before building a page, the AI creates the business facts sheet (spreadsheet shape from `templates/business-facts-data-file.md`) from the approved truth file: organization block, policies, six products with variants (sizes S to XL), fibre wording "80% cotton, 20% recycled polyester", origin "Made in Portugal", care wording. Prices come from M16 (landed cost and margin check done). The sheet is master: the store is filled from it.

## 3. Build on staging
- Store is password protected until launch; the AI fetches the URL and records that it returns a login page and no indexable content (R03).
- Page-intent map: home, 3 categories (hoodies, base layers, accessories), 6 product pages, returns, shipping, size guide, contact, about, privacy, accessibility statement. 15 indexable pages; no colour or size pages indexable (variants canonical to the product).
- Titles and descriptions come from M07's sheet. Structured data: the theme outputs Product and Offer; the AI runs `prompts/structured-data-audit.md` on the home page and three products. Findings: the theme emits an `aggregateRating` with 0 reviews on two products (S1), and the Organization block lacks `sameAs`. The AI turns off the theme's rating output and enters the three official profile URLs.
- Forms: contact form tested with `prompts/form-end-to-end-test.md`; case 1 fails: the "sent" message appears but the notification goes to a default platform address rather than the founder's inbox. Fixed; retested; all 13 cases pass; EV row stored.
- Consent: UK visitors get a banner with analytics and advertising denied until opt-in; US visitors get a notice (decision from M05). The disclosure test compares the policy with the tags found: pass.

## 4. Feed
The AI connects the platform's feed channel to the shopping account. Diagnostics: 4 items disapproved: missing `size_system` on two products, image too small on one, price mismatch on one (the page shows 69.00 and the feed shows 79.00 because a draft price was cached). Fixed from the sheet; diagnostics show 0 errors after the next feed fetch.

## 5. Release checklist (excerpt, filled)
```
release: launch
version: theme export hash 3f9a... (recorded in EV-0021)
approved_by: DEC-0014 (founder: "Launch Friday morning")
A. non-production copy noindex: checked (login page returned)   [x]
A. titles unique and within limits (15 of 15)                    [x]
A. structured data parses; no rating or review properties        [x]
A. price and availability equal feed (3 products)                [x]
A. test order and refund completed                               [x]
A. consent denied -> no ad identifiers set (UK test)             [x]
C. live URL fetched 09:40 UTC, matches approved version          [x]
```

## 6. After launch
The AI records baseline readings (mobile page timings for home, one category, one product) in `metrics/readings.csv`; accessibility check on 5 pages finds 3 contrast failures on the sale badge colour; the founder approves a token change (DEC-0016). The Search Console and Bing verification and sitemap submission are handled in M07.

## What to copy
Facts sheet first; path decision with a capability table; password-protect staging; audit structured data for forbidden properties the theme adds on its own; test the form for real delivery; check feed against page; release checklist as evidence.
