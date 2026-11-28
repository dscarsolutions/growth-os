# M06 — Website and technical foundation

> **Applies to:** any business with a website or online store; businesses without one use the no-website path in section 2 · **Default levels:** P1 foundations, P2 baselines, P3 rehearsed migration and automation · **Depends on:** M01, M02, M03, M05 · **Framework version:** 1.0.0

## 1. Purpose

Give the business a site or store that is correct, findable, fast enough, accessible, measurable and honest, and that cannot silently drift: facts are stored once, previews never leak into search, forms never lie about delivery, and every release is checked before customers see it.

The module is **platform-neutral**. It states capabilities (a way to add structured data to product pages, a way to deliver form data to the customer record, a way to block indexing on previews). `adapters/site/README.md` says how common platforms provide each capability. No rule here requires a named product.

## 2. When it applies

There are three paths. The AI picks one at discovery (D4/D5) and records it in the platform decision record.

| Path | When | What it means |
|---|---|---|
| **No-website path** | The business has no site and the founder does not want one yet, or sells only through marketplaces, a social shop, phone or messaging | Skip the rest of M06. Keep the **truth file** (M05), one **official profile list** (M07-R03), a link page or one-page site later (P1 task "decide a one-page site once there are 3 official profiles or 10 orders"), and make sure every channel (marketplace store, social bio, message auto-reply) shows the same facts and a single contact path. M07, M09 and M13 carry the growth work. Record "no-website" in `plan/activation.md` with the reason and a review date (default 90 days). Rules R01 (decision), R12 (one data file, as a spreadsheet) and R13 (facts only) still apply to whatever pages exist on platforms. |
| **Hosted-platform path** (store builder or page builder) | The business uses or chooses a hosted store/site builder | The platform owns the code. Meet each rule through platform settings, built-in apps or the platform's template editor, and use the manual checklist twins (`checklists/P*.md`, `templates/release-checklist.md`) instead of code tests. Verify capabilities before choosing (R01): can you control titles and descriptions, add structured data, edit robots and sitemap behaviour, export product data, set redirects, run a staging or preview that is not indexed, install a consent tool with regional defaults, and export orders and customers. If a capability is missing, record the workaround or the gap. |
| **Custom-code path** (static site, headless, framework) | The business has a developer or an AI builder maintaining code | Meet every rule with code and automated tests: environment-gated build (R03), one data file driving copy, schema and feeds (R12), guard tests (R15), signed form delivery (R08). Follow M02 for the release path. |

Branches by stage and constraint:
- **From zero:** P1 is "build right the first time": choose the path (R01), create the data file first, wire measurement before launch, test forms before the domain goes live.
- **Existing site:** P1 starts with an honesty pass: check that previews are not indexed, forms deliver, structured data matches the page, and tags match consent. Do not rebuild before R01 is answered.
- **Constraint = founder attention:** choose the hosted-platform path; limit custom code.
- **Constraint = cash:** choose the cheapest path that provides the capabilities in the R01 checklist; paid apps enter only through a tool value test (M16).
- **Constraint = inventory (stores):** keep product availability and prices accurate on page, structured data and feed from one source (R12, R18); out-of-stock handling (R21) matters more than design.
- **Constraint = demand:** do not spend on a redesign; fix findability (M07) and conversion paths (R05).

## 3. Rules

### M06-R01 — Choose the platform by a written comparison of routes
`[D-IMPLEMENTED]` Before building or migrating, write a platform decision record that compares the real routes (build in code, page builder or store builder, headless) against the capability list in `templates/platform-decision-record.md`, states cost and founder effort, names what is kept from the current setup (for example an existing tool used only as a form back end), and gets a founder decision. Re-use a working tool where it still does its job.
- **Why:** A rebuild without a comparison repeats the old constraints on a new stack, and a migration costs more than the first build.
- **Evidence:** Source business (a local mobile service business, 2026): four hosting and build routes were compared in writing; the chosen route was a static site with the old builder kept only as a forms back end. The rebuilt site went live and passed 18 guard tests; no outcome measured.

