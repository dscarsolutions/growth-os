# M08 — Local presence

> **Applies to:** conditional: a business with a physical location customers visit, or a service area customers are served in; online-only brands switch it off (see section 2) · **Default levels:** P1 if active, P2 citations and reviews, P3 tools only through a value test · **Depends on:** M01, M03, M05, M07 · **Framework version:** 1.0.0

## 1. Purpose

Make sure that people who search for a nearby business, and the maps and assistants that answer them, see one correct description of where the business is, where it serves and how to reach it, and that effort goes only to what has a measured effect. The module also holds the guardrails that stop common local-SEO traps: thin city pages, copied competitor categories, automated profile posts with no evidence of value, and tools paid for with no result.

## 2. When it applies

This module is **conditional**. At discovery (D5) the AI records one of three outcomes in `plan/activation.md` with the reason:

| Outcome | When | What it means |
|---|---|---|
| **On: location or service area** | The business has a storefront, studio, office or showroom that customers visit, or it travels to customers within an area (local service, service-area, mobile business, local professional service, a restaurant or salon, a store with a showroom) | Run the whole module. |
| **On: pop-up and stockist path** | An online-only brand that also sells at pop-ups, markets, events or through retail stockists | Do **not** create a business profile for a temporary or unstaffed location (R11). Run the short path in section 4.B: stockist and event pages, the stockist directory and local retail partners. |
| **Off: online-only** | The brand sells only online (store, marketplaces, social), has no location customers visit and no service area | Switch M08 off. Record: "M08 off: online-only; no physical location or service area". Make sure no public surface implies a location (surface scan, M05). Use M07 for search and entity work and M13 for marketplaces and stockists. Review the decision when the business opens a shop, runs regular pop-ups, or starts local delivery or installation services. |

Branches by stage and constraint:
- **From zero, service business:** decide the address rule (published or hidden) and the service area list before creating any profile; create profiles from the fact sheet (R02).
- **Existing business:** start with the citation audit (R03): wrong addresses and names are the first problem; profile optimisation comes after accuracy.
- **Constraint = demand:** local profiles and reviews are among the cheapest sources; measure actions from the profile's own insights (R04) before investing more.
- **Constraint = capacity (founder hours, jobs per week):** do not widen the advertised service area; keep farther areas served but not advertised (R05).
- **Constraint = cash:** use free profile tools only; any paid local-SEO tool needs a tool value test (R07, M16).
- **Constraint = founder attention:** one fact sheet and one quarterly recheck; no automated posts.

## 3. Rules

### M08-R01 — No city or neighbourhood pages without unique substance
`[D-REJECTED]` Do not create one page per city, town or neighbourhood to rank for local searches. Revisit only when a data trigger fires: a pre-written number of impressions in your own search data for a service query naming the place, and a minimum number of real jobs or customers there with your own photos and facts. Record the trigger and the review date in the demand check record (M07).
- **Why:** Pages targeted at specific places that funnel to one page are listed as doorway abuse in the spam policies, and place pages without unique material give nothing to rank.
- **Evidence:** Source business (a local mobile service business, 2026): a creator's claim that one page per city wins local search was checked against the spam policy and against the business's own data: queries naming 7 of 9 public towns had 0 impressions in 3 months, and one town's postal code had about 10 impressions a quarter. Verdict: no pilot. The revisit trigger was 30 or more impressions in 3 months for a service query naming the town and at least 2 real jobs there with the founder's own photos.
- **Do instead:** Put the service area list on the contact and service pages, in the business profile and in structured data (`areaServed`, never an invented address); earn local relevance through reviews (M11), real local photos and posts, and a single page per service (M06-R04). Use the trigger above before any place page.

### M08-R02 — Optimise the business profile for accuracy, not by copying competitors' categories; follow a category change protocol
`[D-IMPLEMENTED]` Fill every profile field from the fact sheet: primary category, secondary categories that truly describe what the business does, services list from approved services only, hours, service area, attributes, description, photos. Do not copy a competitor's categories or a tool's suggestions without checking that each one is true. Before changing a category: (1) do it on a weekday; (2) one change at a time and nothing else that day; (3) have the proof ready (what the business does, with documents or photos); (4) write a change brief (M04); (5) watch calls, direction requests, website clicks and visibility for 72 hours and roll back if they drop sharply. Draft posts and services lists for approval; never publish on the founder's behalf without the approval record.
- **Why:** A wrong or unsupported category can suppress or trigger review of the profile, and a profile edit cannot be undone silently.
- **Evidence:** Source business (a local mobile service business, 2026): secondary categories suggested by a tool were checked twice and found already present, so nothing was saved; the primary category and the verification address stayed approval-only; two post drafts waited for approval and a services list stayed unapproved. Built and used; no outcome measured.

