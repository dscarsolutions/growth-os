# M14 — Paid acquisition

> **Applies to:** all models, gated: no paid spend until the gate in M14-R03 passes · **Default levels:** P1 (gate and kill rule written; no spend before the gate), P2 (one capped burst with read-back), P3 (incrementality test before scaling) · **Depends on:** M02, M03, M05, M12, M16 · **Framework version:** 1.0.0

## 1. Purpose

Spend money on ads only when the business can see what the spend produced, can serve the customers it brings, and has decided in advance when to stop. The module stops three failures: buying leads or visitors that cannot be traced to a sale; buying more demand than the business can fulfil; and judging campaigns by cheap clicks instead of the deepest real outcome.

## 2. When it applies

Paid acquisition is allowed for every model after the gate passes. Until then the module's answer is "no spend".

| Situation | What to do |
|---|---|
| Measurement is not closed-loop (M03 first P1 criterion not met) | No spend. Build M03 first. Use organic channels (M07, M09, M13). |
| Service or lead model, constrained by capacity (founder hours, crew, calendar) | Gate on capacity (R04a). Do not buy leads that lengthen a waiting list. Fix follow-up and conversion first (M12, M17-R10). |
| Product or e-commerce model, constrained by inventory | Gate on stock depth and conversion (R04b). Do not advertise out-of-stock or thin-stock items. |
| Cash is the constraint | Cap each burst at an amount the founder can lose entirely. Prefer retargeting existing intent to cold prospecting. |
| From zero, no traffic or sales yet | Do not start with ads: you have no conversion data to optimise on. Get the first organic orders and events verified, then run a small burst. |
| Existing, ads currently running with no verified conversions | Pause (R01), write restart conditions, then follow Part A. |
| Demand is the constraint and measurement passes | Run capped bursts (R02) on one platform; read back; scale only after an incrementality check (P3). |

Paid acquisition does not apply when the founder will not allow spend. Record "Off: no paid acquisition" in `plan/activation.md` and keep R01 and R03 as the standing gate.

## 3. Rules

### M14-R01 — Ads off by written restart conditions
`[D-IMPLEMENTED]` When ads are paused, write the restart conditions in the project file before anyone can start them again: the capacity or stock condition, the unpaid-work or cash condition, the measurement condition, and the date for the next review. Ads restart only when every condition is true and the founder approves the exact campaign (`templates/ads-gate-checklist.md`).
- **Why:** Ads were turned off to work through existing leads. Without written conditions the restart depends on mood and memory.
- **Evidence:** Source business (a local mobile service business, 2026): ads were paused by the founder, with four restart conditions drafted (open leads under a small number and none older than 7 days; no uninvoiced work or long-overdue invoices; at least 3 free weekdays in the next 7; every new lead carries a source note). Built and used as a decision gate; no outcome measured, because no spend followed.

### M14-R02 — Short capped bursts with a pre-set keep or kill rule
`[D-IMPLEMENTED]` Run paid tests as bursts: one platform, one objective, a fixed duration (7 days is a good start), a fixed daily cap and a total cap the founder approves. Write the keep rule and the kill rule before launch (`templates/ad-burst-brief.md`): keep only if the burst returns at least the minimum number of paid orders or the minimum cash collected; stop at once on the kill triggers. Do not extend a burst, raise the cap or add budget during the window.
- **Why:** An open-ended test turns into a habit and cannot be judged. A rule written before the result cannot be bent by the result.
- **Evidence:** Source business (a local mobile service business, 2026): the burst rule (7 days, fixed small daily cap, keep only on a minimum of paid jobs or cash) was written as the restart plan. Built and used as a rule; no burst has run under it, so no outcome is measured.

### M14-R03 — Gate spend on measurement (all models)
`[D-IMPLEMENTED]` Do not spend on ads until M03's closed-loop criterion passes: at least one real or test purchase or lead traced from the ad click to the recorded sale or lead with the source captured automatically, and the conversion events verified in the platform's debug or test view. Every new lead or order from a burst carries a source note.
- **Why:** Without tracking, a burst cannot be judged and spend cannot be tied to sales.
- **Evidence:** Source business (a local mobile service business, 2026): ads ran with no pixel or conversion labels and every one of 146 leads had an unknown source, so the campaign's profitability could not be computed. The gate was written afterwards.

