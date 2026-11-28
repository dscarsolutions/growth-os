# M13 — Outreach, partnerships and marketplaces

> **Applies to:** conditional by model, with four independent sub-parts: A cold outreach, B partner/creator/affiliate programs, C wholesale and stockists, D marketplaces · **Default levels:** P1 (only the marketplace sub-part, only if a marketplace is active), P2 (one outreach or partner batch), P3 (automated listing cadence) · **Depends on:** M01, M02, M03, M05, M10, M12 · **Framework version:** 1.0.0

## 1. Purpose

Find customers, partners and sales channels that the business does not own: other businesses that buy or refer, creators who promote, and marketplaces that list the product. These channels cost founder attention and reputation more than cash. The module stops three known failures: sending messages that are unverified, unapproved or unmeasured; opening a marketplace channel with no payout, no traffic data and unverified listings; and treating a partner program as proven before any partner has sold anything.

## 2. When it applies

Activate each sub-part on its own. Record the choice in `plan/activation.md` with a reason.

| Sub-part | Activate when | Do instead when it does not apply |
|---|---|---|
| A. Cold outreach | The business sells to other businesses, or wants wholesale, stockists, press or creators, and the founder wants to test unsolicited first contact | Use warm routes first: existing customers, partner referrals (B), inbound leads (M12). Skip A. |
| B. Partner, creator, affiliate programs | Another party can send customers or promote the product for a reward or a margin | Use M09 content and M11 proof. Skip B. |
| C. Wholesale and stockists | A physical product other shops could carry, with a wholesale price and margin that works (M16) | Sell direct. Skip C. |
| D. Marketplaces | The product can be listed on a third-party marketplace that buyers search (product marketplace, app store, directory, platform shop) | Use search and owned channels (M07). Skip D. |

Branches:
- **From zero:** do D checklist items first only if a marketplace is the planned main channel. Otherwise start with B or C using the first ten real customers as the source (M13-R12). Do not start A before M12 can record replies and orders.
- **Existing business:** start from the customer list (M13-R12), then pick one sub-part.
- **Main constraint is demand:** A, B, C and D all apply; start with the one that has the shortest path to a recorded sale.
- **Main constraint is capacity or inventory:** do not open channels that create orders the business cannot fill. Prefer B/C with a cap on partner volume, and list on D only the items in stock.
- **Main constraint is cash:** prefer B on commission only and D with no listing fees; avoid sample-heavy creator seeding.
- **Main constraint is founder attention:** run one batch at a time (R04); never automate sends (R03).

Service businesses: sub-part A and B apply (referral partners, trade accounts). C does not apply. D applies when the service is sold on a directory or marketplace.

## 3. Rules

### M13-R01 — Verify every recipient from a public source
`[D-OBSERVED]` Build outreach lists only from public sources. Use an email address only when the recipient's own site, profile or listing shows it. Never guess an address or a domain, never use a pattern such as first.last@, skip look-alike or parked domains, and put recipients with no public address on a call or social-message list instead. Record the source URL and the date seen beside every recipient.
- **Why:** A guessed address reaches the wrong person, damages the sender reputation and breaks anti-spam law. A recorded source lets the founder and a reviewer check each row.
- **Evidence:** Source business (a local mobile service business, 2026): 61 cold emails (31 first emails, 30 follow-ups) produced 1 reply, 1 bounce, 0 opt-outs and 0 sales. The method held; the channel did not pay.

### M13-R02 — Lint the copy with a deterministic check, then review in fresh context
`[D-OBSERVED]` Write one approved template per recipient segment. Run every draft through a deterministic copy linter (`templates/outreach-copy-linter-checks.md`) before any human sees it. After the linter passes, have a reviewer in a fresh context check the batch (`prompts/outreach-batch-reviewer.md`). Keep subject lines in stable families so mailbox searches keep working. Put a legal footer on every message: a clear advertisement label where the law requires it, a physical postal address, and a one-line opt-out instruction.
- **Why:** A linter catches the same errors every time; a language model misses some. The source business's linter still missed some money words, so the fresh-context review stays.
- **Evidence:** Source business (a local mobile service business, 2026): copy checks C0–C8 passed every batch that was sent; the linter was later found to miss some price words. Reply rate for the whole programme was about 3% with 0 sales.

