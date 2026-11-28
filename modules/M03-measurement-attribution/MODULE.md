# M03 — Measurement and attribution

> **Applies to:** every business model and stage (e-commerce and lead-based branches below) · **Default levels:** P1 (closed loop, baseline, source classes), P2 (reads, repeat rate, behaviour data), P3 (incrementality, AI-answer panel) · **Depends on:** M01, M02 · **Framework version:** 1.0.0

## 1. Purpose

Know which actions produce sales or leads, so nothing has to be judged on belief. This is the source business's main lesson: it did a large amount of marketing work and could not show that any of it worked, because the loop from action to recorded sale or lead was never closed and tested.

The module builds that loop: a measurement plan, intent-named events, a source on every order or lead recorded automatically at creation, three attribution classes that are never merged, a fixed source table, a weekly read with the Unknown share shown, and a path test that proves each route to a sale or lead works from the visitor's side.

## 2. When it applies

Always. The branch depends on the business model.

| Model | What to measure as the outcome | Branch of this module |
|---|---|---|
| E-commerce (own store) | Orders, revenue, add-to-cart, checkout start, purchase, repeat rate, order source | Section 4.3 (purchase events, order source, first touch on the customer record, post-purchase survey) |
| E-commerce on marketplaces or social shops | Orders by channel, platform-reported attribution, repeat share via own channel | 4.3 with platform order exports as the source; add own-site capture where possible |
| Lead-based (local service, service-area, B2B, professional service) | Form, call, message and DM leads; leads that became customers; revenue by source | Section 4.4 |
| SaaS or app | Sign-ups, activations, paid conversions by source | 4.4 with the sign-up as the lead and the paid plan as the sale |
| Creator | Subscribers, sales, sponsor leads by source | 4.4 or 4.3 depending on what is sold |
| Hybrid | Both | Do both branches, with one source table |

**Stage:**
- *From zero:* build measurement before launch and before any ad spend. The schema decision (first-touch field on the customer or lead record) is cheap now and expensive later (M03-R04). Baselines start at launch, so many readings are `not-measured` for the first weeks: write those rows.
- *Existing business:* audit first (path-test every route, list events that fire, list orders or leads with no source). Report the Unknown share honestly; do not back-fill guesses.

**By main constraint:**
- *Demand:* source quality matters most; focus on the channel roll-up and repeat rate.
- *Capacity:* measure speed to response and lead-to-customer rate before more lead volume.
- *Inventory:* measure sell-through by channel.
- *Cash:* no paid acquisition before the path test passes (M14).
- *Founder attention:* automate the capture; do the weekly read in one table.

**No website:** use marketplace and platform exports, a phone-and-message log with a source field, and a simple spreadsheet of orders or leads with the source class column. All rules still apply: the source field, the three classes and the Unknown row.

## 3. Rules

### M03-R01 — No closed-loop measurement means nothing can be proven
`[D-OBSERVED]` Before running any growth work (ads, SEO, content, outreach), build a loop that can show action to result: a tagged link, an event, a recorded sale or lead with its source. Test the loop from the visitor's side. Until it passes, record all results as `not-measured` and do not claim any mechanism works.
- **Why:** without the loop, effort cannot be separated from luck, and decisions rest on impressions.
- **Evidence:** Source business (a local mobile service business, 2026): the live contact form was never tested on the live domain, contact-tap events reported nowhere, no analytics property existed, and 79% of 192 leads had no source; after about 10 weeks of marketing work, no mechanism could be shown to work.

### M03-R02 — Intent-named event layer: placement labels, dedupe, no personal data
`[D-IMPLEMENTED]` Name events by the visitor's intent, not the page or the tool: for example `call_tap`, `text_tap`, `message_tap`, `form_submit`, `view_item`, `add_to_cart`, `begin_checkout`, `purchase`. Add a placement label (header, product page, footer) as a parameter, dedupe repeated fires of one action, and never send names, emails, phone numbers or free text in event data. Use RI04 and `templates/event-dictionary.md`.
- **Why:** intent names survive a platform change, placement labels show where the action happens, and personal data in events creates a privacy problem.
- **Evidence:** Source business (a local mobile service business, 2026): the layer was built and live, but reported nowhere because no analytics property or conversion action existed. The layer is necessary, not sufficient.

### M03-R03 — An ad tag without conversion actions measures nothing
`[D-IMPLEMENTED]` Do not count an advertising tag as tracking until the account has defined conversion actions (purchase or lead) that receive real events, verified in the platform's debug or diagnostics view. A tag on the site with empty conversion identifiers is a gap, not a measure. Disclose remarketing where it is used (M05).
- **Why:** the tag loads, the account shows nothing, and the team assumes silence means zero.
- **Evidence:** Source business (a local mobile service business, 2026): an advertising tag was live on the site with no conversion actions configured and the analytics ID empty, so no conversions could be counted.