### M08-R03 — Citation cleanup from one canonical fact sheet; signed-out audits; check sync side effects before saving
`[D-OBSERVED]` Keep one canonical fact sheet (name, address rule, phone, hours, categories, service area, URLs). Audit the main directories, map apps and data aggregators signed out, compare each field with the sheet, and record every mismatch as an exact field and value fix with the reason. Route account claims to the founder. Recheck 2 to 4 weeks later for sync or re-crawl. Before saving any fix in a tool that mirrors a profile, check whether the save would overwrite the live profile; stop if it would.
- **Why:** Directories copy each other and public records, so a wrong fact keeps coming back; mirroring tools can silently overwrite the live profile.
- **Evidence:** Source business (a local mobile service business, 2026): seven listing sources were checked signed out and showed an old shop address, a residential postal code, the wrong lead town and a wrong locality; listings copied from state records kept republishing the old address; one proposed fix would have overwritten the live map profile and was stopped before saving. Expected effect was stated as about 0 to 1 calls a month; no result measured.

### M08-R04 — Expect small, flat profile numbers and measure from the profile's own insights
`[D-OBSERVED]` Read the business profile's call, website-click, direction and view counts monthly from its own insights and record them in `metrics/readings.csv`. Set expectations from the data, not from vendor claims: for a small local business a profile may bring a few calls a month. Do not compare to a competitor's unknown numbers. Link calls to leads in M12 where possible, and mark `not-measured` where the link is missing.
- **Why:** A small flat channel should be kept accurate and cheap, not scaled with paid tools.
- **Evidence:** Source business (a local mobile service business, 2026): the profile produced 13 calls and 13 website clicks over about five and a half months (monthly calls 0 to 4) and 450 views; October counts matched between the profile and a second tool (4 calls, 5 site visits); no profile call could be linked to a lead or job.

### M08-R05 — Public service area versus a farther "extra charge, not advertised" zone
`[D-IMPLEMENTED]` Decide two lists in the fact sheet: the **advertised service area** (places within a drive-time radius the business can serve profitably and reliably) and a **served but not advertised** zone (farther places served at an extra charge on request). Publish only the first list everywhere: site, structured data, profile, directories, ads, captions. Add a test or checklist step that fails if a farther place appears in public text. Keep the profile's service area equal to the site's.
- **Why:** Advertising far areas dilutes relevance and promises coverage the business cannot serve well; unpublished areas still allow profitable jobs.
- **Evidence:** Source business (a local mobile service business, 2026): a build test failed if a farther town appeared on any page; yet the map profile still listed 13 service areas, 6 of them farther towns the site did not advertise, and most out-of-area search impressions (about 45 impressions, 0 clicks) came from one farther, unadvertised town. The profile and site disagreed; the cause could not be proved.

### M08-R06 — Automated profile posts and AI review replies have no evidence of value; customer replies stay approval-based
`[D-OBSERVED]` Do not run automated profile posts or AI-written review replies through a local-SEO tool. Draft posts and replies and have the founder (or the delegate named in the authority matrix) approve each customer-facing reply (M10, M11). Register any automation that does publish (M18) and measure it against a keep condition.
- **Why:** Activity on a profile is assumed to help, but no result was shown, and an auto-reply speaks for the founder to a customer.
- **Evidence:** Source business (a local mobile service business, 2026): a tool published a profile post every 7 days (6 posts in the first period) and auto-replied to 7 positive reviews; profile views stayed flat at 83, 85 and 89 and interactions at 14, 16 and 12 over three readings; the founder's approval rule for customer replies was in conflict with the automation and was undecided.

### M08-R07 — Map-rank grid tracking only with a locked grid and a value test
`[D-OBSERVED]` Use map-rank grid tracking only through a tool value test (M16): fix the grid (centre point, radius, number of points), keep it locked, record keep conditions before paying, and review at the renewal date. If the grid is flat across scans, cancel and archive the history first.
- **Why:** A moving grid cannot show change, and rank tracking does not by itself produce calls.
- **Evidence:** Source business (a local mobile service business, 2026): the grid average was 19.40 at the first scan and 20.00 at the last of 10 scans; 4 of 5 tracked keywords were never in the top 20; 0 of 4 keep conditions were met in six weeks, and the tool was recommended for cancellation.