### M13-R03 — Cap, window, dedupe and approve each batch
`[D-OBSERVED]` Send only after the founder approves the exact batch. Cap sends per day (start at 10 or fewer), send on weekdays in the recipient's business hours, send follow-ups before new first contacts, and allow one follow-up per recipient. Before each send, dedupe against the CRM and the mailbox's Sent and Drafts folders by name, address and domain on the send day. Honour opt-outs and bounces the same day (label them). Automation never replies to recipients.
- **Why:** Caps limit reputation damage. Dedupe stops double-sends when the record and the mailbox disagree, which they did.
- **Evidence:** Source business (a local mobile service business, 2026): the outreach record showed 28 first emails and 19 follow-ups while the mailbox showed 31 and 30, 19 mismatches in all, because some sends came from an automation outside the record (see M18-R01).

### M13-R04 — Run outreach as a measured experiment with a stop rule
`[D-OBSERVED]` Treat each batch as an experiment (M04). Before sending, write the pass rule: the minimum replies and recorded sales per batch, and the number of batches after which the channel stops. Track reply and sale per batch in `templates/outreach-batch-brief.md`. After the stop rule trips, stop and record the result as `LOCAL-REJECTED` or `LOCAL-OBSERVED`.
- **Why:** Cold email alone is weak for local business-to-business sales without warm-up or several touches. A channel with no stop rule runs on hope.
- **Evidence:** Source business (a local mobile service business, 2026): 61 emails, 1 reply, 0 sales; the pool of recipients with a public address was also thinning. This is a null result from a primary mailbox read.

### M13-R05 — Never mass-submit other businesses' contact forms
`[D-REJECTED]` Do not submit other businesses' web contact forms in bulk to deliver a sales pitch.
- **Why:** It reads as spam, risks the sender's reputation and the recipients' form integrity, and the founder judged it not worth it.
- **Evidence:** Source business (a local mobile service business, 2026): the contact-form route was stopped by a founder decision before any measured result.
- **Do instead:** Use the recipient's published email with the R01–R03 method, a phone call, an in-person visit, or a warm introduction from a partner.

### M13-R06 — Keep prices out of cold introductions
`[D-REJECTED]` Do not put prices in a cold introduction when the founder negotiates price. The founder gives any price, by hand, after the recipient replies.
- **Why:** A price in a first message anchors a negotiation before the value is shown, and the AI must not publish a price the founder has not set (M16-R01).
- **Evidence:** Source business (a local mobile service business, 2026): a price line was removed from the intro template; the one price reply in the programme was a one-off handled by the founder.
- **Do instead:** Offer a line card, a catalogue link or a sample, and state "wholesale terms on request" for stockists.

### M13-R07 — Staged trust for partner, stockist, affiliate and referral programs
`[HYP]` Run any partner, stockist, affiliate or referral program in stages with evidence levels. Define the model (wholesale, consignment, affiliate commission, referral fee, collaboration), who pays whom, who owns the customer and the risks. Give "preferred" status only after a set number of proven sales (the source plan used three paid jobs). Use `templates/partner-program-sheet.md` and `templates/partner-qualification-checklist.md`.
- **Why:** A partner program is cheap in cash and costly in founder time; staged trust limits the damage of a poor partner. No program of this kind has a measured result in the source business.
- **Test it:** Run 10 partner or creator approaches over 6 weeks through a change brief (M04). Pass: at least 2 partners reach a recorded first sale and the cost per partner-sold order is below the contribution of that order (M16). Fail: fewer than 1 first sale after 10 approaches, then stop and record.