### M06-R02 — Migration runbook: DNS export, DNSSEC check, redirect map, rollback, post-launch checklist
`[D-IMPLEMENTED]` For any domain or platform change, produce a migration runbook (`templates/migration-runbook.md`) before the change: export of all current DNS records, a check of whether DNSSEC is enabled (and the plan so records do not break validation), a redirect map from every old URL to its new URL, a tested rollback, and a post-launch checklist (live checks, search console, analytics, forms, consent, sitemap). Rehearse on a copy for P3.
- **Why:** DNS and redirects are the irreversible part: lost records break email and the site, missing redirects lose rankings and customers.
- **Evidence:** Source business (a local mobile service business, 2026): a cutover runbook with DNS export, DNSSEC precaution, redirects, rollback and post-launch checklist was written and used for a platform change; built and used; no outcome measured.

### M06-R03 — Environment-gated build: previews are never indexable and never send tags or real form data
`[D-IMPLEMENTED]` Make "preview" the default environment. In preview: robots disallow, `noindex, nofollow` meta, a noindex response header on preview hostnames, no analytics or ad tags, forms in test mode. Only an explicit "production" setting turns on indexing, the sitemap line in robots, tracking and live form delivery. Hosted platforms: use the platform's password or "unpublished" mode for staging and verify by fetching the URL. See RI03.
- **Why:** Platforms publish a public preview URL for every branch or theme copy; indexed previews create duplicate content and test traffic pollutes analytics.
- **Evidence:** Source business (a local mobile service business, 2026): default-to-preview with a header on preview hostnames; production checks built a production copy and ran SEO guards; verified by header fetch. No effect measured (control).

### M06-R04 — Architecture: short home page, one page per distinct intent, no thin near-duplicates
`[D-IMPLEMENTED]` Keep the home page short and routing. Give each distinct buyer intent (product category, service, use case, audience) exactly one page. Do not create near-duplicate pages (every colour or size as a separate indexable page, city or "best X for Y" combinations) unless the page has unique substance and measured demand (M07-R09). Record every page in the page-intent map.
- **Why:** Duplicate or thin pages split ranking signals, dilute crawling and read as low quality.
- **Evidence:** Source business (a local mobile service business, 2026): the rebuilt site had a short home page and one page per distinct service intent, with no city pages; built and used; no outcome measured.

### M06-R05 — Primary-action design: one action, repeated at fixed placements, sticky on mobile, labelled for measurement
`[D-IMPLEMENTED]` Choose one primary action for the business (buy, book, call, request a quote, start a trial). Repeat it at fixed placements (header, hero, after key sections, footer, sticky mobile bar for service businesses; add-to-cart area for stores). Give each placement a label that the event layer sends (RI04, M03) so clicks can be compared by placement. Check that sticky bars and banners do not cover content or the focused form field on mobile.
- **Why:** Without a labelled single action, you cannot learn which placement works, and competing actions reduce action rates.
- **Evidence:** Source business (a local mobile service business, 2026): a call-first design repeated three contact actions in fixed places with a sticky mobile call bar and placement labels; a cookie banner was found to cover the hero text above the bar and was removed. Built and used; no conversion effect measured.

### M06-R06 — Design direction pinned by the founder on a prototype, frozen in a tokens file, "extend, don't restart"
`[D-IMPLEMENTED]` Make a visual prototype, have the founder pin the direction (decision row), freeze colours, type, spacing, components and image rules in `templates/design-tokens.md`, and extend that system for new pages. A new direction needs a new decision row.
- **Why:** Restarting design on every request wastes effort and breaks consistency; one pinned direction makes new pages cheap.
- **Evidence:** Source business (a local mobile service business, 2026): the founder pinned a direction on a prototype and the tokens file was documented and extended for later pages; built and used; no outcome measured.

### M06-R07 — Honest forms: success only with a server-issued ID, keep data on failure, offer a fallback channel
`[D-IMPLEMENTED]` A form shows "sent" only after the destination returns an identifier for the stored record. On any error keep the visitor's entered data, say plainly that nothing was sent, and offer a fallback (phone, email, message link). Prevent double submit. Add an accessible error summary. Add a test mode for non-production. Test end to end on the production site (form test record). See RI06.
- **Why:** A form that says "thanks" when nothing arrived loses leads silently and teaches the founder the wrong numbers.
- **Evidence:** Source business (a local mobile service business, 2026): a form v1 showed success only with a submission id and kept data on errors; one owner-approved test was recorded from a preview; no test on the live domain was recorded and no count of real submissions was found.

### M06-R08 — Signed server-side form delivery into the customer record with idempotent IDs, rate limits and source capture
`[D-IMPLEMENTED]` Where the business has a CRM or customer list, deliver form data from the server (not the browser) with a signed request (timestamp and signature), a per-render submission ID used as the idempotency key so retries never create a second record, origin and size checks, a honeypot and fill-time token, a rate limit, and attribution fields (UTM, click IDs, referrer, landing page) captured into the record. Switch it on the day it passes its test; an unconnected form is the largest silent loss. See RI06 and M12.
- **Why:** Browser-side delivery exposes credentials and loses attribution; unsigned endpoints get spam; retries create duplicates.
- **Evidence:** Source business (a local mobile service business, 2026): built and reviewed (three review rounds caught four defects, 36 tests passing), then left switched off for two weeks waiting on one founder step; lead source was unknown on 146 of 146 existing leads before the form. Built; not switched on at the source; no outcome measured.

### M06-R09 — Performance: critical CSS inlined, hero visible at load, self-hosted fonts, modern image formats
`[D-OBSERVED]` Make the first view render without waiting: inline critical CSS or equivalent, ensure the hero text or image is visible at load without script, self-host fonts with a swap strategy, serve modern image formats with explicit dimensions, lazy-load below-the-fold images, and measure with a named tool on mobile. Record the baseline (R20 gives the metrics).
- **Why:** Rendering delays lower conversion and can affect search experience.
- **Evidence:** Source business (a local mobile service business, 2026): lab measurements only on a rebuilt site using these techniques; no field data and no conversion comparison.

### M06-R10 — Accessibility target WCAG 2.2 level AA, checked by lab and keyboard tests
`[D-OBSERVED]` Set WCAG 2.2 AA as the target (see R22 for criteria). Check: keyboard operation, visible focus, contrast, reduced-motion support, labelled fields, a focused error summary with `aria-invalid`, touch targets of at least 24 px (except inline links), and that a focused field stays visible above any sticky bar. Run an automated check and a manual keyboard walk after template changes.
- **Why:** Accessibility failures block customers, and automated checks catch a minority of issues; the keyboard walk catches the rest.
- **Evidence:** Source business (a local mobile service business, 2026): an automated check (axe-core) found 0 violations on 8 pages at two widths; afterwards only spot checks were done and no re-run followed later changes. Lab only.

### M06-R11 — Do not substitute built-in quick wins for the platform decision
`[D-REJECTED]` Do not enable a platform's built-in analytics, action bar or similar quick wins on a platform you are already deciding to leave, and do not treat "try the platform's features first" as a reason to skip R01. Decide the platform first; use built-ins only on the platform you keep.
- **Why:** The quick wins planned for the old platform were superseded by the rebuild's own sticky action bar and tracking layer, so the effort bought nothing.
- **Evidence:** Source business (a local mobile service business, 2026): two built-in features (platform analytics and a mobile call bar) were planned as quick wins; both were superseded by the rebuild's own action bar and event layer before use.
- **Do instead:** Answer R01 first. If the platform stays, list the built-in features that cover the capability list and enable them with a change brief; if it goes, skip them.

### M06-R12 — One data file drives copy, schema, AI-answer text, footer and sitemap
`[D-IMPLEMENTED]` Keep business and product facts in one source (a data file, catalog export or spreadsheet) and generate page copy blocks, structured data, the AI-answer summary file (M07-R01), footer, related links, sitemap and feeds from it. For hosted platforms where generation is not possible, keep the source sheet as master and run a monthly comparison between the sheet and the live pages. Add a test for the side effect: renaming a record changes many surfaces, so read the built output after any rename. See RI01.
- **Why:** Facts typed in many places drift apart, and drift is what makes AI answers and listings wrong.
- **Evidence:** Source business (a local mobile service business, 2026): schema, AI-answer file, footer, related links and sitemap were generated from one file; a rename of one record in the file appeared at once in five surfaces and the reviewer caught that only by reading built output. Consistency verified live; no outcome measured.

