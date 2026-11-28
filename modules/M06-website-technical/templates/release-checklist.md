# Release checklist (template)

Fill one copy per release. For hosted platforms this is the manual twin of the guard tests. Store as `evidence/artefacts/release-<date>-<slug>.md` and cite it in an EV row. A release with an unchecked box is not released.

```
release: <slug>
date_utc:
version: <SHA, theme version, draft id or content hash>
change_brief: CHG-____ or "n/a: <reason>"
approved_by: DEC-____ (quotes the founder, names this version)
```

## A. Before publishing (on the non-production copy)
- [ ] Non-production copy is noindex and disallows crawling (fetched, header and meta read)
- [ ] No analytics or ad tags fire on the copy; forms are in test mode
- [ ] Every title is unique and within the length limit; every description is unique and within its limit
- [ ] Exactly one H1 per page; headings are in order
- [ ] Each indexable page has a self-referencing canonical on the production host
- [ ] Structured data parses on every template type (home, category, product or service, article); validator output attached
- [ ] No rating, review, address, credential or offer property that is not backed by the truth file
- [ ] Facts on the changed pages equal `knowledge/brand-entity.md` (name, contact, service area or shipping regions, return terms, fibre, origin, prices)
- [ ] Claims check done: text compared with the claims register and Never say list (two review rounds if new claims; EV ids)
- [ ] Product prices and availability equal the feed and the checkout (3 sample products)
- [ ] Sitemap lists only indexable, canonical, live pages; no discontinued or error pages
- [ ] Robots file correct for production (disallow only what is intended; sitemap line present)
- [ ] Links: no broken internal links (list of checked pages); footer shows policy pages
- [ ] Forms: submit one test per form; record id found at the destination; failure state tested (see form test record)
- [ ] Checkout: one test order and one refund completed (stores)
- [ ] Consent: with consent denied, no non-essential tag sets an identifier; with consent granted, tags load
- [ ] Accessibility: keyboard walk of the changed templates; automated check shows no new violations
- [ ] Mobile first view: hero visible, no banner or sticky bar covers text or the primary action
- [ ] Performance: no large new images or scripts; measured values recorded if a template changed

## B. Publish
- [ ] Production switch applied only to the approved version (version matches approval)
- [ ] Time of publishing recorded:

## C. After publishing (live check)
- [ ] Fetch the live URLs of every changed page; timestamp recorded; content matches the approved version
- [ ] Live robots, sitemap and canonical correct
- [ ] Live structured data validated on 2 changed pages
- [ ] Analytics shows the page views and events for the changed pages
- [ ] Search Console and Bing: sitemap status fine; indexing requested for new key pages if relevant
- [ ] Approval trail row added (M05 template) with live-check filled
- [ ] Change brief set to `live`, window dates written (M04)

## D. Sign-off
- Result: released / rolled back / held
- Rollback performed (what, when) if any:
- Open issues carried to the next release:
