# M07 — Search, entity and AI-answer visibility

> **Applies to:** every business with an online presence (site, store, marketplace listings, profiles) · **Default levels:** P1 verification, titles, entity, query map; P2 vocabulary and AI-answer panel; P3 gated scale · **Depends on:** M01, M03, M04, M05, M06 · **Framework version:** 1.0.0

## 1. Purpose

Make the business findable and correctly described: by people searching in their own words, by search engines that must understand which entity the business is, and by AI assistants that answer questions with a few named brands. The module also stops the two usual wastes: pages built for searches nobody makes, and promotion of lines that lose money.

Scope: titles and descriptions, vocabulary registers, the page-to-query map with a margin gate, entity signals (`sameAs`, brand-name collisions), Bing, generative-engine visibility (GEO) and AI-assistant listings, and a measurement panel for AI answers. Structured data and technical checks are in M06; facts and claims in M05; local profiles in M08.

## 2. When it applies

| Situation | What to do |
|---|---|
| **Business with a site or store** | Full module. |
| **No website (M06 no-website path)** | Apply the entity parts: official profile list, brand-name collision check, AI listings and marketplace listing titles (the "title" rules apply to listing titles). Skip Search Console and sitemap items until a site exists. |
| **From zero** | Choose a distinctive brand name before anything is public (R04). Build the page-to-query map with the page-intent map (M06) so the first version has one main query per page. Verify Search Console and Bing at launch (R12, R17). No data exists, so every phrase is tagged `hypothesis`. |
| **Existing business** | Read Search Console for 3 months first (R09). Fix titles on the pages with impressions and no clicks, correct entity facts (M05), then build the map. |
| **Local service / service-area** | Local intent and profiles are in M08. Titles name the service term and the primary market. |
| **E-commerce** | Category and product titles in the shopper's words; feeds and listings (R18); product pages need unique content (R20). |
| **B2B / SaaS** | Query map by problem and use case; comparison and integration pages only with measured demand and unique substance. |
| **Constraint = demand** | This module is the first lever: fix titles, entity and findability before paid spend. |
| **Constraint = capacity or inventory** | Apply the margin gate in R06: promote only lines with margin and stock. |
| **Constraint = founder attention** | Titles, `sameAs`, verification and the monthly panel are one-time or monthly tasks; skip programmatic ideas. |

## 3. Rules

### M07-R01 — Generate an AI-answer summary file from the data file, allow AI crawlers, write answer-first definitions
`[D-IMPLEMENTED]` Serve a plain-text summary file for AI systems (commonly `llms.txt`) generated from the one data file (M06-R12): a one-paragraph description of the entity, key pages with links, what the business offers, policies, contact, and an "accuracy notes" block that repeats the never-say limits. Allow the search and AI crawlers you want in the robots file (R16 decides which). Write definitions and FAQs answer-first (the answer in the first sentence, qualifiers after) and use the full brand name in headings where look-alike names exist. Treat the file as an optional convenience, not a ranking factor. Keep it consistent with structured data.
- **Why:** A short, consistent, machine-readable description lowers the chance that an AI system quotes outdated or look-alike facts; it costs almost nothing once the data file exists.
- **Evidence:** Source business (a local mobile service business, 2026): the file was generated from the data file and robots allowed ten named crawlers (all returned success when fetched); no AI referral traffic was ever measured, so impact is unproven. Built and used; no outcome measured.

### M07-R02 — Claim free AI-assistant and map-app business listings early, from approved facts only
`[D-OBSERVED]` Check eligibility on the official pages for each assistant or map-app business listing programme (see R19), claim every free listing the business qualifies for, verify ownership as the programme requires (for example a DNS record or account sign-in), fill the profile from the truth file only, and record each listing in the AI listing claim record. Claim early, because assistants may already quote a duplicate or outdated listing. Remove temporary verification records after approval.
- **Why:** An unclaimed listing is a source the business does not control, and outdated facts in it reach customers through assistants.
- **Evidence:** Source business (a local mobile service business, 2026): two listings were found and claimed through ownership verification; the one carrying an outdated address was the one the assistant used, with 24 to 31 mentions a week reported in the listing's own insights; edits stayed locked behind an identity check that the founder had not yet completed, so the fix lagged the claim. Insights were not independently verified.

### M07-R03 — `sameAs` for every official profile
`[HYP]` Add every official profile of the business (social profiles, marketplace stores, video channel, business profiles, an encyclopaedic entry only if one genuinely exists) to the `sameAs` property of the organization structured data node (M06-R17) and to the official profile list in the truth file. Use only profiles the business owns. Keep the list identical on the site, in structured data, and in the summary file.
- **Why:** `sameAs` is a documented schema.org property for linking an entity to its other identities; it is cheap and plausibly helps entity matching, but no result is shown at the source business.
- **Test it:** Metric: brand-query impressions and average position in Search Console, plus the brand-query AI panel result (R11, "who is <brand>?" accuracy score). Baseline: 28 days before. Window: 8 weeks after the change goes live. Pass rule: brand-query position improves by at least 1 place or accuracy score rises by at least 1 point of 5, with no drop in other brand-query metrics; otherwise inconclusive. Run through a change brief (M04).

### M07-R04 — A distinctive, collision-checked brand name; make the home page the clear brand result
`[D-OBSERVED]` Before choosing or relaunching a name, search it with and without spaces, check what else it means (words, abbreviations, other businesses, products), check handles and domains, and record the result in the brand collision check. If the name collides, add a qualifier used consistently (full name in headings and in titles). Make the home page the page that ranks for the brand query: brand name in the home title, no other page optimised for it.
- **Why:** A weak or shared name spreads the brand query across unrelated pages and gives assistants several identities to mix up.
- **Evidence:** Source business (a local mobile service business, 2026): the brand query had 70 impressions, an average position of 7.8 and 0 clicks over three months, spread across six pages (including a policy page); a short form of the name collided with other meanings; no fix was made ("watch only") and swings in the tracked position were logged as noise.

### M07-R05 — Titles and descriptions in the buyer's words for the main intent
`[D-IMPLEMENTED]` For each indexable page, write the title and meta description from the buyer's main query (product type plus key attribute plus gender or fit for stores; service term plus primary market for local services; problem or use case for B2B), put the main phrase first, add the brand last, keep within your length limits and keep every title unique. Do not use internal names. Every title change is a change brief with an estimated effect labelled "estimate" (M04). Check with the guard tests (M06-R15).
- **Why:** Titles are the strongest on-page signal and the text people read in results; internal names match no query.
- **Evidence:** Source business (a local mobile service business, 2026): five rounds of title, H1 and description rewrites went live in a month, each with an estimated click range labelled as estimate; none had an attributable result yet when the audit closed; aggregate impressions rose while queries naming the primary market still had 0 clicks.

### M07-R06 — Page-to-query map: one main query per page, with demand and margin gates
`[HYP]` Keep a map with one row per page: owner page, its one main query, demand from your own data (3-month impressions or "not measurable: reason"), the margin or priority of what the page sells, and a gate decision. Flag pages that target two queries. Build or promote a new page only if it passes: demand gate (own data shows demand, or the founder accepts a labelled experiment), uniqueness gate (substance no other page has), margin gate (the offer pays above the contribution floor from M15/M16 and is in stock or has capacity). Do not promote low-margin lines, even if demand exists.
- **Why:** Without a map, pages compete with each other and effort goes to lines that lose money.
- **Test it:** Metric: clicks and qualified conversions (orders or leads) per page for each promoted page against its baseline, plus contribution per order. Window: 8 weeks after the page is indexed. Pass rule: at least 1 conversion per promoted page and contribution per order at or above the floor; fail if impressions stay under 30 and no conversion. Run through a change brief (M04). Source business evidence: the map was built and its first pick held by the margin gate because that service paid below the labour floor; the second pick was drafted and approved, then frozen; no result exists.

### M07-R07 — Vocabulary in three registers, each phrase tagged measured or hypothesis
`[D-IMPLEMENTED]` Build the vocabulary map in three registers: **expert** (technical and trade terms), **everyday** (how customers talk), **problem or occasion** (symptoms, uses, events). Keep accurate technical names; never merge two distinct products or procedures under one word; match language to the channel. Tag each phrase `measured` (seen in Search Console, site search, inquiries, customer messages or sales) or `hypothesis`. Judge success by qualified leads and profitable sales, not traffic. Do not chase high-volume terms that are off-strategy.
- **Why:** Different buyers search in different registers, and untagged guesses get treated as facts.
- **Evidence:** Source business (a local mobile service business, 2026): the map and tags were applied to page copy; a keyword tool reported volume 0 (below its floor) for 8 of 10 tracked local terms, which shows that tool volumes are unreliable at small scale; a high-volume general term was deliberately not targeted because it was off-strategy. No outcome measured.

### M07-R08 — Bing Webmaster Tools from day one
`[HYP]` Verify the site in Bing Webmaster Tools at launch (import from Search Console if offered), submit the sitemap, check indexing, and claim the Bing business listing if M08 applies. Re-check Bing's description of the business once a quarter.
- **Why:** Bing data feeds Bing results and some assistants; at the source business Bing showed wrong citations and a wrong locality and quoted an old address in an AI answer.
- **Test it:** Metric: number of pages indexed in Bing and Bing impressions for brand and category queries. Baseline: at verification. Window: 6 weeks. Pass rule: indexed pages at least 80% of sitemap URLs and the Bing description of the business matches the truth file; otherwise inconclusive. Run through a change brief (M04). Source business evidence: the import was planned and never done.

### M07-R09 — Check demand in your own data before building pages
`[D-OBSERVED]` Before building any page type (location, comparison, "best X for Y", category extension), read your own search data for the last 3 months for the queries it would target and write the result in a demand check record. If there are fewer than 30 impressions in 3 months and no founder-supplied unique substance, do not build. Record a revisit trigger (a number and a date).
- **Why:** External volume tools overstate or understate small markets; your own data says whether anyone searches for what you would build.
- **Evidence:** Source business (a local mobile service business, 2026): service queries naming the primary city had 47 impressions and 0 clicks in 3 months, and eight other towns together had 10 impressions and 0 clicks; the data stopped planned location pages; the keyword tool showed 0 volume for 8 of 10 tracked terms.

### M07-R10 — AI-answer mentions without visits are a small signal
`[D-OBSERVED]` Do not treat mentions in AI answers as visits or sales. Record mentions, profile views, website clicks and attributed leads or orders separately. Make decisions on the attributed numbers; report mentions as awareness only.
- **Why:** Mentions can be high while visits stay near zero, and mixing the two produces false wins.
- **Evidence:** Source business (a local mobile service business, 2026): a claimed assistant listing showed 31 mentions in 7 days, 0 profile views and 1 website click; the CRM showed 2 AI-sourced leads in the month before the listing was claimed, 1 of which converted.

### M07-R11 — Measurement panel for AI answers: fixed prompts, fixed engines, monthly, logged
`[HYP]` Run a fixed panel of 8 to 12 buyer questions across the engines your buyers use (at least one chat assistant, one answer engine with citations and Google's AI features) once a month, using the same wording. For each run, log: engine, prompt, date, whether the brand is mentioned, position in the answer, cited URL, accuracy against the truth file (0 to 5), competitors named. Never write an estimate where the run was not done: write `not-measured` with the reason. Use the panel to find wrong facts (fix at the source, M05) and absent mentions (improve entity signals and content).
- **Why:** The only AI-visibility data at the source business came from one listing dashboard; the planned monthly panel was never run, so GEO tactics were never measured.
- **Test it:** Metric: share of panel prompts in which the brand is mentioned accurately (accuracy 4 or 5). Baseline: first monthly run. Window: 3 monthly runs after the first. Pass rule: the metric is recorded in 3 of 3 runs, every wrong-fact finding has a fix owner, and at least one decision in the ledger cites the panel; improvement is reported but not required to pass. Run through a change brief (M04) when a tactic is tested.

### M07-R12 — Verify Search Console, submit sitemaps, and read the index report
`[EXT]` Verify the production domain as a domain property in Google Search Console, submit the sitemap, and read the page indexing and performance reports at the cadence in section 9. Record the verification method and the date. Treat "discovered, not indexed" and "crawled, not indexed" as signals about quality or duplication, not as errors to fix by resubmitting.
- **Why:** The reports are the only first-party record of queries, impressions and indexing, and they are free.
- **Source:** Google Search Console Help, https://support.google.com/webmasters ; Google Search Central, "Build and submit a sitemap" https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap · **Verify by:** 2027-05-31

### M07-R13 — Title links and snippets: write for people, expect rewriting
`[EXT]` Write one title and one description per page that describe that page accurately; keep titles concise; avoid keyword stuffing and repeated boilerplate; expect the search engine to rewrite titles or snippets when it judges another text fits the query better, and compare the displayed result with your title once a quarter for top pages.
- **Why:** The documentation states that titles and snippets are generated from page content and may differ from the tags, so quality and accuracy matter more than length games.
- **Source:** Google Search Central, "Influence your title links in search results" https://developers.google.com/search/docs/appearance/title-link ; "Control your snippets in search results" https://developers.google.com/search/docs/appearance/snippet · **Verify by:** 2027-05-31

### M07-R14 — Do not scale thin, doorway or auto-generated pages
`[EXT]` Do not create large numbers of pages whose main purpose is to rank for query variations (a page for every city, colour, size, "best X for Y", or AI-generated pages with little unique value). A page needs measured demand (R09) and unique substance. If a template generates pages, gate it (P3 criterion).
- **Why:** The spam policies list doorway abuse, scaled content abuse and thin affiliate content as violations that can lower or remove a site's visibility.
- **Source:** Google Search Central, "Spam policies for Google web search" https://developers.google.com/search/docs/essentials/spam-policies · **Verify by:** 2027-05-31

### M07-R15 — Google AI features: no special markup; eligibility is ordinary search eligibility
`[EXT]` For AI Overviews and AI Mode in Google Search, follow the current documentation: pages must be indexed and eligible to show a snippet; no special structured data or file is required; keep content accessible to Googlebot; use the existing preview controls if you need to limit snippets; measure traffic in Search Console where the documentation says it is reported. Re-read the page at each verify date.
- **Why:** Tactics sold as "AI optimisation" often have no documented effect; the documentation says what is and is not needed.
- **Source:** Google Search Central, "AI features and your website" https://developers.google.com/search/docs/appearance/ai-features · **Verify by:** 2027-05-31

### M07-R16 — Decide each crawler explicitly in the robots file
`[EXT]` For each search and AI crawler (Googlebot, Bingbot, and the documented crawlers of AI providers), decide allow or disallow, write the decision with its reason in `knowledge/` and implement it in the robots file. Distinguish crawlers used for search results or answers from those used to collect model training data, using each provider's documentation. Re-check the provider pages at each verify date; user agents and purposes change.
- **Why:** A blanket allow or block is a business decision; being absent from an assistant's index because of an unintended block loses mentions.
- **Source:** Google Search Central, "Google's common crawlers" https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers ; OpenAI, "Overview of OpenAI crawlers" https://platform.openai.com/docs/bots ; Anthropic, crawler documentation (find the current page on the publisher's help centre) ; Bing Webmaster Guidelines · **Verify by:** 2027-05-31

### M07-R17 — Bing Webmaster Tools and IndexNow
`[EXT]` Verify in Bing Webmaster Tools, submit the sitemap, and consider IndexNow (a ping protocol supported by Bing and some other engines) so that changed and removed URLs are reported at once; on hosted platforms, check whether the platform already sends it before adding a plugin.
- **Why:** Bing and engines that use its index get changes faster, and the tools show Bing's own view of the business.
- **Source:** Bing Webmaster Tools, https://www.bing.com/webmasters/about ; IndexNow documentation, https://www.indexnow.org/documentation · **Verify by:** 2027-05-31

### M07-R18 — Free shopping listings and Merchant Center for stores
`[EXT]` For stores, set up a Merchant Center account from the verified store, confirm eligibility for free listings in the markets you ship to, submit the feed (M06-R18), claim the website, set shipping and return policies in the account, and review diagnostics weekly at first. Free listings and ads use the same product data; keep the feed and the page identical.
- **Why:** Product listings reach shoppers outside classic results; mismatches cause disapprovals.
- **Source:** Google Merchant Center Help, https://support.google.com/merchants ; Google Search Central, "Merchant listing structured data" https://developers.google.com/search/docs/appearance/structured-data/merchant-listing · **Verify by:** 2027-05-31

### M07-R19 — AI-shopping, assistant and map-app listing programmes: read the current eligibility pages
`[EXT]` For each assistant or app with a business-listing or product-feed programme (chat assistants, answer engines, map apps, Apple Business Connect, Bing Places), read the publisher's current eligibility and verification pages before claiming; record eligibility, the verification method, the account that owns it and the date read. Programme names, regions and eligibility change quickly; do not rely on this file for them.
- **Why:** These programmes launch and change faster than any method document; the first claim is cheap, the wrong claim is hard to reverse.
- **Source:** Apple Business Connect, https://businessconnect.apple.com/ ; Bing Places for Business, https://www.bingplaces.com/ ; OpenAI help centre pages on business listings and product feeds in its assistant (publisher OpenAI; locate the current page on its help site) · **Verify by:** 2027-05-31

### M07-R20 — Product and category pages need unique, helpful content
`[EXT]` Write product descriptions from your own facts (fit, fibre, use, care, sizing measured on your own garments); do not paste manufacturer or competitor text; add size guides and answers to real pre-sale questions; keep the page useful to a person who arrived from search, and do not publish claims outside the register (M05).
- **Why:** Duplicated product text gives search engines no reason to prefer your page; people-first guidance is the documented standard.
- **Source:** Google Search Central, "Creating helpful, reliable, people-first content" https://developers.google.com/search/docs/fundamentals/creating-helpful-content · **Verify by:** 2027-05-31

## 4. Procedure

1. **Verify and connect (P1).** Verify Search Console (domain property) and Bing Webmaster Tools; submit the sitemap to both; record method and date; add the verification evidence to EVIDENCE.md (R12, R17). No site yet: record "after launch" with the trigger.
2. **Read your own data.** Export 3 months of queries and pages from Search Console (and Bing). From zero: `not-measured: no data yet`. Write the demand-check record (R09).
3. **Brand check.** Fill `templates/brand-collision-check.md` (R04). Decision point: if the name collides, choose the qualifier and apply it everywhere; if the business is already live, record the plan and do not rename without a founder decision.
4. **Entity pass.** Complete the official profile list and `sameAs` (R03), the AI listing claim record (R02, R19), and the crawler decision table (R16). Compare every public description with the truth file (M05).
5. **Titles and descriptions.** Fill `templates/titles-and-descriptions-sheet.md` with `prompts/title-rewrite.md`. Start with pages that have impressions and no clicks, then the top pages by margin. One change brief per batch (M04).
6. **Vocabulary map.** Build `templates/vocabulary-map.md` with `prompts/vocabulary-builder.md`; tag each phrase `measured` or `hypothesis`.
7. **Page-to-query map.** Build `templates/page-to-query-map.md` with `prompts/query-map-builder.md`. Apply the three gates (R06). Decision point: a failed gate means "do not build", recorded with the revisit trigger.
8. **AI summary file and answer-first content.** Generate the summary file from the data file (R01); rewrite the top FAQs answer-first.
9. **AI-answer panel (P2).** Fill the prompt list in `templates/ai-answer-panel.md`; run monthly with `prompts/ai-answer-panel-run.md`; log results; fix wrong facts at the source.
10. **Stores.** Set up Merchant Center and the feed (R18, M06-R18); write unique product text (R20).
11. **Measure.** Weekly search monitor (`../../skills/search-monitor/SKILL.md`): clicks, impressions, position for brand, main queries and money pages; compare with the change brief windows (M04). Never read a window early.
12. **Scale gate (P3).** Any template that generates pages passes the gate record in `templates/demand-check-record.md` (demand, uniqueness, margin) before the first page is published (R14).

## 5. Templates and prompts

Templates (in `templates/`): `titles-and-descriptions-sheet.md`, `page-to-query-map.md`, `vocabulary-map.md`, `brand-collision-check.md`, `entity-and-sameas-checklist.md`, `ai-listing-claim-record.md`, `ai-answer-panel.md`, `llms-txt-template.md`, `search-setup-record.md`, `demand-check-record.md`.

Prompts (in `prompts/`): `title-rewrite.md`, `vocabulary-builder.md`, `query-map-builder.md`, `ai-answer-panel-run.md`, `entity-consistency-audit.md`.

## 6. Reference implementations

| ID | Capability | Use here |
|---|---|---|
| [RI01 truth-file-to-schema](../../reference-implementations/RI01-truth-file-to-schema/SPEC.md) | One facts file generates structured data and the summary file | R01, R03 |
| [RI02 built-output-guard-tests](../../reference-implementations/RI02-built-output-guard-tests/SPEC.md) | Test titles, descriptions, canonicals, sitemap | R05, R13 |
| [RI03 environment-gated-indexing](../../reference-implementations/RI03-environment-gated-indexing/SPEC.md) | Preview never indexed; production indexable | R12, R16 |
| [RI05 consent-by-region](../../reference-implementations/RI05-consent-by-region/SPEC.md) | Consent defaults (affects what search and analytics data you get) | measurement caveats |

Skills: [search-monitor](../../skills/search-monitor/SKILL.md), [change-impact-brief](../../skills/change-impact-brief/SKILL.md), [claims-check](../../skills/claims-check/SKILL.md), [deep-research-loop](../../skills/deep-research-loop/SKILL.md).

## 7. Worked example

- `examples/kestrel-page-to-query-map.md` — *Synthetic example:* a from-zero apparel brand builds titles, a vocabulary map and a page-to-query map with a margin gate.
- `examples/ledgerline-ai-answer-panel.md` — *Synthetic example:* a B2B software company runs its first AI-answer panel and finds a wrong fact.

## 8. Failure modes and anti-patterns

| Failure | Early detection | Fix |
|---|---|---|
| A planned measurement is written as a recurring task but never produces data (weekly row says "not available" for weeks) | Panel log has no run in the last 35 days | Run manually; record `not-measured` honestly; assign an owner |
| A one-line entity fix (the profile URL for `sameAs`) waits weeks on one founder step | Open question older than 14 days | Put it on a founder decision card with a default |
| Page built for a service that loses money | Margin gate column empty | Hold; revisit after repricing (M16) |
| City or product-variant pages built from a creator's advice without a data check | Demand-check record missing | R09; delete or noindex |
| Titles rewritten in many pages at once | Several live briefs on one asset | One change per page; windows must not overlap (M04) |
| Keyword tool volume treated as demand | Query appears in tool, not in own data | Use own data |
| Brand query spread over many pages | Search Console page report for the brand query | Home title and internal links point to the home page |
| AI mentions reported as wins | Report mixes mentions and visits | Separate metrics (R10) |
| Old address quoted by an assistant | Panel accuracy score low | Fix the listing at its source (M05, M08) |

## 9. Metrics

| Metric | Source | Frequency | Result |
|---|---|---|---|
| Clicks, impressions, average position: brand, main queries, money pages | Search Console, Bing | weekly read, monthly summary | Compare with change brief baseline; judge only after the window |
| Pages indexed vs sitemap | Search Console, Bing | monthly | at least 90% of intended pages |
| Brand query: pages ranking, position | Search Console | monthly | home page is the main result |
| Titles with unique main query | page-to-query map | on change | 100% |
| AI-answer panel: share mentioned accurately | panel log | monthly | recorded each month; trend over 3 to 6 runs |
| Conversions from organic landing pages | M03 | monthly | per page, not sitewide |
| Contribution per organic order (stores) | M16 | quarterly | at or above floor |

## 10. Done criteria

### P1
- [ ] **M07-P1-01** Search Console is verified for the production domain and Bing Webmaster Tools is verified (or import done), with the sitemap submitted to both; proof is an export or screenshot of each property page showing the verified state and the sitemap status. *Evidence:* export
- [ ] **M07-P1-02** Every indexable page has a title and description written from the titles-and-descriptions sheet using the buyer's main query; sheet row count equals indexable page count. *Evidence:* file
- [ ] **M07-P1-03** `sameAs` lists every official profile in the truth file (or the file lists none exist), and a structured data test shows the values on the home page. *Evidence:* test-report
- [ ] **M07-P1-04** Page-to-query map exists with one main query per page, a demand column from own data (or "not measured: reason"), and a margin or priority gate column filled for every new page. *Evidence:* file
- [ ] **M07-P1-05** Brand-name collision check recorded (search results for the brand name, what else appears, the home page position), with the result and next step. *Evidence:* file
- [ ] **M07-P1-06** Crawler access check recorded: robots file allows the search crawlers and states the business's decision on each AI crawler; the check was made by fetching the robots file. *Evidence:* live-check
- [ ] **M07-P1-07** Claim-free AI-assistant and map-app business listings have been checked for eligibility, claimed where eligible from approved facts only, and the result (claimed, ineligible with reason, or declined by the founder) is recorded. *Evidence:* file

### P2
- [ ] **M07-P2-01** Vocabulary map exists with the three registers (expert, everyday, problem or occasion); every phrase is tagged `measured` or `hypothesis`, and the share tagged `measured` is stated. *Evidence:* file
- [ ] **M07-P2-02** AI-answer measurement panel (fixed prompts and engines) has run at least 3 times, one per month, with results logged (mentioned yes/no, cited URL, accuracy, date). *Evidence:* export
- [ ] **M07-P2-03** For every changed title or page, a change brief with baseline and window exists (M04) and at least one read-back is complete. *Evidence:* read-back
- [ ] **M07-P2-04** Product feed or free listings status (stores) checked in Merchant Center or equivalent; listing and structured data match the page. *Evidence:* export
- [ ] **M07-P2-05** Demand check recorded for each planned new page type before it was built (own search data or "not measurable: reason"). *Evidence:* file

### P3
- [ ] **M07-P3-01** Programmatic or templated pages (if any exist) are published only behind a demand data gate and a uniqueness gate; each template has a gate record; if none exist, n/a is recorded. *Evidence:* file
- [ ] **M07-P3-02** AI-answer panel has 6 monthly runs and a trend table; decisions taken from it are in the ledger. *Evidence:* export
- [ ] **M07-P3-03** Search monitor routine runs weekly and records a rank-and-conversion guard result (M04). *Evidence:* export


## 11. Dependencies, cost and effort

- **Depends on:** M01, M03 (landing-page conversions, readings), M04 (every title change is a brief), M05 (facts, claims), M06 (structured data, previews, sitemap), M15/M16 (margin floor).
- **Cost:** all rules use free tools (Search Console, Bing Webmaster Tools, manual panel). Paid rank trackers or AI-visibility suites only through a tool value test (M16); at the source business a paid suite's AI visibility add-on returned "not available" in every weekly row.
- **Effort:** P1 about 6 to 10 hours of AI work and 2 founder confirmations; P2 monthly 1 hour for the panel, 2 hours for the vocabulary map once; P3 per template.

## 12. Adapters

See `../../adapters/site/README.md` (titles, structured data, robots, sitemap per platform), `../../adapters/analytics/README.md` (search data and landing-page conversion), `../../adapters/marketplaces/README.md` (listing titles). Capabilities needed: per-page title and description control; robots and sitemap control; structured data; a way to export search query and page data; a way to claim business listings.

## 13. Review date

Re-verify every `[EXT]` rule and source by **2027-05-31**. AI listing programmes, AI crawler names and AI search documentation change quickly: re-read R15, R16 and R19 sources every quarter.