### M06-R13 — Structured data from verified facts only; no unverifiable properties
`[D-IMPLEMENTED]` Publish structured data only for facts in the truth file or catalog: stable `@id` for the organization node, other nodes pointing to it, no self-awarded ratings, no review markup unless a real review system supplies visible reviews, no address if the address is hidden, no credentials without a document. Add a test (RI02) that fails the build if any forbidden property appears. When an audit tool flags a property you deliberately omit, log it as a rule decision (M05-R01).
- **Why:** Invalid or misleading markup risks losing rich results and misleads AI systems; self-published reviews are not eligible for review rich results.
- **Evidence:** Source business (a local mobile service business, 2026): one organization-type node with stable id, service nodes referencing it, and FAQ markup only from visible FAQs; address, geo, rating, review and credential markup were deliberately left out and a test failed the build if they appeared. Live-verified; no outcome measured.

### M06-R14 — A paste-in SEO package for a page builder is superseded by schema generated from the data file
`[D-REJECTED]` Do not build or maintain a hand-pasted per-page SEO package (copy, titles, schema snippets pasted into a page builder) as the long-term mechanism. Keep its structure only for the first pass: accuracy fixes first, page-by-page files, schema files, a keyword-ownership map, a list of open questions each with a fallback, and a search baseline with 4- and 8-week review dates.
- **Why:** Pasted markup goes stale and contradicts later changes; the package was superseded by coded schema after the rebuild.
- **Evidence:** Source business (a local mobile service business, 2026): a complete 11-file package with seven schema snippets was produced for a page builder, then superseded within days by the rebuilt site and generated schema; the principles carried forward (no city pages, one entity graph, no review markup, one topic per page).
- **Do instead:** Generate structured data from the one data file (R12, R13); use the package structure as a first-pass checklist only (`templates/page-intent-map.md` plus M07 templates).

### M06-R15 — Built-output guard tests run on preview and production builds
`[D-IMPLEMENTED]` Run automated checks on the built output (or, for hosted platforms, the exported or fetched pages) before every release: title and description length limits and uniqueness, a self-referencing canonical on the production host, exactly one H1, structured data parses with `@context` and `@type`, forbidden properties absent, preview disallows crawling, production pages are indexable, the AI-answer summary file exists, sitemap contents (no discontinued or out-of-stock URLs, no 404 pages), obfuscation-safe mailto links, and per-page-type guards (banned claim text, footer link present). Tests must not have hard-coded counts that break on every new page; derive expected counts from the data file. See RI02.
- **Why:** With several people or agents editing, regressions are silent; machine checks turn rules into gates.
- **Evidence:** Source business (a local mobile service business, 2026): 18 tests on the main branch (19 on each draft branch) caught a meta description one character over the limit before release; a hard-coded sitemap count caused two draft branches to conflict and needed a rebase.

### M06-R16 — Product, ProductGroup and Offer structured data for merchant listings
`[EXT]` For product pages, publish `Product` structured data with name, image, description, brand, sku/gtin where they exist, and `Offer` with price, priceCurrency, availability and url; for variants (size, colour) use `ProductGroup` with `hasVariant` or one `Product` per variant according to the current documentation; add `shippingDetails` and `hasMerchantReturnPolicy` when policies are real and match the visible pages; include `AggregateRating` only from a real review system with visible reviews. Values must match the visible page and the product feed. Validate with the Rich Results Test.
- **Why:** Google uses this markup to show product rich results and merchant listing experiences; mismatches between markup, page and feed cause disapprovals or lost eligibility.
- **Source:** Google Search Central, "Product structured data" https://developers.google.com/search/docs/appearance/structured-data/product ; "Merchant listing structured data" https://developers.google.com/search/docs/appearance/structured-data/merchant-listing · **Verify by:** 2027-05-31

### M06-R17 — Organization, WebSite and BreadcrumbList structured data; FAQ markup limits
`[EXT]` Publish `Organization` (name, logo, url, `sameAs`, contact point) once on the home page, `WebSite` with the site name, and `BreadcrumbList` on pages with a hierarchy. Use `FAQPage` markup only for FAQs visible on the page; check the current documentation for which sites are eligible for FAQ rich results, and do not add FAQ markup to chase a display that is not offered.
- **Why:** These types are documented building blocks for entity recognition and result display; misuse is a spam-policy risk.
- **Source:** Google Search Central, "Organization structured data" https://developers.google.com/search/docs/appearance/structured-data/organization ; "Breadcrumb structured data" https://developers.google.com/search/docs/appearance/structured-data/breadcrumb ; "FAQ structured data" https://developers.google.com/search/docs/appearance/structured-data/faqpage ; "Structured data general guidelines" https://developers.google.com/search/docs/appearance/structured-data/sd-policies · **Verify by:** 2027-05-31