### M13-R08 — Stage-based follow-up with a hard stop
`[HYP]` Follow up with partners by stage (introduced, sample sent, first order, repeat). Send at most one unanswered follow-up per stage and stop at any "no". Write a scope note before each partner job or order (what is promised, price owner, delivery date, return terms).
- **Why:** Pushing past a "no" harms the relationship. A scope note prevents disputes about who owes what.
- **Test it:** Metric: share of partners who reply to the first approach, and the share who complain or opt out. Window: 6 weeks, 10 partners. Pass: reply share of 30% or more and 0 complaints. Run through a change brief (M04).

### M13-R09 — One listing per exact searched item, behind a truth gate
`[D-IMPLEMENTED]` On a marketplace, publish one new listing for each exact item buyers search for: one listing per variant family with exact identifiers (style code, size or fit, material, colour). Never clone ("sell similar") or bulk-duplicate. Before publishing, pass the truth gate (`templates/marketplace-truth-gate-record.md`): every claim (fabric content, sizing, care, origin, stock) matches the supplier specification or your own record, and every photo shows the actual item and variant. Keep a listing queue; publish from the queue at a steady cadence.
- **Why:** Exact-item listings match how buyers search and keep claims checkable. A queue prevents bulk errors.
- **Evidence:** Source business (a local mobile service business, 2026): about 34 listings were published one at a time through a truth gate and an image-compare check. Result: 0 orders in 90 days and 0 buyer messages. The gate worked as a control; it did not produce sales.

### M13-R10 — Payout and analytics working before scaling listings
`[D-IMPLEMENTED]` Before publishing more than 5 listings, confirm in the marketplace's own account: a payout method is set and verified; the analytics that show views, clicks and conversion are readable (or the gap is recorded as `not-measured` with a fix date, M03); and one test transaction or a payout dry run is documented where the platform allows. Do not raise the listing count until these three pass. Use `templates/marketplace-readiness-checklist.md`.
- **Why:** An order that cannot be paid out, or a catalogue with no view data, cannot be judged or scaled.
- **Evidence:** Source business (a local mobile service business, 2026): about 34 listings, 0 orders, no payout account and no traffic data; the checklist exists because those were missing.

### M13-R11 — Scope standing permission to publish and revise only
`[D-IMPLEMENTED]` A standing permission for a marketplace covers publishing and revising listings from the approved queue. Prices, ending listings, promotion spend, buyer messages and payouts stay with the founder. Run a separate daily read-only check of messages and orders. Record the permission in `memory/DECISIONS.md` (14-day default expiry unless the founder says standing).
- **Why:** The riskiest actions are those that move money or speak to customers.
- **Evidence:** Source business (a local mobile service business, 2026): built and used for a daily listing routine; no outcome measured beyond the 0-order result in R09.

### M13-R12 — Your best customers tell you who to find more of
`[D-OBSERVED]` Before choosing a prospect list, analyse the customer record for the profile of repeat buyers and trade accounts (what they buy, how they found you, size, location). Build lookalike lists from that profile. For online brands use cohort analysis of first orders; for B2B use revenue concentration.
- **Why:** Your own records show which client type pays; cold lists show nothing.
- **Evidence:** Source business (a local mobile service business, 2026): 4 customers accounted for about 46% of invoices and 37% of revenue; the profile of those accounts, not the cold-email segment, was the proven high-value type. Figures not re-verified against the ledger.

### M13-R13 — Disclose material connections with creators and affiliates
`[EXT]` Require every creator, influencer and affiliate to disclose a material connection (payment, free product, commission, family tie) clearly and close to the claim, in the format of the platform. Put the requirement in the written brief and check posts after they go live. Do not script false or unsubstantiated claims and do not buy or fabricate reviews or testimonials.
- **Why:** Undisclosed paid promotion can mislead buyers and exposes the brand and the creator to regulator action. A written disclosure rule and a live check make compliance provable.
- **Source:** U.S. Federal Trade Commission, "Disclosures 101 for Social Media Influencers" (https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers) and the Endorsement Guides, 16 CFR Part 255 (https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255) · **Verify by:** 2027-05-31

