# Activation matrix (phase D5)

Input: `plan/classification.md` (stage, model, secondary models, main constraint, runner-up, flags). Output: `plan/activation.md`, a table `| Module | On/Off | Level | Reason |` with all 18 modules.

## 1. How to apply

1. For each module, read its rule in section 3: first the on/off test, then the starting level, then the emphasis by model, stage and constraint, then the conditional sub-modules. For a hybrid business, a module is On if any of the primary or secondary models turns it on.
2. Write the row. The Reason cell states: the test that decided on or off (with the flag or field), the emphasis, and the sub-modules on or off. Off rows: Level `-`; the Reason ends with "Turn on when: <trigger>".
3. **Starting level.** `P1` for every On module unless evidence shows that module's P1 criteria are already met: then `P2`, and the Reason cites the evidence (a checklist from `modules/Mnn-*/checklists/P1.md` ticked with evidence rows). Never start at `P3`. P3 starts only after the P2 gate has passed for 8 consecutive weeks.
4. **Constraint modifiers** (section 2) change the emphasis and the order of work inside P1, not the on/off state, except where a rule says Off.
5. **Re-run** this matrix at the classification re-check date, after a business review, and when a trigger named in an Off row fires.
6. Check before you finish: 18 rows; every Off row has a trigger; every On row has P1 or P2; a P2 start has cited evidence.

## 2. Constraint modifiers (apply after the module rules)

| Main constraint | Do first | Hold back | Module effects |
|---|---|---|---|
| **demand** | Measurement, offer clarity, search and content, reviews, then acquisition after the gate | Capacity-style triage rules that assume more demand than can be served | M03, M07, M09, M11, M13 raised in order; M14 allowed after the gate when M03's closed-loop test passes, plus conversion baseline and (product models) stock cover; M17 teardown early |
| **capacity** | Speed to reply, obligations queue, scheduling, price by the scarce resource (hours, units), saying no to low-value work | Anything that creates more demand than can be served: paid ads, outreach, new channels, volume content | M14 Off for spend; M13 Off; M10 and M12 first; M15 and M16 first (profit per scarce hour); M09 minimal; M17 business review early to confirm the constraint |
| **inventory** | Landed cost and stock-cover rules, SKU focus on best sellers, stock-out messages and waitlists, pre-order rules | Ads and outreach on items without stock cover | M16 and M15 first; M14 gated on stock cover (at least 6 weeks of cover on the promoted items); M10 stock-out and back-in-stock messages; M13 wholesale only if stock allows |
| **cash** | Unit economics, cost watch, tool value tests, zero-spend channels (owned content, email, referrals, reviews), launch sequencing so each stock order pays for the next | Spend that needs cash before there is evidence: ads, paid tools, agencies, large stock orders | M16 first; M14 Off for spend; M13 and M09 chosen for cost; M18 minimal; M17 teardown (cost: only time) |
| **attention** | Decision cards, one inbox, automation of low-risk routine, approval batching, hand-offs | Anything that adds founder decisions: many channels, many experiments, advanced automation | M01, M10, M12 first; M09 batching and approval rule; M18 minimal until the registry and kill switch pass; fewer simultaneous projects (one project at a time) |

When the runner-up constraint is attention: add "decision cards, batching" emphasis to M01 and M10 regardless of the main constraint.

## 3. Module rules

### M01 Operating record and governance
- **On/off:** always On.
- **Level:** P1.
- **Emphasis:** from zero, build the record before work starts (done by D0). Existing: fold existing notes and decisions into the ledger as `founder-stated` rows.
- **Constraint:** attention raises decision cards and short status tables to the top of the work.
- **Sub-modules:** none; the weekly review starts in the first week after G0.

### M02 Verification and quality system
- **On/off:** always On.
- **Level:** P1.
- **Emphasis:** no code, no site: the manual twins (`tools/manual/`) replace scripts. Site with code: guard tests run after the build with 0 unapproved skips.
- **Sub-modules:** release path with preview and pinned merge, On only if a site or code exists (otherwise Off, trigger: first code or site build).

### M03 Measurement and attribution
- **On/off:** always On. It is the first P1 gate.
- **Level:** P1.
- **Emphasis by model:** e-commerce: purchase event with server-side confirmation and source on every order. Service: tracked call number or logged calls, form with source capture, "how did you hear about us" recorded as `customer-said` as its own class. B2B and professional: source on every inquiry and meeting. SaaS: sign-up and activation events. Creator: link tracking per platform.
- **Emphasis by stage:** from zero, build measurement before launch; existing: first fix what reports nowhere (tags with no conversion, forms never tested), then add the missing events.
- **Constraint:** capacity: add `days_to_next_free_slot` and `jobs_turned_away_30d` to the weekly read; inventory: add stock cover to the weekly read.
- **Sub-modules:** cookieless visit counter On if consent blocks analytics; AI-answer panel is P3.