### M08-R08 — Follow the business profile guidelines for eligibility, name and address
`[EXT]` Create a business profile only if the business meets the current eligibility guidelines (in-person contact with customers during stated hours, or travel to customers in a defined service area). Use the real-world name (no keyword stuffing), a real address that is staffed during stated hours or a hidden address for service-area businesses, and never a virtual office, a mailbox or a temporary location. Do not change the name, category or address to gain rank. Re-read the guidelines at each verify date and before any change.
- **Why:** Profiles that break the guidelines are suspended, losing the channel and the reviews attached to it.
- **Source:** Google Business Profile Help, "Guidelines for representing your business on Google" https://support.google.com/business/answer/3038177 · **Verify by:** 2027-05-31

### M08-R09 — Service-area businesses: define the area, hide the address if customers do not visit
`[EXT]` A business that serves customers at their location defines a service area in its profile (places or a radius, within the limits the platform documents), hides the address if it does not serve customers at it, and does not list a storefront it does not have. Keep the service area list identical in the profile, site, structured data and directories (R05).
- **Why:** The platform's documentation treats a visible address as a promise that customers can visit; hiding it is the supported route for service-area businesses.
- **Source:** Google Business Profile Help, "Manage your service areas" and related pages (publisher Google; locate the current page from https://support.google.com/business) · **Verify by:** 2027-05-31

### M08-R10 — NAP consistency across directories, map apps and aggregators
`[EXT]` Keep name, address (or the hidden-address rule) and phone identical in format and content on the profile, site, structured data and every directory, including Apple Business Connect and Bing Places; claim those listings, fix mismatches at the source, and recheck after 2 to 4 weeks. Minor formatting variation is less important than wrong facts, so fix wrong facts first.
- **Why:** Consistent facts help search engines and assistants match listings to one entity, and wrong facts mislead customers.
- **Source:** Apple Business Connect https://businessconnect.apple.com/ ; Bing Places for Business https://www.bingplaces.com/ ; Google Business Profile Help https://support.google.com/business · **Verify by:** 2027-05-31

### M08-R11 — Online-only brands: pop-ups and stockists are handled without a fake business profile
`[EXT]` An online-only brand does not create a business profile for a website, a warehouse nobody visits, a mailbox, or a pop-up that is temporary or has no staffed hours; check each pop-up against the eligibility guidelines (R08) before assuming it qualifies. Instead: publish a pop-up and events page with dates, place and hours (event structured data only if the format is current and eligible), ask retail stockists to list the brand on their own pages and profiles, publish a stockist directory on the brand's site with each stockist's correct details, and keep M08 off except for those pages.
- **Why:** The guidelines exclude locations without a staffed, lasting presence; the stockist's profile is the stockist's to manage and can carry the brand legitimately.
- **Source:** Google Business Profile Help, "Guidelines for representing your business on Google" https://support.google.com/business/answer/3038177 ; Google Search Central, "Event structured data" https://developers.google.com/search/docs/appearance/structured-data/event · **Verify by:** 2027-05-31

### M08-R12 — Reviews on the profile follow the platform's content policies
`[EXT]` Ask for reviews through M11 only; never offer incentives in exchange for reviews, never gate (ask only happy customers), never review your own business or have staff or family do so, and respond to reviews with a human-approved reply. Flag prohibited content through the platform's reporting route, not by public argument.
- **Why:** Review policy violations lead to removed reviews and profile penalties; the FTC rules also apply (M05-R12).
- **Source:** Google Maps user-contributed content policy (publisher Google; locate the current page from https://support.google.com/contributionpolicy) ; FTC 16 CFR Part 465 (see M05-R12) · **Verify by:** 2027-05-31

## 4. Procedure

### 4.0 Activation decision (all businesses; at D5)
1. Ask the AI's checklist: Do customers visit a place? Do we travel to customers in an area? Do we run pop-ups or sell through retail stockists? If none: **Off: online-only**; record it and stop (section 2).
2. If pop-ups or stockists only: follow 4.B.
3. Otherwise follow 4.A. Record the decision (DEC row) and the review date.

### 4.A Location or service-area path
1. **Fact sheet.** Fill `templates/canonical-fact-sheet.md` from `knowledge/brand-entity.md` (M05). Decide the address rule (published or hidden), the advertised service area list and the served-but-not-advertised zone (R05). Founder approves.
2. **Profile audit.** For each map platform (Google, Apple, Bing, others used locally), find the profile signed out; compare every field with the fact sheet; record in `templates/citation-audit-sheet.md`. Decision point: unclaimed profile → claim it (founder approves the account owner); duplicate → request merge or removal (never create a second).
3. **Fix accuracy first** (R03): name, address rule, phone, hours, service area, URLs. One change at a time on weekdays; record each as a field-and-value fix. Check mirror tools do not overwrite (R03).
4. **Optimise by accuracy** (R02): categories, services list, attributes, description, real photos checked by the M05 privacy screen. Category changes follow the protocol in `templates/category-change-protocol.md`.
5. **Directories and aggregators.** Work down the list in the citation sheet from the highest-visibility sources. Recheck after 2 to 4 weeks.
6. **Local pages guard** (R01): no place pages without the trigger. Service area appears as a list on existing pages.
7. **Reviews.** Create the compliant ask link (M11), connect it to the profile, track review count and rating monthly (R12).
8. **Measure** (R04): monthly readings of calls, website clicks, directions and views from the profile insights; link calls to leads (M12).
9. **Tools** (R06, R07): none by default. Any paid local tool needs a tool value test with keep conditions (M16); automated posts and AI replies are off.
10. **Quarterly recheck.** Re-run the profile audit and the entity consistency audit (M07 prompt); confirm the service area equals the fact sheet everywhere.

### 4.B Pop-up and stockist path (online-only brand with events or retail partners)
1. Confirm no business profile is created for the website, warehouse or temporary pop-ups (R11); record the eligibility check for any recurring staffed pop-up.
2. Create `templates/stockist-and-popup-sheet.md`: stockist names, addresses and links as the stockists publish them; pop-up dates, place, hours.
3. Publish a stockist directory page and a pop-up page on the brand's site (M06); keep details identical to the sheet; update after each event.
4. Ask each stockist to link back, to list the brand by its full name, and to use the approved description (M05); check their listing once a quarter.
5. Track pop-up and stockist sales with a source code (M03) and write the contribution per event in the review (M16).

## 5. Templates and prompts

Templates (in `templates/`): `canonical-fact-sheet.md`, `citation-audit-sheet.md`, `category-change-protocol.md`, `local-activation-decision.md`, `stockist-and-popup-sheet.md`, `service-area-rule-record.md`.

Prompts (in `prompts/`): `profile-audit.md`, `citation-fix-drafts.md`, `local-demand-check.md`, `activation-decision.md`.

## 6. Reference implementations

No reference implementation is specific to this module. It reuses [RI01 truth-file-to-schema](../../reference-implementations/RI01-truth-file-to-schema/SPEC.md) (service area and contact in structured data from one file) and [RI02 built-output-guard-tests](../../reference-implementations/RI02-built-output-guard-tests/SPEC.md) (a test that farther places and a hidden address never appear in public text), and [RI03 environment-gated-indexing](../../reference-implementations/RI03-environment-gated-indexing/SPEC.md) and [RI06 honest-form-signed-delivery](../../reference-implementations/RI06-honest-form-signed-delivery/SPEC.md) for the contact path. See M06 and M07 for the shared pieces and [RI05 consent-by-region](../../reference-implementations/RI05-consent-by-region/SPEC.md) for tags on the contact page.

Skills: [search-monitor](../../skills/search-monitor/SKILL.md), [tool-value-test](../../skills/tool-value-test/SKILL.md), [change-impact-brief](../../skills/change-impact-brief/SKILL.md), [reply-library-pass](../../skills/reply-library-pass/SKILL.md).

## 7. Worked example

- `examples/harbor-lane-profile-and-citations.md` — *Synthetic example:* an established service-area business fixes citations, a service area mismatch and a category change.
- `examples/kestrel-online-only-and-stockists.md` — *Synthetic example:* an online-only brand switches M08 off, then adds retail stockists and one pop-up.

## 8. Failure modes and anti-patterns

| Failure | Early detection | Fix |
|---|---|---|
| Old address keeps reappearing | Citation audit shows directories copying a record | Fix at the source record and aggregator; recheck in 2 to 4 weeks |
| Profile advertises areas the site does not | Compare profile area with the fact sheet | R05; reconcile and log |
| A tool edit overwrites the live profile | Tool "sync" setting enabled | Disable sync; check before saving |
| City pages built after a creator reel | No demand check record | R01; remove or noindex |
| Paid tool kept without value | No keep conditions recorded | Tool value test; archive history before cancelling |
| Automated post or auto-reply conflicts with the approval rule | Registry row vs authority matrix | Pause automation (M18) |
| Category changed on a Friday with several other edits | Change brief missing; several edits in one day | Protocol: weekday, alone, 72-hour watch |
| Online-only brand creates a profile for a mailbox | Profile suspended or flagged | R08, R11 |
| Reviews asked only of happy customers | M11 ask log | Ask everyone (M11) |

## 9. Metrics

| Metric | Source | Frequency | Result |
|---|---|---|---|
| Listings matching the fact sheet | citation audit sheet | quarterly | 100% for name, phone, address rule, service area |
| Profile calls, website clicks, directions, views | profile insights | monthly | record; compare month on month; read after change windows |
| Profile calls linked to leads | M12 | monthly | share linked; `not-measured` if no link |
| Review count and rating | profile | monthly | trend (M11) |
| Out-of-area impressions | Search Console | quarterly | decreasing if service area tightened |
| Paid local tool value | keep conditions (M16) | at renewal | met / not met |

## 10. Done criteria

### P1
- [ ] **M08-P1-01** Activation decision recorded in `plan/activation.md` for M08: `On` (physical location or service area), `Off` (online-only, with the reason) or `On: pop-up and stockist path`, and a founder decision row. *Evidence:* approval
- [ ] **M08-P1-02** If On: one canonical fact sheet exists (name, address visibility, phone, hours, categories, service area list, URLs, opening dates) with a founder approval; every listing is compared against it. *Evidence:* approval
- [ ] **M08-P1-03** If On: the business profile on each map platform in use is claimed and every field matches the fact sheet, checked signed out. *Evidence:* live-check
- [ ] **M08-P1-04** If On: the address rule (published or hidden) and the public service area list are decided, and no city or neighbourhood page exists without a data trigger record. *Evidence:* file
- [ ] **M08-P1-05** If Off: the online-only statement is recorded and no physical address, "near me" or store claims appear on public surfaces (surface scan). *Evidence:* live-check

### P2
- [ ] **M08-P2-01** If On: citation reconciliation done for the main directories and map apps: each checked signed out, each mismatch has an exact field-and-value fix, and a recheck dated 2 to 4 weeks later. *Evidence:* export
- [ ] **M08-P2-02** If On: review flow is tied to the profile (compliant ask link from M11) and the profile review count and rating are recorded monthly. *Evidence:* export
- [ ] **M08-P2-03** If On: profile call, direction and website-click counts are read monthly from the profile's own insights and recorded in `metrics/readings.csv`, with `not-measured` and a reason if unavailable. *Evidence:* export
- [ ] **M08-P2-04** If On with a farther unadvertised zone: the rule is written and a test or checklist confirms those places do not appear in public text or structured data. *Evidence:* test-report

### P3
- [ ] **M08-P3-01** Map-rank grid tracking, any local SEO suite, and automated profile posts or replies are used only after a tool value test (M16) passes, with keep conditions and a review date; if none is used, n/a is recorded. *Evidence:* file
- [ ] **M08-P3-02** Category change protocol followed for any category change: record shows weekday, single change, proof ready, 72-hour watch notes. *Evidence:* file


## 11. Dependencies, cost and effort

- **Depends on:** M01, M03 (call tracking, source codes), M05 (fact sheet is the truth file), M07 (entity audit, demand check), M11 (reviews).
- **Cost:** free profile tools are enough. A paid local-SEO tool only through a tool value test (M16); at the source business a local-SEO suite cost a monthly fee and met 0 of 4 keep conditions.
- **Effort:** P1 about 4 to 6 hours of AI work and one founder session for the fact sheet and account claims; P2 about 4 hours plus a recheck 2 to 4 weeks later; quarterly 1 hour.

## 12. Adapters

See `../../adapters/marketplaces/README.md` (local directories) and `../../adapters/site/README.md`. Capabilities needed: a way to claim and edit business profiles on map platforms; a way to see profile insights; a place on the site to publish the service area list and contact details; a test or checklist to keep farther places out of public text.

## 13. Review date

Re-verify every `[EXT]` rule and source by **2027-05-31**. Profile guidelines and service-area rules change; re-read them before any category, name or address change.