### M13-R14 — Comply with commercial-email law in every cold email
`[EXT]` Include in every commercial email: an accurate sender identity and subject, a valid physical postal address, and a working opt-out honoured within the legal period. Do not send to addresses harvested from lists you bought. Check the rules of the recipient's country before emailing across borders; some jurisdictions require prior consent even for business addresses.
- **Why:** Commercial-email law sets minimum content and opt-out duties, and breaking them damages sender reputation and risks penalties. Cross-border rules differ, so check the recipient region.
- **Source:** U.S. Federal Trade Commission, "CAN-SPAM Act: A Compliance Guide for Business" (https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business). For other regions use the national regulator's guidance (for example the EU ePrivacy Directive and national implementations, Canada's Anti-Spam Legislation) · **Verify by:** 2027-05-31

### M13-R15 — Read and follow each marketplace's own seller policy
`[EXT]` Before listing on any marketplace, read that marketplace's current seller policies on listing accuracy, prohibited items, duplicate listings, fees, payouts and returns, and record the version date in the readiness checklist. Re-read before scaling.
- **Why:** Marketplaces can remove listings or suspend accounts for policy breaches, and policies change. Recording the version date shows what rules the listing was written under.
- **Source:** Each marketplace's published seller policy, for example eBay Seller policies (https://www.ebay.com/help/policies/), Etsy Seller Policy (https://www.etsy.com/legal/seller-policy/), Amazon Seller Central Seller Code of Conduct and listing policies (Amazon, Seller Central help), TikTok Shop seller policies (TikTok Shop Academy) · **Verify by:** 2027-05-31

### M13-R16 — Apparel listings: labelling and fibre claims must match the garment
`[EXT]` For textile or apparel products, make fibre content, country-of-origin and care claims in listings match the legally required labels on the garment. Do not claim "organic", "recycled", "made in" or a fibre blend without documentation from the supplier.
- **Why:** Fibre, origin and care claims are regulated labelling claims, and a listing that differs from the garment label is a compliance and returns risk. Supplier documents are the proof.
- **Source:** U.S. Federal Trade Commission, "Threading Your Way Through the Labeling Requirements Under the Textile and Wool Acts" (https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts) and the Care Labeling Rule, 16 CFR Part 423. Use the equivalent rules in other jurisdictions · **Verify by:** 2027-05-31

## 4. Procedure

### Part A — Cold outreach (conditional)
1. **Gate.** Confirm M12 can record a reply, a meeting and an order per recipient. If not, stop and fix M12.
2. **Pick the segment** from the customer analysis (R12). One segment per batch.
3. **Build the list.** Fill `templates/outreach-batch-brief.md` list table: recipient, public source URL, date seen, channel (email / phone / social message / form excluded). Drop any row with no public source (R01). Decision: no public email, but a public phone? Move to the call list.
4. **Draft** from the approved segment template (`templates/cold-intro-and-follow-up.md`). One personal opening line drawn from the recipient's public material. The line may not make a claim about the business that is not in `knowledge/claims.md` (M05).
5. **Lint** (`templates/outreach-copy-linter-checks.md`). Fix every failure; do not override.
6. **Review** with `prompts/outreach-batch-reviewer.md` in a fresh context, reviewer not the author (M02).
7. **Dedupe** on the send day against CRM, Sent and Drafts (R03).
8. **Founder approval** of the exact batch: the approval card quotes the batch file hash (M02, `skills/approval-preview`).
9. **Send** within caps and windows. Follow-ups first.
10. **Handle replies by hand or by approved template** (M10). Label bounces and opt-outs the same day.
11. **Read back** after the window set in the brief: replies, meetings, orders, opt-outs, bounces per batch. Compare with the pass rule written before sending. Apply the stop rule (R04).
12. Record the result in the evidence ledger and `changes/`.

Decision points: reply rate under the pass rule after the stop number of batches → stop channel. Opt-out or complaint → remove recipient everywhere and review the copy. Bounce rate above 5% → stop and re-verify the list method.

### Part B — Partner, creator and affiliate programs (conditional)
1. **Choose the model** in `templates/partner-program-sheet.md`: referral fee, affiliate commission, collaboration, gifting, consignment. Write who pays whom, when, for what, and what the partner may say.
2. **Check the law and the platform rules** (R13). Add the disclosure requirement to the brief.
3. **Qualify** each candidate with `templates/partner-qualification-checklist.md` (audience fit, content quality, evidence of real engagement, brand fit, conflicts).
4. **Approach** with a message that states the offer and the terms in plain words. Use the same linter checks (R02), without the footer where the message is a personal social message.
5. **Stage the trust:** introduced → sample or trial → first sale → repeat → preferred. Move up only on recorded sales.
6. **Track** each partner by tagged link or code (M03). Every sale gets a source. Unknown source is not credited.
7. **Follow up** by stage, one unanswered follow-up, stop at "no" (R08).
8. **Pay** only as agreed in writing. Payments are founder-approved.
9. **Read back** after 6 weeks: partners approached, replied, sold, cost per sold order.

### Part C — Wholesale and stockists (conditional)
1. Set wholesale terms in M16 (landed cost, margin floor, minimum order, payment terms). The founder sets the terms.
2. Build a stockist profile from the best-customer analysis (R12).
3. Prepare a line card, a lookbook or catalogue link, and a sample policy. No prices in the first message (R06).
4. Use Part A for first contact and Part B for staging. Offer "preferred stockist" only after proven reorders.
5. Record each account in M12 as a customer type with a reorder date.

### Part D — Marketplaces (conditional)
1. **Readiness** (`templates/marketplace-readiness-checklist.md`): policy read (R15), payout verified, analytics readable (R10), returns and shipping settings written, tax settings set.
2. **Build the queue**: one row per exact item (R09) in a listing queue, with the truth-gate record.
3. **Truth gate** per row (`prompts/listing-truth-gate-reviewer.md`): claims against supplier spec; photos against the item; stock count.
4. **Publish** from the queue at the agreed cadence (start with 1 a day or fewer). The founder approves the first 5 listings by exact version; then a standing permission scoped by R11 may apply.
5. **Daily read-only check** of messages and orders; the AI never answers buyers without a template or approval.
6. **Weekly read**: views, clicks, orders, conversion, per listing, in `metrics/readings.csv`. Remove or fix listings with views and no orders after 4 weeks; do not add duplicates.
7. **Scale rule**: raise the cadence only after one real order has been paid out and the cost per order is known.

## 5. Templates and prompts

Templates:
- [`templates/outreach-batch-brief.md`](templates/outreach-batch-brief.md)
- [`templates/cold-intro-and-follow-up.md`](templates/cold-intro-and-follow-up.md)
- [`templates/outreach-copy-linter-checks.md`](templates/outreach-copy-linter-checks.md)
- [`templates/partner-program-sheet.md`](templates/partner-program-sheet.md)
- [`templates/partner-qualification-checklist.md`](templates/partner-qualification-checklist.md)
- [`templates/marketplace-readiness-checklist.md`](templates/marketplace-readiness-checklist.md)
- [`templates/marketplace-truth-gate-record.md`](templates/marketplace-truth-gate-record.md)

Prompts:
- [`prompts/outreach-batch-reviewer.md`](prompts/outreach-batch-reviewer.md)
- [`prompts/listing-truth-gate-reviewer.md`](prompts/listing-truth-gate-reviewer.md)
- [`prompts/partner-approach-drafter.md`](prompts/partner-approach-drafter.md)