### M04 Change management and experiments
- **On/off:** always On.
- **Level:** P1.
- **Emphasis:** from zero, items built before the launch date are recorded as initial builds under one launch brief; the per-change brief gate starts at launch. Existing: the gate starts at D7; the first pass lists every recent unmeasured change in `changes/UNMEASURED.md`.
- **Sub-modules:** drop guard is P3.

### M05 Truth, claims, consent and compliance
- **On/off:** always On.
- **Level:** P1.
- **Emphasis:** regulated claims flag yes (textile labelling, sustainability claims, health, licences, children's data): official-source check first. Existing: audit legacy content (pinned posts, top pages) before writing new claims. Consent method by region from CON-11.
- **Sub-modules:** public-presence freeze runbook On everywhere; the real-photo privacy check On wherever photos of customers, premises or screens appear.

### M06 Website and technical foundation
- **On/off:** On if `has_site` is yes or a site or store is planned within 90 days. Otherwise Off.
- **Level:** P1.
- **Emphasis:** from zero: build the foundation right (catalog data file, schema from verified facts, honest forms, environment gating). Existing: honesty pass: test every form and checkout end to end, check previews are not indexed, compare schema against facts.
- **Constraint:** attention: choose the simplest platform route and avoid custom work; cash: stay on the existing platform plan.
- **Sub-modules:** forms and signed delivery On if forms exist; migration runbook On only if a platform change is planned; performance and accessibility baselines are P2; product schema and merchant feed On for e-commerce.
- **Turn on when (Off):** a website or store is decided; until then M07, M09, M13 are the route (no-website path).

### M07 Search, entity and AI-answer visibility
- **On/off:** On if the business has any online presence (site, profile, listing, marketplace page). Off only with none; then Turn on when: the first profile or page goes live.
- **Level:** P1.
- **Emphasis:** entity facts and `sameAs` for every official profile; Search Console and Bing Webmaster verified; titles in the buyer's words for one main intent per page; page-to-query map with demand and margin gates. Local businesses: do not build city pages without data. E-commerce: category and product naming, vocabulary in three registers (expert, everyday, occasion).
- **Constraint:** capacity: keep to entity and accuracy work (no push for more demand); demand: full P1.
- **Sub-modules:** programmatic pages P3 only; AI-answer panel P2 or P3.

### M08 Local presence
- **On/off:** On if `has_location_or_area` is yes (local-service, service-area, or any model with a regular physical shop, showroom or market presence). Otherwise Off; Turn on when: a physical location, a regular pop-up, or a service area is added.
- **Level:** P1.
- **Emphasis:** one canonical fact sheet; profile accuracy; address rules (display or hide the address; service area versus an unadvertised extra-charge zone); no thin city pages.
- **Sub-modules:** citation cleanup P2; map-rank tracking only through a tool value test (P3).

### M09 Content and social media
- **On/off:** On for all models. The scope is set by constraint and model.
- **Level:** P1.
- **Emphasis:** account hygiene (business accounts, not personal), approval rule, QA gate (a reviewer from a different model passes every script, title and caption), claims screen, one weekly performance table. E-commerce and creator: content is a primary acquisition route, so a weekly cadence and a runway target. Service models: proof content from real jobs (with privacy check). B2B and professional: expertise content at low cadence.
- **Constraint:** attention or capacity: minimal cadence (the smallest the founder can approve in 30 minutes a week); cash: real content only, no AI filler, no paid tools; demand: full cadence.
- **Sub-modules:** AI-generated filler content off until a real-content routine exists (P3 experiment); auto-posting off until the QA gate shows a stable pass rate in approval mode.

### M10 Messaging, DMs and customer response
- **On/off:** On for all models.
- **Level:** P1.
- **Emphasis:** reply library per intent, native auto-replies first, one inbox, response-time target and measurement, authority matrix, honest "sent" states. E-commerce: transactional messages automatic (order, shipping, delivery), lifecycle messages from approved templates, size and fit answers. Service: booking confirmations and reminders automatic.
- **Constraint:** capacity or attention: M10 is first in P1.
- **Sub-modules:** missed-call capture with one disclosed informational text On if `phone_led`; DM inbox On if social accounts are used for enquiries; proactive status updates On for e-commerce (transactional) and for service jobs with travel; browser-bot replies never.

### M11 Reviews, reputation and proof
- **On/off:** On if the business has customers or expects its first customer within 90 days.
- **Level:** P1.
- **Emphasis:** compliant ask (everyone, same wording, no incentives, never suggest the text), timing at the moment of delight, send rate tracked. From zero: build the ask before the first shipment or job. B2B: case studies and references instead of public reviews.
- **Sub-modules:** proof library from verified facts (P2).

### M12 Lead and customer management
- **On/off:** On for all models. Scope: lead-based models (local-service, service-area, b2b, professional-service, saas with sales): full lead and customer lifecycle. E-commerce and creator: customer data subset (customer record, consent state, source on first order, repeat flags, import hygiene).
- **Level:** P1.
- **Emphasis:** every lead or order lands in one system you actually work in; a lead is not a customer; obligations queue (paid but not fulfilled escalates after 3 days); self-qualifying intake.
- **Constraint:** capacity or attention: triage and obligations queue first.
- **Sub-modules:** missed-call capture On if `phone_led`; voice-note to record and texting hand-off On for field-service; agent access through a scoped, audited connector P2.

### M13 Outreach, partnerships and marketplaces
- **On/off:** On only if (a) `sells_in_marketplaces` is yes, (b) wholesale, stockists, affiliates or referral partners already exist, or (c) the main constraint is demand and the P1 gate has passed. Otherwise Off; Turn on when: the first marketplace listing or partner is planned and its payout and analytics are ready, or the P1 gate has passed and the constraint is demand.
- **Level:** P1 if a marketplace or partner program is already running (payout, analytics and a truth gate first); otherwise P2.
- **Constraint:** capacity or cash: Off; inventory: wholesale only with stock cover.
- **Sub-modules:** cold outreach (b2b, professional) On at P2 with caps and public-source verification; marketplace discipline (one listing per exact searched item, truth gate); partner program On only with evidence levels and staged trust.

### M14 Paid acquisition
- **On/off:** On for all models as a gate: the P1 deliverables are the written restart conditions, the kill rule, and the check that no spend runs before M03's closed-loop test passes. Actual spend is a separate sub-module that stays Off until its gate passes.
- **Level:** P1.
- **Spend gate (all must hold):** M03 closed-loop test passed; written kill rule; spend limit approved by the founder; and by model: service models: capacity is not the main constraint or lead response meets target; product models: conversion baseline over 14 days and stock cover of at least 6 weeks on the promoted items.
- **Constraint:** capacity, cash: spend Off; inventory: spend gated on stock cover; demand: spend allowed after the gate; attention: spend allowed only with a capped burst and read-back.
- **Sub-modules:** new ad platforms Off until pixels or conversion data exist there; optimise on the deepest real outcome (sale or booked job), not clicks.

### M15 Offer, product and positioning
- **On/off:** On for all models.
- **Level:** P1.
- **Emphasis:** positioning and voice files approved; claim (truth gate) versus promote (evidence gate); profit per unit of the scarcest resource (hours, inventory, cash). E-commerce and apparel: size and fit truth, catalog structure, drop or collection pipeline with stage gates. Service: broad door, specialist proof; price per hour of scarce capacity.
- **Sub-modules:** discovery pipeline for new offers P2; experience programme P3.

### M16 Pricing, unit economics, tools and cost
- **On/off:** On for all models.
- **Level:** P1.
- **Emphasis:** the founder sets every price; the AI never computes final money in free text. Pricing method file; every paid tool has a value test with keep conditions and a decision date. E-commerce and apparel: landed cost per unit (product, freight, duty, packaging, return cost), price floors, payment fee model. Service: price by scarce hours, call-out and emergency rules.
- **Constraint:** cash or inventory: M16 is first in P1.
- **Sub-modules:** monthly cost watch P2; per-SKU or per-service contribution margin P3.

### M17 Business review and competitive intelligence
- **On/off:** On for all models.
- **Level:** P1 (one competitor teardown before launch or within the first month); business review P2.
- **Emphasis:** capacity-limited businesses: run the first business review early (a short one) to confirm the constraint.
- **Sub-modules:** external-idea intake On; side-business parking On when AMB-06 lists new lines; ideas brief P3.

### M18 Automation, AI workforce and safety
- **On/off:** On for all models.
- **Level:** P1: the automation registry and the kill switch only.
- **Emphasis:** existing business: reconcile against every platform (done at D2) and fix the `unexplained` rows. From zero: register every automation as it is created.
- **Constraint:** attention: nothing beyond P1 until the registry and kill switch pass.
- **Sub-modules:** multi-agent roles Off (P3, only after a one-agent comparison on the same tasks); scheduled work windows and deep research P3; model routing P2.

## 4. Worked activation A (*Synthetic example.*): Kestrel Apparel, from zero

**Classification (from `plan/classification.md`).** Stage `from-zero`; model `e-commerce` (apparel); main constraint `cash`, runner-up `inventory`; demand not measurable yet (re-check 30 days after launch). Flags: has_site yes (building), has_location_or_area no, phone_led no, ships_products yes, sells_in_marketplaces no, repeat_customers unknown, regulated_claims yes (textile labelling, sustainability wording).

**`plan/activation.md`**

| Module | On/Off | Level | Reason |
|---|---|---|---|
| M01 Operating record | On | P1 | Always on. Record built at D0; decision cards short (founder has 15 hours a week). |
| M02 Verification and quality | On | P1 | Always on. Site build will have guard tests; manual twins until the build exists. Release path sub-module On once the store is built. |
| M03 Measurement and attribution | On | P1 | Always on and first. From zero: purchase event with server-side confirmation, UTM table and source on every order must exist before launch. Weekly read adds stock cover. |
| M04 Change management and experiments | On | P1 | Always on. Pre-launch builds recorded under one launch brief; per-change brief gate starts at launch. |
| M05 Truth, claims, consent and compliance | On | P1 | Always on. Regulated claims yes: official-source check on textile labelling and sustainability wording first; "sustainable" is on the never-say list until paperwork exists. Consent method by customer region. |
| M06 Website and technical foundation | On | P1 | has_site yes (building). Build the catalog data file, product schema from verified facts, honest checkout and contact form, previews not indexed. Merchant feed and product schema On. Migration runbook Off (no platform change planned). |
| M07 Search, entity and AI-answer visibility | On | P1 | Online presence exists (domain and handles). Entity facts, `sameAs`, Search Console and Bing verified before launch; one main query per page; collision check on the name. AI-answer panel P2. |
| M08 Local presence | Off | - | No location or area; sells only online. Turn on when: a regular pop-up, shop or showroom is added. |
| M09 Content and social | On | P1 | Content is the lowest-cost acquisition route under a cash constraint. Real content only, no AI filler, no paid tools; weekly cadence the founder can approve in 30 minutes; QA gate; approval mode, no auto-posting. |
| M10 Messaging and customer response | On | P1 | Transactional messages (order, shipping, delivery) automatic from approved templates; reply library with size and fit answers; native auto-replies; missed-call capture Off (not phone-led). |
| M11 Reviews, reputation and proof | On | P1 | First customers expected within 90 days. Build the compliant review ask before the first shipment: asked once after delivery, same wording, no incentive. |
| M12 Lead and customer management | On | P1 | Customer data subset only: customer record, consent state, source on first order, repeat flag, import hygiene. Lead lifecycle Off (no lead-based sales). |
| M13 Outreach, partnerships, marketplaces | Off | - | No marketplace listing or partner exists; cash constraint rules out listing fees and sample costs. Turn on when: P1 gate passed and cash allows a marketplace listing, or a stockist asks to carry the line (payout and analytics ready first). |
| M14 Paid acquisition | On | P1 | Gate only: write the restart conditions and kill rule. Spend Off: cash is the main constraint, no conversion baseline, and best-selling sizes have under 6 weeks of cover. Spend turns on when all hold: M03 closed loop passed, 14 days of conversion data, 6 weeks of cover, founder-approved spend limit. |
| M15 Offer, product and positioning | On | P1 | Positioning and voice files approved; truth gate before promote gate; size and fit truth file (size chart, fit model, garment measurements); drop pipeline with stage gates for the second run. |
| M16 Pricing, unit economics, tools and cost | On | P1 | First module of the plan (cash). Landed cost per unit (garment, freight, duty, packaging, expected returns), price floors, payment fee model, value test for every paid tool, cash plan so each production run funds the next. |
| M17 Business review and competitive intelligence | On | P1 | One competitor teardown (three named competitors) before launch; business review is P2. Side-business parking On (founder mentioned a second collection). |
| M18 Automation, AI workforce and safety | On | P1 | Registry and kill switch only. Registry starts empty and each automation (order emails, newsletter flows) is added when built. Multi-agent Off. |

**Order of P1 work (from emphasis):** M16 and M03 first, then M05, M06, M07, M15, M10, M11, M09, M17, M18, M04, M12, M14 gate last.

## 5. Worked activation B (*Synthetic example.*): Harbor Lane Plumbing, established local service

**Classification.** Stage `established`; model `service-area`; main constraint `capacity`, runner-up `attention`. Flags: has_site yes, has_location_or_area yes (25-mile service area), phone_led yes, ships_products no, sells_in_marketplaces no, repeat_customers yes, regulated_claims yes (licence and insurance wording).

**`plan/activation.md`**

| Module | On/Off | Level | Reason |
|---|---|---|---|
| M01 Operating record | On | P1 | Always on. Existing notes folded in as `founder-stated` rows; owner's attention is the runner-up, so decisions go as one-line cards with a weekly batch. |
| M02 Verification and quality | On | P1 | Always on. Site has no code build; manual twins used; release path Off (trigger: first custom code). |
| M03 Measurement and attribution | On | P1 | Always on and first. Unknown source is 53% of leads; the missed-call count is not measured. Install call logging, source capture on the booking form, "how did you hear about us" as `customer-said`; test every contact path. Weekly read adds days to next free slot and jobs turned away. |
| M04 Change management and experiments | On | P1 | Always on. Gate starts at D7; the first pass lists recent unmeasured site and profile edits in `changes/UNMEASURED.md`. |
| M05 Truth, claims, consent and compliance | On | P1 | Always on. Regulated claims yes: licence and insurance wording from the official register; audit legacy pinned posts and the top pages first; text-message consent for missed-call capture. |
| M06 Website and technical foundation | On | P1 | has_site yes. Honesty pass: every form tested end to end and delivering to the inbox actually worked; previews not indexed; schema against the entity facts. Performance baseline is P2. |
| M07 Search, entity and AI-answer visibility | On | P1 | Online presence exists. Entity facts and `sameAs`; Search Console and Bing verified; titles in the buyer's words. Capacity is the main constraint, so no push for more demand: accuracy work only; no city pages. |
| M08 Local presence | On | P1 | has_location_or_area yes. Canonical fact sheet; profile accuracy; service-area rules (public area versus extra-charge zone not advertised); citations P2. |
| M09 Content and social | On | P1 | Minimal: capacity constraint and attention runner-up. Account hygiene, approval rule, claims screen, one post a week from real jobs with the privacy check; no AI filler. |
| M10 Messaging and customer response | On | P1 | First in the plan. Reply library, native auto-replies, one inbox, response-time target and measurement; missed-call capture On (phone-led) with one disclosed informational text; booking confirmations and reminders automatic. |
| M11 Reviews, reputation and proof | On | P1 | 212 public reviews exist but no ask is recorded, so the send rate is `not-measured`: build the compliant ask (every customer, same wording, no incentive) and log the sends. |
| M12 Lead and customer management | On | P1 | Full lead and customer lifecycle. Leads sit in three places (phone log, form inbox, notebook): one system; obligations queue (paid, not completed escalates after 3 days); triage rules to protect technician hours; missed-call capture On. |
| M13 Outreach, partnerships, marketplaces | Off | - | No marketplace or partner program; capacity is the main constraint, so more demand from outreach would not help. Turn on when: `days_to_next_free_slot` is 3 or less for 4 consecutive weeks. |
| M14 Paid acquisition | On | P1 | Gate only. Spend Off: capacity is the main constraint and M03's closed-loop test has not passed. Spend turns on when both: closed loop passed and `days_to_next_free_slot` at or under 3 for 4 consecutive weeks, with a founder-approved limit. Any ad campaign found at D2 is raised for a pause decision in D6. |
| M15 Offer, product and positioning | On | P1 | Broad door, specialist proof; contribution per technician hour by job type (the scarce resource), to stop low-value jobs filling the calendar. Voice file and claim versus promote gates. |
| M16 Pricing, unit economics, tools and cost | On | P1 | Founder sets prices; pricing method by hour and job type with call-out and emergency rules; value test for every subscription found at D2 (dispatch, call tracking, scheduling). |
| M17 Business review and competitive intelligence | On | P1 | One competitor teardown within the first month; a short first business review early to confirm the constraint (capacity versus attention); ideas capped to the bottleneck. |
| M18 Automation, AI workforce and safety | On | P1 | Registry and kill switch only. D2 found one `unexplained` automation: an old review-request email flow still sending from a former employee's mailbox; its pause decision is taken in D6. Multi-agent Off. |

**Order of P1 work:** M10, M12, M03, M18 (fix the unexplained row), M05, M06, M08, M11, M16, M15, M07, M09, M17, M04, M14 gate last.

## 6. Quick check for the second reader (D5-3)
Re-derive three rows without looking at the table: (1) M08 for a business with no location: Off, trigger named. (2) M14 for a capacity-limited service: On at P1 as a gate, spend Off. (3) M13 for a from-zero e-commerce brand with no partners and a cash constraint: Off, trigger named. If your derived rows differ from `plan/activation.md`, find the rule that explains the difference or fix the row.