### M06-R18 — Product feeds and Merchant Center data equal the page and the catalog source
`[EXT]` For stores that want free or paid shopping surfaces, create a product feed (or use the platform's feed connection) from the same catalog source as the pages (R12), with the required attributes (id, title, description, link, image link, price, availability, brand, identifiers, condition; for apparel also colour, size, gender, age group, and item group id for variants), prices and availability that match the landing page and checkout, and shipping and return settings that match the site's policies. Check diagnostics weekly at first and fix item-level errors. Apply M05-R17 for policy rules.
- **Why:** Merchant Center disapproves items whose feed data differs from the landing page, and a feed is a public claim surface.
- **Source:** Google Merchant Center Help, "Product data specification" https://support.google.com/merchants/answer/7052112 ; Google Merchant Center policies https://support.google.com/merchants/answer/6149970 · **Verify by:** 2027-05-31

### M06-R19 — Return and shipping policy pages are public, complete and consistent everywhere
`[EXT]` Publish dedicated returns and shipping pages (cost, regions, time, return window, condition, who pays return postage, refund method and timing). Use identical terms in the footer, product pages, checkout, feed settings, structured data and the claims register (M05-R15). Link them from the footer and from every product page.
- **Why:** Search and shopping surfaces read these policies, buyers look for them before purchase, and inconsistent terms are a compliance and trust risk.
- **Source:** Google Search Central, "Merchant return policy structured data" https://developers.google.com/search/docs/appearance/structured-data/return-policy ; "Shipping policy structured data" https://developers.google.com/search/docs/appearance/structured-data/shipping-policy · **Verify by:** 2027-05-31

### M06-R20 — Core Web Vitals and checkout performance baselines
`[EXT]` Measure the three Core Web Vitals (largest contentful paint, interaction to next paint, cumulative layout shift) for the home page, one category or service page and one product page or the form page, on mobile, from a named tool, and record value, tool and date in `metrics/readings.csv`. For stores, also time the checkout steps (page load per step, number of fields, third-party scripts per step). Remove scripts that do not earn their weight; do not claim a ranking effect from changing scores.
- **Why:** The thresholds are published and give a common baseline; checkout speed and friction are direct revenue levers in stores.
- **Source:** web.dev, "Web Vitals" https://web.dev/articles/vitals ; Google Search Central, "Understanding page experience in Google Search results" https://developers.google.com/search/docs/appearance/page-experience · **Verify by:** 2027-05-31

### M06-R21 — Canonicals, sitemaps, robots and variants for stores
`[EXT]` One canonical URL per product (variants either consolidate to a main URL or each carry a self-referencing canonical, per the platform's design); faceted and filter URLs get noindex or canonical to the category; the sitemap lists only indexable, canonical, live pages; discontinued products return the right response (permanent redirect to the nearest alternative or a 410), temporarily out-of-stock products stay live with correct availability; pagination keeps crawlable links. Re-check after every platform or theme change.
- **Why:** Variant and filter URLs multiply quickly and split signals; stale products in sitemaps waste crawling and frustrate buyers.
- **Source:** Google Search Central, "Consolidate duplicate URLs" https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls ; "Sitemaps overview" https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview ; "Block indexing with noindex" https://developers.google.com/search/docs/crawling-indexing/block-indexing ; "Site moves with URL changes" https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes · **Verify by:** 2027-05-31

### M06-R22 — WCAG 2.2 success criteria new in 2.2 are on the test list
`[EXT]` In addition to the older AA criteria, test: focus not obscured by sticky headers or banners (2.4.11), dragging movements have a non-drag alternative (2.5.7), target size at least 24 by 24 CSS px (2.5.8), consistent help placement (3.2.6), redundant entry avoided in multi-step forms such as checkout (3.3.7) and accessible authentication without cognitive tests (3.3.8). Publish an accessibility statement page with a contact route for problems.
- **Why:** WCAG 2.2 is the current W3C recommendation and the usual reference in accessibility claims and complaints.
- **Source:** W3C, "Web Content Accessibility Guidelines (WCAG) 2.2" https://www.w3.org/TR/WCAG22/ ; W3C WAI, "What's New in WCAG 2.2" https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ · **Verify by:** 2027-05-31

### M06-R23 — Tags and cookies obey the consent decision on every release
`[EXT]` Implement the consent decision (M05-R06, R16) with regional defaults, and use the consent signals your tag platform and ad platforms document (for example Google consent mode with default denied states for regions that require consent). Test every release: with consent denied, no non-essential tags set identifiers; with consent granted, the tags load. Keep the privacy policy generated from the tag inventory. See RI05.
- **Why:** Ad and analytics platforms require valid consent signals for covered regions, and the test is the only way to know a template change did not break it.
- **Source:** Google Tag Platform, "Consent mode" https://developers.google.com/tag-platform/security/guides/consent ; Google EU user consent policy https://www.google.com/about/company/user-consent-policy/ · **Verify by:** 2027-05-31

## 4. Procedure

### 4.0 Choose the path (all businesses)
1. Read `knowledge/brand-entity.md`, the classification (D4) and the asset audit (D2).
2. Fill `templates/platform-decision-record.md`: capability list, options, cost, founder effort, what is kept. Decision point: does the founder need a site now? If no, take the **no-website path** (4.1). If a site exists and works, keep it and take the hosted or custom path that matches it (R11: do not rebuild without a recorded reason). If a site is needed from zero, prefer the hosted path unless a developer or builder with tests exists.
3. Founder approves the record (DEC row).

### 4.1 No-website path
1. Make sure the truth file (M05) and the official profile list (M07-R03) exist.
2. For each channel (marketplace store, social profile, messaging auto-reply, directory listing), copy the approved description, contact path and policies from the truth file; one primary action (R05) per channel.
3. Create a link page or a one-page site only when a trigger in `templates/no-website-path-card.md` fires.
4. Review the path every 90 days.

### 4.2 Hosted-platform path
1. Create a staging or unpublished copy; check that it is not indexed (R03). If the platform cannot do this, keep the store password-protected until launch.
2. Fill `templates/page-intent-map.md` (R04) and `templates/business-facts-data-file.md` (R12). Enter products with the catalog fields in `templates/product-data-fields.md`.
3. Set titles and descriptions (M07), structured data (R13, R16, R17) through the platform's theme or an app that outputs valid markup; validate sample pages.
4. Configure policies pages (R19), consent tool (R23), analytics events (M03, RI04).
5. Build and test forms (`templates/form-test-record.md`), checkout and order notification end to end with a real test order and refund.
6. Connect the product feed (R18) and check diagnostics.
7. Fill `templates/release-checklist.md` before each publish; keep it as the evidence.
8. After launch: live check (fetch URLs, record timestamp), Search Console and Bing verification (M07), baseline readings (R20).

### 4.3 Custom-code path
1. Create the data file (`templates/business-facts-data-file.md` shape) first; commit it.
2. Build with environment gating (R03, RI03): preview default.
3. Generate structured data, summary file, sitemap, footer and feeds from the data file (RI01).
4. Write guard tests (R15, RI02) before the first page; run them in the release gate.
5. Forms: build honest forms (R07); add signed delivery (R08) and test end to end.
6. Consent: implement RI05 and the disclosure test.
7. Release path: pull request, tests green, independent review (M02), founder approval, merge pinned to the approved version, live check (skills: `../../skills/pinned-merge-release/SKILL.md`, `../../skills/live-check/SKILL.md`, `../../skills/verify-commit-contents/SKILL.md`, `../../skills/ci-cost-control/SKILL.md`).

### 4.4 Migration (when a platform change is decided)
1. Fill `templates/migration-runbook.md`. Export DNS; check DNSSEC; list every old URL (from sitemap, analytics landing pages, backlinks export) and map each to a new URL.
2. Build and test on the non-production copy; test every redirect.
3. Schedule the cutover on a weekday morning with the founder reachable; keep the old platform running until the post-launch checklist passes.
4. Cut over; run the checklist; watch rankings, errors and conversions for 72 hours (M04 guard).
5. Rollback trigger: any checklist item failing for 4 hours with no fix. Execute the rollback from the runbook.

### 4.5 Every release (all paths)
Run `templates/release-checklist.md`. For a change to titles, copy or structure, a change brief exists first (M04). Claims check (M05-R02). Live check after publishing.

## 5. Templates and prompts

Templates (in `templates/`): `platform-decision-record.md`, `migration-runbook.md`, `release-checklist.md`, `form-test-record.md`, `design-tokens.md`, `page-intent-map.md`, `business-facts-data-file.md`, `product-data-fields.md`, `no-website-path-card.md`.

Prompts (in `prompts/`): `platform-comparison.md`, `release-gate-review.md`, `form-end-to-end-test.md`, `structured-data-audit.md`, `accessibility-check.md`.

## 6. Reference implementations

| ID | Capability | Use here |
|---|---|---|
| [RI01 truth-file-to-schema](../../reference-implementations/RI01-truth-file-to-schema/SPEC.md) | One facts file generates structured data, summary file, sitemap | R12, R13 |
| [RI02 built-output-guard-tests](../../reference-implementations/RI02-built-output-guard-tests/SPEC.md) | Tests on built output | R15 and M05 claim tests |
| [RI03 environment-gated-indexing](../../reference-implementations/RI03-environment-gated-indexing/SPEC.md) | Preview default, production switch | R03 |
| [RI04 conversion-event-layer](../../reference-implementations/RI04-conversion-event-layer/SPEC.md) | Labelled events for actions and purchases (see M03) | R05 |
| [RI05 consent-by-region](../../reference-implementations/RI05-consent-by-region/SPEC.md) | Consent defaults and tag gating | R23 |
| [RI06 honest-form-signed-delivery](../../reference-implementations/RI06-honest-form-signed-delivery/SPEC.md) | Honest form and signed delivery | R07, R08 |

Skills: [live-check](../../skills/live-check/SKILL.md), [pinned-merge-release](../../skills/pinned-merge-release/SKILL.md), [verify-commit-contents](../../skills/verify-commit-contents/SKILL.md), [ci-cost-control](../../skills/ci-cost-control/SKILL.md), [build-from-founder-spec](../../skills/build-from-founder-spec/SKILL.md), [change-impact-brief](../../skills/change-impact-brief/SKILL.md), [approval-preview](../../skills/approval-preview/SKILL.md).

## 7. Worked example

- `examples/kestrel-hosted-store-launch.md` — *Synthetic example:* from-zero store on a hosted platform: decision, data sheet, release checklist, feed.
- `examples/harbor-lane-form-test.md` — *Synthetic example:* an established service site finds a form that never delivered.

## 8. Failure modes and anti-patterns

| Failure | Early detection | Fix |
|---|---|---|
| A feature is built and not switched on (a form with no destination) | Form test record has no destination id; zero submissions for 14 days | Switch on or remove; test end to end on production |
| Preview or staging gets indexed | Search for the preview hostname; header fetch | R03; request removal |
| Structured data contains a rating the business made up | Guard test | Remove; log a rule decision |
| Feed and page prices differ | Feed diagnostics | Generate both from one catalog source |
| A rename changes five surfaces unexpectedly | Built-output diff after a rename | Read the built output; add a test |
| Hard-coded counts in tests break on every page | Tests fail after adding a page | Derive counts from the data file |
| Cookie banner covers the hero or call button on mobile | Mobile screenshot of first view | Move or remove (M05-R06) |
| Rebuild chosen without a comparison | No decision record | Fill R01 now |
| Accessibility checked once, never re-run | Report older than the last template change | Re-run after each template change |
| Out-of-stock and discontinued products in the sitemap | Sitemap check | R21 |

## 9. Metrics

| Metric | How | Frequency | Result |
|---|---|---|---|
| Form delivery rate | test submissions delivered / made; real submissions vs destination records | Each release; monthly | 100% |
| Structured-data errors | validator on sample pages or Search Console enhancement reports | Monthly | 0 errors |
| Feed item errors (stores) | Merchant Center diagnostics export | Weekly then monthly | 0 or listed |
| Core Web Vitals (mobile) | named tool, three pages | Quarterly and after template change | "good" thresholds from web.dev, or a recorded plan |
| Accessibility violations | automated check on key pages | After template change | 0 critical; list of the rest |
| Guard test pass | test report | Each release | 0 failed, 0 skipped |
| Indexed non-production URLs | search for hostnames | Monthly | 0 |

## 10. Done criteria

### P1
- [ ] **M06-P1-01** Path decision recorded: `no-website`, `hosted-platform` or `custom-code`, with a platform decision record (capability comparison, rejected options and why) and a founder decision row. *Evidence:* approval
- [ ] **M06-P1-02** Every non-production site, preview, staging store or password-protected copy returns noindex and a robots disallow (or is access-protected), checked by fetching its URL and reading the response. *Evidence:* live-check
- [ ] **M06-P1-03** One data file (or catalog export) is the source of business facts and product facts; structured data on the home page and on 3 sample product or service pages is generated from it, and the structured data test shows 0 errors on those pages. *Evidence:* test-report
- [ ] **M06-P1-04** Structured data contains no rating, review, address, credential or offer property that is not backed by the truth file; a test or checklist confirms it. *Evidence:* test-report
- [ ] **M06-P1-05** Every form (contact, order enquiry, newsletter, quote) has a form test record showing an end-to-end test on the production site: submission made, record found at the destination, notification received, failure state shown honestly. *Evidence:* export
- [ ] **M06-P1-06** Guard tests (titles and descriptions length and uniqueness, one H1, canonical, structured data parse, no fake ratings, preview noindex, sitemap contents) run before each release; last run shows 0 failed, 0 skipped. Hosted-platform path: the release checklist twin is filled. *Evidence:* test-report
- [ ] **M06-P1-07** Page-intent map exists: one row per page, one main intent per page, no two pages with the same main intent. *Evidence:* file
- [ ] **M06-P1-08** Return policy and shipping policy pages exist, match the truth file, and (for stores) match the product feed and structured data fields. *Evidence:* live-check
- [ ] **M06-P1-09** Tags and cookies on the live site honour the consent decision record (disclosure test passes). *Evidence:* test-report

### P2
- [ ] **M06-P2-01** Performance baseline measured on mobile for the home page and 2 key pages (largest content paint, layout shift, responsiveness) from a named tool, each with date; "not measured" rows carry a reason and fix date. *Evidence:* export
- [ ] **M06-P2-02** Accessibility baseline: automated WCAG 2.2 AA check on at least 5 key pages and 2 viewport widths with the violation count recorded, plus a keyboard walk of checkout or the main form. *Evidence:* test-report
- [ ] **M06-P2-03** Design tokens file exists, was approved by the founder on a prototype (DEC row), and no page uses colours or fonts outside it (spot check of 5 pages). *Evidence:* approval
- [ ] **M06-P2-04** Product feed (stores) is generated from the same catalog source as the pages, and the feed diagnostics show 0 item-level errors or each error is listed with a fix date. *Evidence:* export
- [ ] **M06-P2-05** Primary action is placed at fixed locations, each placement has a label sent with the event, and M03 shows counts per placement for 14 days. *Evidence:* export

### P3
- [ ] **M06-P3-01** Migration runbook (if a platform change is planned) was rehearsed on a non-production copy: DNS export, redirect map with test results, rollback tested, post-launch checklist filled. If no change is planned: n/a is recorded with the review date. *Evidence:* export
- [ ] **M06-P3-02** Built-output guard tests, structured-data parse and consent disclosure test run automatically on every change to the site. *Evidence:* test-report
- [ ] **M06-P3-03** Accessibility re-check after each major template change; last re-check is newer than the last template change. *Evidence:* export


## 11. Dependencies, cost and effort

- **Depends on:** M01, M02 (release path, review), M03 (event layer, readings), M05 (facts, claims, consent).
- **Used by:** M07 (titles, schema), M09 (landing pages), M12 (form destination), M14 (landing pages, tracking).
- **Cost:** hosted path: platform plan and apps (amount unknown until the founder chooses; apps enter only through M16 tool value tests). Custom path: free tooling (Node test runner) plus hosting (many static hosts have free tiers: verify current terms before choosing).
- **Effort:** no-website path 1 hour; hosted store from zero 2 to 4 days of AI work plus founder product input; custom-code 3 to 6 days; migration 1 to 2 days plus 72-hour watch.

## 12. Adapters

See `../../adapters/site/README.md` (store builders, page builders, static or framework sites, no-website). Capability checklist the adapters answer: titles and descriptions editable per page; structured data injectable and valid; robots and sitemap controllable; redirects settable; unindexed staging; product export and feed; consent tool with regional defaults; form destination with a record id; order and customer export; accessibility of the theme; analytics event hooks.

## 13. Review date

Re-verify every `[EXT]` rule and its source by **2027-05-31**. Structured-data documentation and Merchant Center policies change often: re-read the Product, Merchant listing and Merchant Center pages at each major catalog change.