Skills: [`cold-outreach-drafts`](../../skills/cold-outreach-drafts/SKILL.md) · [`marketplace-listing`](../../skills/marketplace-listing/SKILL.md) · [`crm-record-checks`](../../skills/crm-record-checks/SKILL.md) · [`claims-check`](../../skills/claims-check/SKILL.md) · [`external-idea-intake`](../../skills/external-idea-intake/SKILL.md)

## 6. Reference implementations

- [RI08 — message caps and quiet hours](../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md): capability needed: a send gate that enforces daily caps, allowed hours and per-recipient limits, and refuses to send outside them. Use it for R03.
- [RI07 — attribution classes](../../reference-implementations/RI07-attribution-classes/SPEC.md): capability needed: classify each order's source (partner code, marketplace, outreach reply) so R04, R07 and R10 can be read back.
- [RI12 — safety gate for irreversible actions](../../reference-implementations/RI12-safety-gate-irreversible-actions/SPEC.md): capability needed: block sends, listing changes and payments without a matching approval.

## 7. Worked example

*Synthetic example.* Kestrel Apparel (from-zero online clothing brand) wants boutique stockists after 6 weeks of direct sales.

1. Activation: A (email to boutiques) and C on; B on for 5 creators; D off until a payout is set up. Reason recorded.
2. Customer analysis (R12): of 31 first orders, the 9 repeat buyers all bought the linen shirt and live in coastal towns. Segment: coastal independent boutiques.
3. List: 24 boutiques; each row has the boutique's own contact page URL and date seen. 6 rows have no public email: moved to an Instagram message list. 18 emails remain.
4. Draft: template "Stockist intro v1" with one opening line from each boutique's public About page. No price. Footer with advertisement label, postal address `100 Example Street, Suite 4` and "Reply 'no thanks' and we stop".
5. Linter: 2 drafts fail C6 (mentions "wholesale price list attached"). Fixed. All 18 pass.
6. Reviewer (fresh context, different model) finds 1 opening line that claims "your customers love sustainable fabrics" which is not in the claims file. Line removed.
7. Dedupe: 1 boutique already in the CRM from a farmers market. Removed from the batch.
8. The founder approves "batch 1, 17 emails, hash 9c1e…" in `memory/DECISIONS.md`; send 6 a day over 3 weekday mornings, follow-ups first.
9. Pass rule written before sending: at least 2 replies and 1 sample request from 17 emails, stop after 3 batches with fewer than 1 order in total.
10. Read-back after 21 days: 3 replies, 1 sample sent, 0 orders, 0 opt-outs, 1 bounce. Result `inconclusive`; batch 2 allowed. After batch 3 with 0 orders the channel is closed as `LOCAL-REJECTED` and the founder moves the time to creator gifting (B).

See also [`examples/example-stockist-batch.md`](examples/example-stockist-batch.md) and [`examples/example-marketplace-queue.md`](examples/example-marketplace-queue.md).

## 8. Failure modes and anti-patterns

| Failure | Detect early | Fix |
|---|---|---|
| Unverified or guessed addresses | A recipient row has no source URL; bounce rate above 5% | Drop the row; re-verify (R01) |
| Sends from an automation outside the record | The mailbox shows more sends than the batch file | Reconcile weekly; M18-R01 and M18-R03 |
| Copy that promises what the business cannot show | Reviewer finds a claim not in `knowledge/claims.md` | Remove; M05 |
| Outreach with no stop rule | Batch 4 starts with no pass rule | Write the rule; apply R04 |
| Marketplace listing count rises with no orders and no view data | 30+ listings and `not-measured` views | Stop publishing; do R10 |
| Duplicated or cloned listings | Two listings for one exact item | Merge; one per item (R09) |
| Undisclosed creator posts | A post has no disclosure | Ask for a correction; check posts after going live (R13) |
| Partner promised "preferred" status early | Preferred partner with 0 recorded sales | Reset the status (R07) |
| Prices in cold messages | Linter C6 skipped | Re-run linter (R06) |