### M14-R04 — Gate spend on capacity (services) or on inventory and conversion (products)
`[D-IMPLEMENTED]` Add a second gate by model.
(a) Services and lead models: spend only when capacity exists: open leads below a stated number with none older than 7 days, free calendar days in the next 7 business days, no unpaid completed work.
(b) Product and e-commerce models: spend only on items with stock depth for the expected orders (stock covers at least the expected burst orders plus the usual weekly sales) and on pages whose conversion rate is known and above the floor in the burst brief; check fulfilment time and returns.
- **Why:** The capacity cap for a service is hours; for a product it is inventory, fulfilment and a page that converts. Spend beyond the cap wastes money and damages customers' experience.
- **Evidence:** Source business (a local mobile service business, 2026): ads in the first month produced more leads than one technician could handle and leads piled up; the founder was booked about a week ahead. The capacity condition is the response; the stock and conversion variant for products is the same logic applied to the scarce resource and has no local result.

### M14-R05 — Optimise on the deepest real outcome
`[D-OBSERVED]` Judge a campaign on the deepest outcome the business records: paid orders and contribution for products, booked and paid jobs for services, qualified meetings for B2B, paid subscriptions for SaaS. Do not judge on taps, clicks, add-to-cart or platform-reported cheap actions. When the platform allows, set the campaign's optimisation event to the deepest event that has enough volume.
- **Why:** Cheap top-funnel actions can rise while real outcomes fall. Only the deepest outcome decides profit.
- **Evidence:** Source business (a local mobile service business, 2026): one call campaign produced about 145 call taps, about 41 calls over 20 seconds and 25 calls over a minute; cost per call over a minute rose about 4 times after launch week (platform-reported, own calculation); bookings were never recorded, so profitability is unknown.

### M14-R06 — Compare placements on real outcomes, small samples labelled
`[D-OBSERVED]` Compare placements, audiences and creatives on the deepest outcome, not on clicks. Label every comparison with its sample size and say "platform-reported" when the number comes from the ad platform only. Treat a small-sample difference as a hypothesis for the next burst, not a decision.
- **Why:** Taps are not quality. A placement can win on clicks and lose on real outcomes.
- **Evidence:** Source business (a local mobile service business, 2026): one placement cost about half as much per call over a minute as another (11 and 10 such calls respectively, platform-reported, small sample); the placement with more taps produced fewer real calls.

### M14-R07 — No new ad platform without a pixel and conversion data
`[D-REJECTED]` Do not open a new ad platform or ad product until the business has the platform's pixel or tag and conversion events working and verified, and a pass rule for a capped test.
- **Why:** A new platform with no conversion data cannot be judged and drains the founder's attention.
- **Evidence:** Source business (a local mobile service business, 2026): a second platform's ads campaign was drafted with a minimum spend cap, assessed against the first platform's results and never run (deferred).
- **Do instead:** Finish the closed-loop measurement on the current platform; draft the new platform's burst brief with the pixel step listed first; run it only after R03 passes for that platform.