### M03-R04 — Record the first channel at creation, automatically
`[D-OBSERVED]` Every customer, order and lead record gets two separate fields written automatically at creation: **channel** (how they reached you: web order, form, call, text, DM, marketplace, wholesale, pop-up) and **source** (where they heard of you: from the source table). Also store the first-touch campaign parameters (UTM values and ad click ID) on the customer record at first visit. Do not overwrite first touch on later visits.
- **Why:** you can add reports later, but you cannot recover a source that was not stored when the record was created.
- **Evidence:** Source business (a local mobile service business, 2026): the field was designed in research, dropped in the build, then re-proposed weeks later; the customer system had source fields that nothing filled.

### M03-R05 — Three attribution classes, never merged; Unknown is never zero
`[D-IMPLEMENTED]` Keep three classes in separate columns, never summed: **Verified** (tracked automatically: tagged link, click ID, platform order attribution), **Entered** (typed by staff or the founder when they create the record), **Customer-said** (the customer's own answer: survey or form question). Show **Unknown** as its own row with its own count and share. Never add platform-reported conversions from different platforms together (they each claim the same sale). Use RI07.
- **Why:** each class has a different error type; merging them hides which numbers can be trusted, and Unknown shown as zero makes the best channel look like the only channel.
- **Evidence:** Source business (a local mobile service business, 2026): the three classes were built and worked as an honesty mechanism; in practice only the Customer-said class held data, which is itself the finding.

### M03-R06 — A fixed source table with no inference, including AI answer tools
`[D-IMPLEMENTED]` Use one fixed source table (`templates/source-table.md`). A source is assigned only from data in the record: a UTM value, a referrer rule in the table, a click ID, an order channel, or the customer's answer. Never infer a source from timing, content or a guess. Include "AI answer tool" (ChatGPT, Perplexity, Gemini and similar) as its own source, identified by referrer or UTM when present and by customer answer when not. New sources are added by a decision row, not ad hoc.
- **Why:** a closed list makes weekly counts comparable; inference turns noise into a trend.
- **Evidence:** Source business (a local mobile service business, 2026): built as a one-page standard and active in code, but it received no data because the website form was not connected to the customer system.

### M03-R07 — Attribution that needs the customer to type a code word
`[D-REJECTED]` Do not make attribution depend on the customer typing a code word, quoting a phrase or doing any extra step.
- **Why:** it asks the customer for work that only helps you, and the founder, seeing it, will remove it.
- **Evidence:** Source business (a local mobile service business, 2026): the founder removed a channel code word from a reply because its purpose was not clear to them, and the matching customer-system feature became inert.
- **Do instead:** use automatic capture (tagged links, link-in-bio UTM, platform-native order attribution, a discount code per channel only where the customer wants the discount anyway) and an optional one-tap customer-said question after the purchase or enquiry.

### M03-R08 — Repeat customers are the largest source you can trace
`[D-OBSERVED]` Measure repeat from day one: the share of orders (or finished jobs) from returning customers, using the customer record. Report it monthly. Build retention and win-back before spending to acquire.
- **Why:** repeat buyers are the easiest source to trace and the cheapest to win.
- **Evidence:** Source business (a local mobile service business, 2026): repeat customers were the largest traceable source: 20 of 41 finished jobs (49%).

### M03-R09 — Self-reported source is a floor; measure, do not trust impressions of channels
`[D-OBSERVED]` Ask every new customer or lead "how did you hear about us" in one question, store the answer as Customer-said, and read it as a minimum, never as the whole picture. Compare against the channel the founder believes in most.
- **Why:** customers under-report what they do not remember, but the answer shows which channels real people name.
- **Evidence:** Source business (a local mobile service business, 2026): search was the top named new source (16 leads, 5 converted); the channel the founder believed in most converted 1 of 9.

### M03-R10 — Weekly view table by content type and platform, same read order
`[D-OBSERVED]` Where content and social are active, read one table every week: content type by platform with views, saves or shares, and any leads or orders attributed. Read it in the same order every week so changes are visible.
- **Why:** a fixed read order makes weekly drift easy to see and stops cherry-picking.
- **Evidence:** Source business (a local mobile service business, 2026): one real recording drew 2,244 views against 479 per AI-generated short (12 shorts); this is a single data point and not a rule.

### M03-R11 — Follower tracking per platform, weekly
`[D-OBSERVED]` Record the follower or subscriber count per platform each week in the metrics sheet.
- **Why:** it is cheap, shows account health, and is a leading indicator only; never treat it as an outcome.
- **Evidence:** Source business (a local mobile service business, 2026): tracked weekly alongside views; no outcome link was shown.

### M03-R12 — Channel roll-up: social overall against orders or leads
`[D-OBSERVED]` Once a month, roll up each channel's total activity against its recorded outcomes (leads, orders, revenue) and show the ratio. Do not judge a channel on activity alone.
- **Why:** per-post metrics hide that a whole channel may produce almost nothing.
- **Evidence:** Source business (a local mobile service business, 2026): social overall produced 14 to 15 leads and 1 to 3 jobs.

### M03-R13 — A reply routine logs activity; measure response time and message-to-sale
`[D-IMPLEMENTED]` For direct-message and inbox work, record not only replies sent but response time (first reply) and the share of conversations that became a sale or lead (message-to-sale).
- **Why:** an activity log shows effort, not result.
- **Evidence:** Source business (a local mobile service business, 2026): a DM reply routine logged activity but not conversion; no outcome measured.

### M03-R14 — Sales mix analysis to aim marketing
`[D-OBSERVED]` Analyse which products or services make most of the revenue and contribution (M16) and aim marketing at those first.
- **Why:** marketing spread evenly over every offer under-serves the ones that pay.
- **Evidence:** Source business (a local mobile service business, 2026): a sales mix analysis was used to aim marketing; no outcome measured.

### M03-R15 — A cookieless visit counter as a baseline independent of consent
`[D-OBSERVED]` Add one cookieless, consent-free visit counter as a baseline that works even if consent or ad tags block richer analytics. It supplements, and does not replace, conversion analytics.
- **Why:** consent-gated tags can leave a blank, and a baseline avoids a blind spot.
- **Evidence:** Source business (a local mobile service business, 2026): a cookieless counter was live as the only consent-free visit count; it was not read for several weeks after a sign-out.

### M03-R16 — Heatmaps and session replay, masked, as a free behaviour source
`[D-IMPLEMENTED]` Use a free heatmap and session-replay tool with form fields and personal data masked, after core event tracking exists. Use what it shows as the data source in a change brief (M04), not as proof of an effect.
- **Why:** it shows where people stall without costing money, and masking protects customers.
- **Evidence:** Source business (a local mobile service business, 2026): planned and written up; not live because it needed the founder's account sign-in; no outcome measured.

### M03-R17 — Search Console as the primary organic measurement
`[D-IMPLEMENTED]` Use the search engine's webmaster tool as the primary measurement of organic search (queries, pages, impressions, clicks, position). Save a monthly export. Request indexing after each release that changes a page. For e-commerce add the merchant listing performance report and revenue by landing page from the analytics tool.
- **Why:** it is the only source of query-level data, and exports can be audited.
- **Evidence:** Source business (a local mobile service business, 2026): used as the primary organic source, with a daily rank ledger; the ledger mostly logged noise at very low traffic.

### M03-R18 — Append-only measurement history; write "missing" rows, never zeros; run monitors on APIs
`[D-OBSERVED]` Write every reading as a new row in `metrics/readings.csv` (`date,metric,value,source,note`). Never edit or delete rows. When a reading could not be taken, write `not-measured` in the value column and say why and the fix date in the note. Never write 0 for an unmeasured metric. Run recurring monitors on platform APIs or scheduled cloud jobs, not on a logged-in laptop browser, and alert when a monitor stops.
- **Why:** gaps and zeros look the same in a chart unless you write the gap down.
- **Evidence:** Source business (a local mobile service business, 2026): a weekly monitor lost three weeks of traffic data when a browser session signed out.

### M03-R19 — AI-answer visibility panel
`[HYP]` Once a month, ask a fixed list of prompts (the questions a customer would ask) to a fixed set of AI answer tools, and record whether and how the business is named. Save answers as exports.
- **Why:** customers increasingly ask AI tools instead of searching; a panel makes visibility measurable.
- **Test it:** metric = share of fixed prompts in which the business is named and described correctly; window = 3 monthly runs; pass rule = a baseline is recorded and a later run shows a rise after an M07 change, with no change to the prompt list. Run through a change brief (M04).

### M03-R20 — Before-and-after claims require completed windows
`[D-IMPLEMENTED]` Do not write "grew after our changes" until the window named in the change brief has closed and the read-back is written. Name confounders (a new property, a launch, a holiday, an ad burst).
- **Why:** early reads reflect noise and changes of measurement as much as effects.
- **Evidence:** Source business (a local mobile service business, 2026): "impressions grew 3.4 times after our changes" was written before any window closed and was confounded by a new analytics property.

### M03-R21 — End-to-end path test for every route to a sale or lead
`[D-OBSERVED]` For each route (form, call, text, DM, email, checkout, marketplace order), run a real test from the visitor's side on the live site, then confirm the record was created with the source captured and the event seen. Repeat after any change to that route and at least every 30 days. Record each test with `templates/path-test-record.md`.
- **Why:** a route nobody has tested may not work, and a broken route loses every lead through it.
- **Evidence:** Source business (a local mobile service business, 2026): the live contact form was never tested on the live domain, so it was unknown whether form leads arrived at all.

### M03-R22 — Exports over transcriptions
`[D-OBSERVED]` Take every number into the record from a platform export or API, not by typing it from a screen. Save the export under `evidence/artefacts/` and cite it in `source`. Where only a screen exists, say so in `note` and mark it low confidence.
- **Why:** typed numbers cannot be re-checked.
- **Evidence:** Source business (a local mobile service business, 2026): its numbers were typed from screens and could not be re-verified.

### M03-R23 — Purchase events confirmed server-side, with a unique transaction ID
`[EXT]` Fire the purchase event from a confirmation that payment succeeded (a server-side call or the order-complete step), not from a button click. Send a unique transaction ID with every purchase so the platform ignores duplicates. Use the platform's recommended event names (`view_item`, `add_to_cart`, `begin_checkout`, `purchase`, and `generate_lead` for lead models) so standard reports work.
- **Why:** client-side events are blocked or fired twice; a confirmed payment is the only reliable trigger.
- **Source:** Google for Developers, "Measure ecommerce (GA4)" https://developers.google.com/analytics/devguides/collection/ga4/ecommerce and "Measurement Protocol (GA4)" https://developers.google.com/analytics/devguides/collection/protocol/ga4 · **Verify by:** 2027-05-31

### M03-R24 — Pixel plus conversions API with a shared event ID
`[EXT]` When an ad platform offers both a browser pixel and a server-side conversions API, send each conversion through both and give both the same event name and the same event ID, so the platform counts it once. Match on hashed customer data only where the customer's consent allows (M05).
- **Why:** browser tracking misses a share of conversions; sending both without a shared ID double counts.
- **Source:** Meta for Developers, "Conversions API: Handling duplicate events (deduplicate pixel and server events)" https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events · **Verify by:** 2027-05-31

### M03-R25 — UTM naming convention, in lowercase, from one table
`[EXT]` Tag every link you control (email, social bio, partner, paid, QR code) with `utm_source`, `utm_medium` and `utm_campaign` taken from the UTM table (`templates/utm-naming-table.md`): lowercase, hyphens not spaces, fixed values only. Never tag internal links on your own site, because that resets the source.
- **Why:** inconsistent values split one channel into many rows, and internal tags overwrite the real first source.
- **Source:** Google Analytics Help, "Collect campaign data with custom URLs" https://support.google.com/analytics/answer/1033863 · **Verify by:** 2027-05-31

### M03-R26 — Post-purchase "how did you hear about us" survey
`[EXT]` Show one optional question after purchase (on the confirmation page or the first email): "How did you first hear about us?" with the source table's choices plus "Other (type)". Store the answer as Customer-said on the order and customer record. Never make it required.
- **Why:** tracking cannot see word of mouth, podcasts, AI answers or offline mentions; a one-tap answer fills part of that gap.
- **Source:** no single primary standard; the practice is documented in store-platform help centres under order attribution and post-purchase surveys (the platform's own pages are listed in `adapters/site/README.md` and `adapters/analytics/README.md`) · **Verify by:** 2027-05-31

### M03-R27 — Measurement must respect consent signals
`[EXT]` Where law or platform policy requires consent before analytics or advertising storage, pass the visitor's consent choice to the tags (consent mode or the platform's equivalent) and do not fire consented-only tags before consent. Report the share of traffic with consent granted, since it limits what Verified data can show. M05 holds the consent method.
- **Why:** firing tags without a valid consent choice is non-compliant in many regions, and ignoring the consent share makes the Unknown share look like a tracking fault.
- **Source:** Google for Developers, "Consent mode overview" https://developers.google.com/tag-platform/security/guides/consent and Directive 2002/58/EC (ePrivacy) Article 5(3) https://eur-lex.europa.eu/eli/dir/2002/58/oj · **Verify by:** 2027-05-31

### M03-R28 — Verify every event in the platform's debug view
`[EXT]` After building or changing an event, trigger it on the live site and confirm in the platform's debug or real-time view that the event name, parameters and count are correct, once per action. Save an export or screenshot of the debug view as evidence.
- **Why:** a tag manager preview shows what you sent, not what the platform received.
- **Source:** Google Analytics Help, "Monitor events in DebugView" https://support.google.com/analytics/answer/7201382 · **Verify by:** 2027-05-31

### M03-R29 — Incrementality and holdout tests for paid and lifecycle channels
`[EXT]` To learn whether a channel causes sales rather than claims credit for them, run a holdout or lift test: a randomly chosen group is not exposed, and the outcome is compared. Use the platform's lift-test tool where it exists, or a time or geography holdout. Pre-register the pass rule in a change brief (M04).
- **Why:** platform-reported conversions include sales that would have happened anyway.
- **Source:** Meta Business Help Center, "About Conversion Lift" and Google Ads Help, "About conversion lift" (documents named; check the current URL on each platform's help site) · **Verify by:** 2027-05-31

### M03-R30 — Lead-based models: capture source on the lead at submission
`[EXT]` For form, call and message leads, store first-touch UTM values and the ad click ID in hidden form fields (or on the lead record by a server-side lookup), and record the call or message channel and the tracking number or link used. Offer click-ID based import of offline outcomes (a lead that became a customer) back to the ad platform where it supports it.
- **Why:** leads close days or weeks later, offline; without the stored first touch there is nothing to link the sale back to.
- **Source:** Google Ads Help, "About enhanced conversions for leads" and "About offline conversion imports" (documents named; check the current URL) · **Verify by:** 2027-05-31

## 4. Procedure

### 4.1 Build the measurement plan
Use `templates/measurement-plan.md` (copy to `knowledge/measurement-plan.md`).
1. List the business goal metrics: for e-commerce: orders, revenue, conversion rate, AOV, repeat rate; for lead-based: leads, lead-to-customer rate, revenue by source, response time.
2. For each metric write: source of truth (named platform report or export), owner, cadence, first reading date, confidence.
3. List every route to a sale or lead (checkout, form, call, text, DM, email, marketplace, wholesale). Each route becomes an event map row (4.2) and a path-test row (4.6).
4. Decide the consent approach (M05) and its effect on the Verified class.
5. Write the plan, review it with the founder in one decision card, and record the decision.
**Decision point:** if a metric has no source of truth, write `not-measured` and a fix date. Do not substitute a proxy silently.

### 4.2 Event map and dictionary
Use `templates/event-dictionary.md`.
1. For each route write one event: intent name, trigger (the exact user action), parameters, placement labels, dedupe rule, confirmation rule (purchase and lead events fire on confirmation, not on a click), PII check (none).
2. E-commerce minimum: `view_item`, `add_to_cart`, `begin_checkout`, `purchase` (with transaction ID, value, currency, items). Lead minimum: `form_submit` (or `generate_lead`), `call_tap`, `text_tap`, `message_tap`.
3. Build with the layer in RI04. Add a conversion action in each ad account only for the events that matter (purchase or lead).
4. Test each event in the platform's debug view (M03-R28). Save evidence.

### 4.3 E-commerce branch
1. **Purchase event** fires from payment confirmation (server-side or order-complete), with a unique transaction ID (M03-R23). Test with one real or test order: exactly one `purchase` event with that ID.
2. **Pixel plus server-side**: where an ad platform is used, send the purchase both ways with a shared event ID (M03-R24).
3. **Order source**: store `channel` and `source` on every order at creation. Sources: store platform's order attribution, UTM on the landing session, ad click ID, marketplace name, wholesale, pop-up, or Unknown.
4. **First touch on the customer record**: on first visit save the UTM values and the referrer; on account or checkout creation copy them to the customer record and never overwrite (M03-R04).
5. **Post-purchase survey**: add the one-question survey (`templates/post-purchase-survey.md`), store as Customer-said (M03-R26).
6. **Repeat rate**: repeat orders divided by all orders in the period, and the share of customers with 2 or more orders, from the order export (M03-R08).
7. **Marketplaces and social shops**: export orders by channel; record platform-reported attribution as a separate column; never add it to the Verified class.
8. **Returns and cancellations**: record them; revenue by source is net of returns where the data allows.

### 4.4 Lead-based branch
1. List lead routes: form, tracked call number or call-tap, text, message or DM, email, walk-in, referral.
2. **Form**: hidden fields for first-touch UTM values, click ID, landing page; server-side stored with the lead; a confirmation that delivers (RI06 for honest form delivery).
3. **Call**: use call-tap events on the site and a call log where the source is asked (Customer-said) or a tracking number (Verified for numbers shown only on one channel).
4. **Message or DM**: a source field is set when the thread starts (the link they clicked or the ad) and the thread's channel recorded. Log first response time.
5. **Customer record**: the first-touch source and channel copy from the lead to the customer at conversion.
6. **Outcome**: record whether the lead became a customer and the revenue, with the date; report lead-to-customer rate by source.
7. **Repeat**: repeat customer share from the customer record (M03-R08).

### 4.5 Attribution classes, source table and Unknown
1. Create the source table (`templates/source-table.md`) and the UTM table (`templates/utm-naming-table.md`). Record both as a rule row in the ledger.
2. On every order or lead write three columns: `verified_source`, `entered_source`, `customer_said_source`. Any can be empty. Never copy one into another.
3. For reporting, pick one **primary** source per record by this fixed order: Verified, then Entered, then Customer-said, then Unknown. Report the class beside every count, and show each class's counts separately in the weekly sheet.
4. **Unknown** is a row with a count and a share. Never a blank, never 0. Unknown share = records whose three columns are all empty divided by all records.
5. **AI answer tools**: map known AI referrer domains and UTM values to the "AI answer tool" source in the table. Check your own data each quarter for new referrers. Customer-said answers like "ChatGPT" map to the same source with the class Customer-said.
6. Do not infer. If the data does not say, it is Unknown.

### 4.6 End-to-end path test
Use `templates/path-test-record.md` and `prompts/path-test-runner.md`.
1. Pick a route. Create a tagged link (`utm_source=path-test`, `utm_medium=test`, `utm_campaign=<date>`).
2. From a clean browser or phone, open the link on the live site and complete the route (place the order, send the form, tap call and complete a test call, send a message).
3. Check each hop: event seen in the debug view; the record created in the order or lead system; source captured automatically; confirmation received by the visitor; notification received by the business.
4. Record timestamps for each hop. If any hop fails, the route fails: fix and re-test. Do not mark P1 done.
5. Remove or flag the test record so it is not counted as a real sale or lead.
6. Repeat after any change to that route and every 30 days.

### 4.7 Baseline
1. For every core metric take at least 14 days of readings, or write `not-measured` with reason and fix date in `metrics/readings.csv`.
2. Note the starting values for conversion rate, orders or leads by source, repeat rate, response time, Unknown share.
3. A baseline is the input to every change brief (M04).

### 4.8 Weekly read
Use `templates/weekly-metrics-sheet.md` and `prompts/weekly-metrics-read.md`.
1. Pull data from exports or APIs (not typed from screens). Save them.
2. Fill the sheet in the fixed read order: outcomes (orders or leads, revenue), sources by class, Unknown share, repeat rate, funnel events, search, content and social tables, response time.
3. Append rows to `metrics/readings.csv`. Missing readings are `not-measured` rows with reason.
4. Write three lines: what changed, what the Unknown share is and why, what to look at next week. Do not state causes without a closed window (M03-R20).
5. Report days since the last read of each source.

### 4.9 Unknown-share report
1. Unknown share = records with no source in any class ÷ all records, for the week.
2. Show it with the three class shares. Do not set a pass level for P1: report it for 4 consecutive weeks (its level is reported, not required).
3. For each Unknown record list why: no UTM, consent denied, offline, phone call without question, data not connected.
4. The top reason becomes next week's fix.

### 4.10 Exports over transcriptions
1. For each source, define the export: report name, filters, date range, file format.
2. Save the export under `evidence/artefacts/<date>-<source>.csv` and cite it in the `source` column.
3. Where no export exists, record the number with `note: typed from screen, low confidence` and add the source to the improvement list.

### 4.11 Heatmaps and replay, search exports (P2)
1. Install the heatmap tool with masking on all inputs; sample sessions weekly; write what you saw as observations with the page and date.
2. Each month export Search Console queries and pages and save them; list queries that gained or lost impressions.
3. Use observations as the data source of a change brief (M04), never as proof.

## 5. Templates and prompts

Templates:
- [`templates/measurement-plan.md`](templates/measurement-plan.md)
- [`templates/event-dictionary.md`](templates/event-dictionary.md)
- [`templates/utm-naming-table.md`](templates/utm-naming-table.md)
- [`templates/source-table.md`](templates/source-table.md)
- [`templates/weekly-metrics-sheet.md`](templates/weekly-metrics-sheet.md)
- [`templates/path-test-record.md`](templates/path-test-record.md)
- [`templates/not-measured-row.md`](templates/not-measured-row.md) and the core [`readings.csv` template](../../core/templates/readings.csv)
- [`templates/post-purchase-survey.md`](templates/post-purchase-survey.md)

Prompts:
- [`prompts/measurement-plan-builder.md`](prompts/measurement-plan-builder.md)
- [`prompts/path-test-runner.md`](prompts/path-test-runner.md)
- [`prompts/weekly-metrics-read.md`](prompts/weekly-metrics-read.md)
- [`prompts/unknown-share-report.md`](prompts/unknown-share-report.md)

Shared: [`prompts/weekly-metrics-read.md`](../../prompts/weekly-metrics-read.md); core knowledge template [`core/knowledge-templates/measurement-plan.md`](../../core/knowledge-templates/measurement-plan.md); skill [search-monitor](../../skills/search-monitor/SKILL.md).

## 6. Reference implementations

| Capability needed | Reference implementation |
|---|---|
| Attribution classes and the fixed source table (verified, entered, customer-said, Unknown) | [RI07 — attribution classes](../../reference-implementations/RI07-attribution-classes/SPEC.md) |
| Intent-named event layer with dedupe and no personal data | [RI04 — conversion event layer](../../reference-implementations/RI04-conversion-event-layer/SPEC.md) |
| Consent choice passed to tags | [RI05 — consent by region](../../reference-implementations/RI05-consent-by-region/SPEC.md) |
| Honest form delivery with source capture (M06) | [RI06 — honest form with signed delivery](../../reference-implementations/RI06-honest-form-signed-delivery/SPEC.md) |
| Lead and customer lifecycle fields (first touch copied to customer) | [RI10 — lead and customer lifecycle](../../reference-implementations/RI10-lead-customer-lifecycle/SPEC.md) |
| `readings.csv` append-only and `not-measured` rule | [RI11 — ledger lint](../../reference-implementations/RI11-ledger-lint-privacy-guard/SPEC.md) |

## 7. Worked example

- [`examples/kestrel-ecommerce-measurement.md`](examples/kestrel-ecommerce-measurement.md) — *Synthetic example.* A from-zero clothing store builds the loop, path-tests checkout, and reads its first Unknown share.
- [`examples/harbor-lane-lead-measurement.md`](examples/harbor-lane-lead-measurement.md) — *Synthetic example.* A local service business with form, call and message leads and a lead-to-customer view.
- [`examples/source-business-no-loop.md`](examples/source-business-no-loop.md) — *Example from the source business (sanitised).* What a missing loop looked like.

## 8. Failure modes and anti-patterns

| Failure mode | Early signal | Detection | Fix |
|---|---|---|---|
| Tags installed, no conversions | Ad account shows traffic, zero conversions; conversion IDs empty | Debug view and conversion-action list | Define conversion actions; test (M03-R03, M03-R28) |
| Forms untested | No path-test record for the form, or none in 30 days | Path-test list | Run the path test on the live site |
| Sources inferred | A source assigned with no data behind it | Compare the source to its UTM or referrer | Replace with Unknown; remove the inference |
| Platform-reported conversions added together | Total conversions exceed orders | Compare to the order export | Report each platform separately; use the order count as truth |
| Numbers typed from screens | `source` column says "screen" or has no file | Check the artefacts folder | Use exports |
| Unknown shown as 0 or blank | A blank or 0 with no source | CSV lint rule | Write `not-measured` with reason and fix date |
| Duplicate purchase events | Platform revenue exceeds order revenue | Transaction ID duplicates in the export | Add unique IDs; dedupe |
| Internal links tagged | Direct traffic collapses, one campaign grows | Link audit | Remove tags from internal links |
| Early victory | "Grew after our changes" before the window closed | Read-back date after the claim | Remove the claim; wait for the window |
| Monitor lost silently | Weeks missing in the readings | Days since last read | Move to API or scheduled cloud job; alert |

## 9. Metrics

| Metric | How to measure | Cadence | What counts as a result |
|---|---|---|---|
| Unknown-source share | Records with no source in any class ÷ all records | Weekly | Reported for 4 consecutive weeks; falling over time |
| Verified-source share | Records with a Verified source ÷ all records | Weekly | Rising for 8 weeks (P2) |
| Orders or leads with a source (any class) | Records with a primary source ÷ all records | Weekly | At or above the target in the plan |
| Path tests passed | Routes with a passing record in the last 30 days ÷ routes in use | Monthly | 100% |
| Days since last read of each source | Today minus the date of the last reading | Weekly | No source older than 7 days |
| Repeat rate | Repeat orders (or finished jobs) ÷ all | Monthly | Reported; trend |
| Customer-said response rate | Survey answers ÷ orders or leads | Monthly | Reported (rising) |
| Lead-to-customer rate by source (lead models) | Customers ÷ leads per source | Monthly | Reported; compare sources |

## 10. Done criteria

Manual forms with "how to check" are in `checklists/P1.md`, `P2.md`, `P3.md`. The first P1 criteria follow the framework gate in the proposal (closed-loop trace, debug-verified events, 4 weeks of Unknown-share reports, baseline, path tests).

### P1
- [ ] **M03-P1-01** `knowledge/measurement-plan.md` exists and names, for each business goal metric, its source, owner, cadence and the first reading date. *Evidence:* file
- [ ] **M03-P1-02** One real or test order or lead was traced end to end from a tagged link to the recorded sale or lead, and the source was captured automatically. The path-test record shows each hop with a timestamp. *Evidence:* file
- [ ] **M03-P1-03** Every conversion event in the event dictionary was seen in the analytics platform's debug or real-time view, with a dated export or screenshot, and appears once per action (no duplicates). *Evidence:* export
- [ ] **M03-P1-04** For e-commerce: the purchase event fires from the confirmation of payment (server-side or order-complete page), carries a unique transaction ID, and one test order shows exactly one purchase event in the platform. For lead-based models: form, call and message events each fired once in the debug view. *Evidence:* export
- [ ] **M03-P1-05** The first-touch channel and source are stored on the customer or lead record at creation, written automatically, for at least 20 records or all records if fewer than 20. *Evidence:* export
- [ ] **M03-P1-06** The source table and UTM naming table exist, every live campaign link uses them, and an audit of 10 live links (or all if fewer) found 0 off-convention links. *Evidence:* file
- [ ] **M03-P1-07** The Unknown-source share was reported in each of 4 consecutive weekly reads, with Unknown shown as its own row and never as zero. *Evidence:* file
- [ ] **M03-P1-08** `metrics/readings.csv` has a baseline for every activated core metric: at least 14 days of readings or a `not-measured` row whose note gives the reason and a fix date. No `0` is used for an unmeasured metric. *Evidence:* export
- [ ] **M03-P1-09** Every contact or order path in use (form, checkout, DM, email, phone) has a path-test record dated within the last 30 days. *Evidence:* file
- [ ] **M03-P1-10** No paid ad is running unless the first path-test criterion passed before the ad started, with the ad start date and the path-test date both in files. *Evidence:* file

### P2
- [ ] **M03-P2-01** The Verified-source share of orders or leads rose, or stayed above the target in the measurement plan, in each of 8 consecutive weekly reads. *Evidence:* file
- [ ] **M03-P2-02** A repeat-rate figure (for e-commerce, repeat purchase share from order data; for lead-based models, repeat customer share) and a channel roll-up are reported monthly for 2 consecutive months. *Evidence:* file
- [ ] **M03-P2-03** At least one change brief (M04) cites a heatmap, session replay or search-query insight as its data source. *Evidence:* brief
- [ ] **M03-P2-04** The weekly view table by content type and platform and the per-platform follower count exist for 4 consecutive weeks, where content and social are activated. *Evidence:* file
- [ ] **M03-P2-05** Search performance exports (queries and pages) are saved monthly in `metrics/` for 3 months. *Evidence:* export

### P3
- [ ] **M03-P3-01** One incrementality or holdout test on one channel completed through a change brief (M04), with a read-back and a recorded result label. *Evidence:* read-back
- [ ] **M03-P3-02** An AI-answer visibility panel (fixed prompts, fixed AI answer tools) was run monthly for 3 months and saved as exports, if the module is activated. *Evidence:* export

## 11. Dependencies, cost and effort

- **Depends on:** M01 (the plan, `metrics/readings.csv`, ledger rows for the source table), M02 (path tests and exports as evidence).
- **Used by:** M04 (baselines and read-backs), M14 (ads gate), M12 (customer record fields), M07 (search measurement), M09, M10, M11.
- **Cost:** free tools are sufficient: analytics property, webmaster tool, a free heatmap tool, a spreadsheet. Server-side or conversions API tools may cost; apply the tool value test (M16) first.
- **Effort:** P1 plan and events 6 to 12 hours of AI work plus 1 hour of founder time for the plan and platform sign-ins. Path tests 20 minutes each. Weekly read 30 minutes. Founder time is needed mainly to create accounts and approve the plan.

## 12. Adapters

See [`adapters/analytics/README.md`](../../adapters/analytics/README.md) (analytics properties, privacy-light options, server-side events), [`adapters/ads/README.md`](../../adapters/ads/README.md) (pixels, conversions APIs, offline imports), [`adapters/site/README.md`](../../adapters/site/README.md) (checkout confirmation pages, order attribution, survey apps, hidden form fields), [`adapters/crm/README.md`](../../adapters/crm/README.md) (first-touch fields on customer records) and [`adapters/marketplaces/README.md`](../../adapters/marketplaces/README.md) (order exports by channel).

## 13. Review date

Re-verify all `[EXT]` sources (M03-R23 to M03-R30) by **2027-05-31**: platform documentation, event names, deduplication requirements and consent rules change often. Re-check the AI answer tool referrer list each quarter against your own data.