## 9. Metrics

| Metric | How | How often | A result is |
|---|---|---|---|
| Reply rate per batch | replies ÷ delivered, from mailbox export | per batch | compared with the pass rule written before sending |
| Sales per batch | orders with source "outreach" (M03) | per batch | 1 or more recorded sale |
| Opt-outs and bounces | mailbox labels | per batch | opt-out 0, bounce under 5% |
| Partner first-sale rate | partners with a recorded sale ÷ partners approached | monthly | at least 20% for P2 test |
| Cost per partner-sold order | commission + sample cost ÷ orders | monthly | below order contribution (M16) |
| Marketplace views, orders, conversion per listing | marketplace analytics export | weekly | readable, not `not-measured` |
| Payout status | marketplace account | per month | verified and one payout received before scaling |
| Truth-gate pass rate | records with all fields filled ÷ listings | weekly | 100% before publish |

## 10. Done criteria

### P1
- [ ] **M13-P1-01** Each of the four sub-parts is recorded in `plan/activation.md` as On or Off with a reason. *Evidence:* file
- [ ] **M13-P1-02** If a marketplace is active: the readiness checklist is complete with a verified payout method, readable analytics (or a `not-measured` row with a fix date in `metrics/readings.csv`), and the policy read date. *Evidence:* export
- [ ] **M13-P1-03** If a marketplace is active: every live listing has a truth-gate record (claims vs specification, photo vs item, stock) and there is at most one listing per exact item. *Evidence:* export
- [ ] **M13-P1-04** If outreach, partner or creator work is active, no message has been sent without a matching founder approval row in `memory/DECISIONS.md`. *Evidence:* review

### P2
- [ ] **M13-P2-01** One outreach or partner batch has run with a written pass rule and stop rule set before sending, and a read-back with replies, orders, opt-outs and bounces per batch. *Evidence:* read-back
- [ ] **M13-P2-02** Every message in that batch passed the deterministic linter and a fresh-context review by a reviewer who is not the author. *Evidence:* review
- [ ] **M13-P2-03** Each partner, creator or stockist has a tagged link or code, and every recorded sale from them carries that source. *Evidence:* export
- [ ] **M13-P2-04** Every creator or affiliate post in the last 30 days was checked live for a disclosure and the check is recorded. *Evidence:* live-check

### P3
- [ ] **M13-P3-01** An automated listing cadence exists only with a value-test brief (keep and remove conditions written before the trial, M16) and the weekly marketplace read for 4 weeks. *Evidence:* brief
- [ ] **M13-P3-02** The listing automation appears in `knowledge/automation-registry.md` with an owner, a scope of publish-and-revise only, and an off switch, and was reconciled in the last 7 days. *Evidence:* export

## 11. Dependencies, cost and effort

- Depends on M05 (claims), M03 (source capture), M12 (record), M10 (replies), M18 (registry, freeze), M16 (terms).
- Cash: low (commission, samples, marketplace fees). Founder time: high for A, B, C (approvals, calls); medium for D.
- Effort: A one batch is half a day for the AI plus 30 minutes of founder approval. D readiness is about half a day, then 15 minutes a day.
- Tools: a mailbox with export, a CRM or sheet, the marketplace account. No product is required.

## 12. Adapters

See [`../../adapters/marketplaces/README.md`](../../adapters/marketplaces/README.md) for marketplace mappings (listing queue fields, analytics locations, payout settings) and [`../../adapters/messaging/README.md`](../../adapters/messaging/README.md) for mailbox and message tooling.

## 13. Review date

Re-verify every `[EXT]` rule by **2027-05-31**: FTC disclosure and endorsement guidance, commercial-email law, marketplace seller policies, textile labelling rules.