### M14-R08 — Send conversions through the browser pixel and the server-side API, deduplicated
`[EXT]` For Meta, install the pixel and the Conversions API for purchase, lead or equivalent deep events, send the same event ID from both so the platform deduplicates, and verify in the platform's Test Events view. Pass only the customer fields the consent state allows (M05).
- **Why:** Browser-only tracking loses events to blockers and browser limits. A server event with a shared ID restores coverage without double counting, so optimisation sees real outcomes.
- **Source:** Meta for Developers, "Conversions API" documentation (https://developers.facebook.com/docs/marketing-api/conversions-api/) · **Verify by:** 2027-05-31

### M14-R09 — Google Ads: import or tag deep conversions and verify them
`[EXT]` For Google Ads, set up conversion tracking for the deepest event (purchase, qualified lead), use enhanced conversions or an offline conversion import where leads close off-site, and confirm the conversion status shows as recording. If the account imports from analytics, confirm the analytics event passes the debug view first.
- **Why:** Google Ads optimises on the conversions it records, so an unverified or shallow conversion trains it on the wrong outcome. Verifying in the debug view first prevents wasted spend.
- **Source:** Google Ads Help, "About conversion tracking" and "About enhanced conversions" (https://support.google.com/google-ads/); Google Analytics Help, "Monitor events in DebugView" (https://support.google.com/analytics/answer/7201382) · **Verify by:** 2027-05-31

### M14-R10 — TikTok: pixel with the Events API
`[EXT]` For TikTok ads, install the TikTok Pixel and use the Events API for server-side events with a shared event ID for deduplication; verify the events in TikTok Events Manager's test tool before spending.
- **Why:** The same logic applies on TikTok: a browser pixel plus server events with deduplication gives the platform complete, deep conversion data. Test the events before spending.
- **Source:** TikTok for Business, "Events API" and "TikTok Pixel" documentation (TikTok Business Help Center; use the current article for your region) · **Verify by:** 2027-05-31

### M14-R11 — Know each platform's attribution window and report your own numbers beside it
`[EXT]` Record the attribution window and model the platform uses (click and view windows differ by platform and change over time) in the burst brief. Compare platform-reported conversions with your own recorded orders and leads (M03 source classes); where the two differ, report both and decide on your own records.
- **Why:** Platforms count conversions with their own windows and models, and those numbers differ from your records. Reporting both stops the platform from grading its own work.
- **Source:** Meta Business Help Center, "About attribution settings"; Google Ads Help, "About attribution models"; TikTok Business Help Center, "About attribution" (current articles, each publisher) · **Verify by:** 2027-05-31

### M14-R12 — Respect the learning phase and change budgets rarely
`[EXT]` Platforms run a learning period after launch or a significant edit, and results in it are unstable. Do not edit targeting, creative or budget by large amounts during the learning period unless a kill trigger fires. Record each edit in the burst log.
- **Why:** Edits during the learning period reset or distort the platform's optimisation, so results cannot be judged. Logging each edit keeps the burst readable.
- **Source:** Meta Business Help Center, "The learning phase"; Google Ads Help, "About bid strategy statuses" (learning status) (current articles, each publisher) · **Verify by:** 2027-05-31

### M14-R13 — Ads must comply with the platform's advertising policies
`[EXT]` Before launching, check ad creative and landing pages against the platform's advertising policies: prohibited and restricted content, personal-attribute claims, misleading claims and before/after images, landing-page match, and any claim about product materials (M05 claims file). Keep the approved version bound to the founder's approval.
- **Why:** Rejected ads, disabled accounts and misleading claims cost money and trust. Checking creative and landing pages against current policy and the claims file before launch avoids both.
- **Source:** Meta Advertising Standards (https://transparency.meta.com/policies/ad-standards/); Google Ads policies (https://support.google.com/adspolicy/); TikTok Advertising Policies (TikTok for Business, Advertising Policies) · **Verify by:** 2027-05-31

### M14-R14 — Honour consent before using ad tracking
`[EXT]` Where law requires consent for advertising cookies or tracking (for example the EU and UK), load ad pixels and send user data only after the consent state allows it, and pass the consent signal to the ad platform where the platform supports it.
- **Why:** Firing ad tags before consent breaks privacy law in regions that require it and can invalidate data. Passing the consent signal keeps measurement lawful.
- **Source:** Google, "Consent Mode" documentation (Google Tag Platform, https://developers.google.com/tag-platform/security/guides/consent); Meta Business Help Center, "About consent for data use"; the applicable regulator's cookie guidance · **Verify by:** 2027-05-31

### M14-R15 — Disclose paid endorsements in ads and sponsored content
`[EXT]` When an ad uses an endorsement, testimonial or paid creator content, show the material connection clearly and use only real, substantiated endorsements. Do not use fabricated testimonials, fake reviews or undisclosed paid content.
- **Why:** Ads that use endorsements are covered by endorsement rules, and fake or undisclosed ones carry legal risk. Real, disclosed endorsements are also easier to defend.
- **Source:** U.S. Federal Trade Commission, Endorsement Guides, 16 CFR Part 255 (https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255) and "Disclosures 101 for Social Media Influencers" (https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers) · **Verify by:** 2027-05-31

## 4. Procedure

### Part A — Decide whether to spend (every time)
1. Open `templates/ads-gate-checklist.md`. Fill every line with evidence (exports, not memory).
2. Measurement gate (R03): trace one purchase or lead from ad click to record. If you cannot, stop. Write the fix and date in `metrics/readings.csv` as `not-measured`.
3. Model gate (R04): services: count open leads, oldest lead age, free capacity days. Products: stock depth for expected orders, page conversion rate, fulfilment time. If any fails, stop.
4. Platform gate (R07): is this platform new to the business? If yes, complete its pixel steps first.
5. Decide the objective: the deepest outcome with enough volume (R05).
6. If all gates pass, write the burst brief (Part B). If a gate fails, record the reason and the restart condition (R01).

### Part B — Plan the burst
1. Fill `templates/ad-burst-brief.md`: platform, objective and optimisation event, audience, creative IDs, landing page, duration, daily cap, total cap, attribution window, baseline of the metric, keep rule, kill rule, rollback.
2. Check creative and landing page against the claims file (M05) and platform policies (R13, R15). Use `prompts/ad-claims-and-policy-reviewer.md` in a fresh context.
3. Create the change brief (M04) with the same pass and fail rules; two live briefs on the same asset cannot overlap.
4. Founder approval card with the exact version (campaign settings, creative, caps).
5. Launch. Verify the live campaign matches the approved settings (live-check).

### Part C — During the burst
1. Check daily, read-only: spend vs cap, kill triggers, events recording, policy status.
2. Do not edit beyond what R12 allows. Log each edit.
3. If a kill trigger fires, pause the campaign and record why.

### Part D — Read back
1. After the window, export from the platform and from your own records.
2. Fill the read-back: spend, deepest outcomes (platform and own records), cost per outcome, contribution after cost (M16), keep or kill result against the pre-set rule.
3. Decision: keep (one more capped burst allowed), kill (back to gate), or inconclusive (fix measurement, do not scale).
4. Record the result as `LOCAL-PROVEN`, `LOCAL-OBSERVED` or `LOCAL-REJECTED` in the evidence ledger.

### Part E — Before scaling (P3)
1. Run an incrementality check before raising spend: a holdout (geography, audience or time-based pause) or a before-and-after read with a control, written as a change brief with a pass rule.
2. Scale in steps no bigger than the brief allows, each with a new cap and keep rule.

## 5. Templates and prompts

Templates:
- [`templates/ads-gate-checklist.md`](templates/ads-gate-checklist.md)
- [`templates/ad-burst-brief.md`](templates/ad-burst-brief.md)
- [`templates/ad-burst-readback.md`](templates/ad-burst-readback.md)
- [`templates/ads-restart-conditions.md`](templates/ads-restart-conditions.md)

Prompts:
- [`prompts/ad-claims-and-policy-reviewer.md`](prompts/ad-claims-and-policy-reviewer.md)
- [`prompts/ad-burst-readback-writer.md`](prompts/ad-burst-readback-writer.md)

Skills: [`change-impact-brief`](../../skills/change-impact-brief/SKILL.md) · [`claims-check`](../../skills/claims-check/SKILL.md) · [`approval-preview`](../../skills/approval-preview/SKILL.md) · [`live-check`](../../skills/live-check/SKILL.md)

## 6. Reference implementations

- [RI04 — conversion event layer](../../reference-implementations/RI04-conversion-event-layer/SPEC.md): capability needed: the deep events (purchase, lead) fire once with a shared event ID, in the browser and on the server.
- [RI07 — attribution classes](../../reference-implementations/RI07-attribution-classes/SPEC.md): capability needed: every order or lead gets a source class so ad-driven outcomes are separable from the rest.
- [RI05 — consent by region](../../reference-implementations/RI05-consent-by-region/SPEC.md): capability needed: ad tags load only when consent allows (R14).
- [RI12 — safety gate for irreversible actions](../../reference-implementations/RI12-safety-gate-irreversible-actions/SPEC.md): capability needed: block spend changes without a matching approval.

## 7. Worked example

*Synthetic example.* Kestrel Apparel asks to "try Instagram ads" after 5 weeks of organic orders.

1. **Gate.** The AI fills the checklist. Measurement: the purchase event fires in the browser but the server event is missing; the debug view shows the purchase only for 6 of 9 test orders. Result: gate fails. The AI writes "Ads: off. Restart conditions: server purchase event verified on 5 of 5 test orders; the hero product has at least 120 units in stock; product page conversion rate known for 14 days; next review in 10 days."
2. **Fix.** M03 work adds the server event and deduplication; 5 of 5 test orders pass, evidence EV-0041.
3. **Model gate (product).** Hero linen shirt: 150 units; expected burst orders about 20; weekly organic sales about 12, so stock covers 150 vs 20 + 12. Page conversion 2.1% over 14 days. Passes.
4. **Burst brief.** Platform: one; objective: purchase; window 7 days; daily cap 1/7 of the total cap the founder approves; keep rule: at least 8 purchases and contribution after ad cost above zero; kill triggers: spend 60% of the cap with 0 purchases, or event stops recording.
5. **Review** flags one creative that says "the softest linen on the market" (not in the claims file). Replaced with an approved claim.
6. **Approval** quotes the founder on the exact campaign export hash.
7. **Read-back.** Platform: 11 purchases; own records: 9 orders with the ad source; contribution after ad cost positive by a small amount. Decision: keep one more burst of the same size. Label `LOCAL-OBSERVED`. P3 incrementality check is required before raising the cap.

See [`examples/example-ad-burst-readback.md`](examples/example-ad-burst-readback.md).

## 8. Failure modes and anti-patterns

| Failure | Detect early | Fix |
|---|---|---|
| Spending with unknown lead or order sources | Source share "unknown" above the level in M03; no verified event | Pause; R03 |
| Buying leads the business cannot serve | Leads open longer than 7 days; waiting list grows | Pause; R04a; fix follow-up first |
| Advertising low-stock items | Stock under the burst's expected orders | Remove the item or restock first; R04b |
| Judging on clicks or taps | Read-back has no deepest outcome | Re-do read-back on the deepest outcome; R05 |
| Open-ended campaigns | No end date or cap in the brief | Pause until the brief is complete; R02 |
| Editing during the learning period | Many edits in the burst log | Revert to approved settings; R12 |
| New platform with no pixel | Draft campaign lists no pixel step | R07 |
| Platform numbers taken as truth | No own-records column in the read-back | R11 |

## 9. Metrics

| Metric | How | How often | A result is |
|---|---|---|---|
| Spend vs cap | platform export | daily during a burst | never above the approved cap |
| Deepest outcomes (orders, booked jobs) from ads | own records by source class | at read-back | counted per burst |
| Cost per deepest outcome | spend ÷ outcomes | at read-back | compared with contribution per outcome (M16) |
| Contribution after ad cost | M16 contribution minus spend | at read-back | above zero to keep |
| Platform-reported vs own-records gap | both columns | at read-back | reported with both numbers |
| Event health | debug or test view | before launch and daily | recording |
| Stock cover or capacity cover | stock ÷ expected orders; free days | before launch | above the gate |

## 10. Done criteria

### P1
- [ ] **M14-P1-01** The ads gate checklist is filled for each platform in use or planned, each line citing an export or test result. *Evidence:* export
- [ ] **M14-P1-02** No ad account shows spend in the last 30 days unless the closed-loop criterion of M03 passed before the first spend date (compare the platform spend export with the M03 evidence row date). *Evidence:* export
- [ ] **M14-P1-03** Written restart or start conditions and a written kill rule exist in `knowledge/` or the project file and are approved by a decision row. *Evidence:* approval
- [ ] **M14-P1-04** Every ad account or campaign that can spend is listed in `knowledge/automation-registry.md` with an owner and an off switch. *Evidence:* file

### P2
- [ ] **M14-P2-01** One capped burst has run with a brief containing the cap, duration, keep rule and kill rule written before launch. *Evidence:* brief
- [ ] **M14-P2-02** The read-back reports spend, deepest outcomes from own records and cost per outcome, and states keep, kill or inconclusive against the pre-set rule. *Evidence:* read-back
- [ ] **M14-P2-03** Creative and landing pages for the burst passed a claims and policy review by a reviewer who is not the author. *Evidence:* review
- [ ] **M14-P2-04** The live campaign settings were compared with the approved version after launch. *Evidence:* live-check

### P3
- [ ] **M14-P3-01** An incrementality test (holdout or controlled before-and-after) is briefed and read back before any spend increase above the first burst's cap. *Evidence:* read-back
- [ ] **M14-P3-02** Any new ad platform has its pixel and conversion events verified before its first spend and a capped burst brief. *Evidence:* test-report

## 11. Dependencies, cost and effort

- Depends on M03 (events and attribution), M05 (claims, consent), M12 (follow-up and capacity), M16 (contribution), M04 (briefs), M18 (registry, freeze).
- Cash: the burst cap the founder approves. Effort: gate and brief about 2 hours for the AI; founder approval 10 minutes; read-back 1 hour.
- Tools: an ad account, a pixel or tag, a server event path, an analytics debug view. No product is required.

## 12. Adapters

See [`../../adapters/ads/README.md`](../../adapters/ads/README.md) for how the gate, brief and read-back map to common ad platforms, and [`../../adapters/analytics/README.md`](../../adapters/analytics/README.md) for event verification.

## 13. Review date

Re-verify every `[EXT]` rule by **2027-05-31**: platform conversion API documents, attribution windows, learning-phase behaviour, advertising policies, consent mode and FTC guidance. Platform documents change often; open each source and compare before relying on it.
