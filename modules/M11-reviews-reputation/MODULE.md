# M11 — Reviews, reputation and proof

> **Applies to:** every business that has customers or can ask for public feedback · **Default levels:** P1 on at activation (once the first customers exist); P2 when volume allows measurement; P3 for structured data and ads · **Depends on:** M01, M05, M10 · **Framework version:** 1.0.0

## 1. Purpose

Build a steady, honest flow of public reviews and verified proof, because review volume was the main competitive gap in the source business, and keep every step lawful: no fake reviews, no incentives, no filtering of unhappy customers, no invented proof.

## 2. When it applies

Applies to every business with at least one real customer. Default level is P1.

**Branch on stage**
- **From zero (no customers yet):** nothing to ask for. Prepare the ask templates, choose the review platforms, and record the policies (M11-R05 to M11-R11). Do not ask friends, family or staff to review. Start the ask with the first real customer. Until reviews exist, use verified facts, not testimonials, as proof (M11-R04).
- **Existing (customers, few reviews):** baseline the review count and rating on each platform, count eligible customers from the last 90 days, run the ask going forward and, if the founder approves, once to recent past customers using the same wording (a one-off batch follows [M10 bulk-send checklist](../M10-messaging-customer-response/templates/bulk-send-checklist.md)).

**Branch on business model**
- **E-commerce:** the ask is an automatic post-purchase message (an approved lifecycle flow in [M10](../M10-messaging-customer-response/MODULE.md)), timed after delivery plus a use period, with product reviews on the store and a brand review on the chosen platform. Photo reviews are allowed only as the customer's own choice.
- **Local service and service-area:** the ask is one tap by the person doing the job or a native message after the job, the same day, to a Google business review page (see [M08](../M08-local-presence/MODULE.md) for the profile).
- **B2B and SaaS:** ask the account's champion at a success moment (first result, renewal), for the review platform that buyers use; written case studies need written approval.
- **Creator and professional service:** testimonials on the site need permission and substantiation (M11-R07).

**Branch on the main constraint**
- **Demand:** reviews are the main trust lever; run P1 and P2 fully.
- **Capacity:** reviews bring more demand; ask anyway for proof, but do not publish offers that increase demand beyond capacity.
- **Inventory:** do not ask for reviews on items that shipped late or were substituted until resolved; do not hide them.
- **Founder attention:** the ask is automatic or one tap; replies use the templates; the founder sees only negative reviews and suspected fake reviews.

**When it does not apply:** a business with no customer relationship yet has no reviews to ask for; set to Off with the reason and a start condition ("first paid order").

## 3. Rules

### M11-R01 — Reviews are the main gap; rating and replies were not
`[D-OBSERVED]` Compare the business's review count with the average of its closest competitors on each platform, and treat review count as a gap when the difference is large; check rating and reply rate separately before assuming they are the problem. Record the benchmark in `knowledge/` ([M17](../M17-business-review-competitive-intel/MODULE.md) competitor teardown) and read it again every quarter.
- **Why:** Searchers compare counts, and a good rating on a handful of reviews does not close the trust gap.
- **Evidence:** Source business (a local mobile service business, 2026): 6 reviews against a competitor average of 231, while its rating and replies were not the gap.

### M11-R02 — Compliant ask: everyone, same wording, no incentive, no scripted text, one tap, at the moment of delight
`[D-IMPLEMENTED]` Ask every customer for a review, with the same wording ([templates/review-ask-email.md](templates/review-ask-email.md), [templates/review-ask-sms.md](templates/review-ask-sms.md), [templates/review-ask-service.md](templates/review-ask-service.md)). Offer no incentive of any kind (discount, gift, entry, refund, loyalty points). Never suggest what to write or how many stars to give. One tap goes straight to the public review page. Send once per order or job. Time it at the moment of delight: service, after the job is done and the customer has the result; e-commerce, after delivery is confirmed plus the number of days the product needs to be used (set per product line). If a complaint is open, delay the ask until it is resolved and then send the same ask; do not skip the customer. Marketing-type messages need recorded consent and recipient-local 8 AM to 9 PM. Record that the ask was sent (counted in M11-R03), never that a review was written. Reference implementation: [RI09](../../reference-implementations/RI09-compliant-review-ask/SPEC.md).
- **Why:** Platforms and regulators prohibit incentives, scripted reviews and selective solicitation, and a one-tap ask at the right moment gets the most responses.
- **Evidence:** Source business (a local mobile service business, 2026): built as a one-tap "ask for review" that opened the phone's messages with the approved short text and the business's review link; enforced job started, consent recorded, review link set, customer-local hours and once per job; no incentives and no suggested wording. No review counts before or after were recorded.

### M11-R03 — Count the asks sent, not only the reviews received
`[D-IMPLEMENTED]` Record every week: eligible customers, asks sent, reviews received, and the platform's review count and rating ([templates/review-ask-log.md](templates/review-ask-log.md)). Send rate = asks sent ÷ eligible customers. Response rate = reviews received ÷ asks sent. Review rate = reviews received ÷ eligible customers. Write `not-measured` with a reason when a figure cannot be read.
- **Why:** If reviews do not grow, the first question is whether asks went out; without a send rate the cause is unknown.
- **Evidence:** Source business (a local mobile service business, 2026): reviews went from 7 to 9 in three weeks; the send rate was never recorded, so the cause of the slow growth cannot be known.

### M11-R04 — Proof library from verified facts only
`[HYP]` Keep a proof library ([templates/proof-library-entry.md](templates/proof-library-entry.md)) of case studies, results, certifications, press, and user-generated content with releases. Each entry has a source, the exact fact, who may be named, written permission, and the claim id it supports. Use an entry publicly only after a claims check ([skills/claims-check/SKILL.md](../../skills/claims-check/SKILL.md)). Never fabricate, composite or embellish an entry, and never use AI-generated people or voices as customers.
- **Why:** Proof that cannot be traced to a source cannot be defended against a platform, a regulator or a competitor.
- **Test it:** Metric: conversion rate (or enquiry rate) of pages and ads that carry proof entries versus matched pages without them. Window: 28 days or 300 sessions per variant, whichever is later. Pass: proof variant at least 10% higher with no rise in refunds or complaints (starting threshold; set in the brief). Run through a change brief ([M04](../M04-change-management-experiments/MODULE.md)). The source business planned a proof library but did not run it.

### M11-R05 — No fake or purchased reviews and testimonials (FTC consumer reviews rule)
`[EXT]` Do not write, buy, sell, commission or publish fake reviews or testimonials, including AI-generated ones and reviews by people who did not use the product or service, or that misrepresent their experience. Do not buy or sell social media followers, views or likes for commercial purposes. Do not publish reviews written by insiders (staff, owners, relatives, agents) without a clear disclosure of the relationship, and never ask for them to be rated at a given score. Do not run a site that presents itself as independent reviews while the business controls it. The FTC rule carries civil penalties per violation.
- **Why:** The rule (effective in late 2024) makes these practices directly unlawful and not just unfair.
- **Source:** FTC, Trade Regulation Rule on the Use of Consumer Reviews and Testimonials, 16 CFR Part 465 https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465 ; Federal Register final rule, August 2024 · **Verify by:** 2027-05-31

### M11-R06 — No conditional incentives, no review gating, no suppression (FTC rule and Section 5)
`[EXT]` Do not offer anything of value in exchange for a review that is conditioned on its sentiment (positive or negative). As a stricter house rule, offer no incentive at all (M11-R02) because Google and most platforms prohibit it. Do not route unhappy customers to a private form while sending happy ones to the public page, do not ask only likely-satisfied customers, and do not threaten legal action or intimidate a reviewer to remove or avoid a review. Do not misrepresent review pages on the business's own site by showing only favourable reviews when the page claims to show all.
- **Why:** Selective solicitation and suppression distort the picture customers rely on and are treated as deceptive.
- **Source:** FTC rule 16 CFR Part 465 (sections on incentives conditioned on sentiment and review suppression) https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465 ; FTC Act Section 5 (15 U.S.C. 45) https://www.law.cornell.edu/uscode/text/15/45 · **Verify by:** 2027-05-31

### M11-R07 — Disclose material connections and keep testimonials truthful (FTC Endorsement Guides)
`[EXT]` A testimonial or endorsement used in marketing must reflect the endorser's honest opinion and real experience, the business must have substantiation for any objective claim in it, and any material connection (payment, free product, discount, affiliate commission, employment, family) must be disclosed clearly. Do not present an atypical result as typical without a clear statement of what is typical. Get written permission before using a customer's words, name or photo in marketing (M09-R21). A paid review incentive is a material connection and must be disclosed.
- **Why:** Testimonials are advertising claims; the same truth rules apply to them.
- **Source:** FTC Guides Concerning the Use of Endorsements and Testimonials in Advertising, 16 CFR Part 255 https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255 · **Verify by:** 2027-05-31

### M11-R08 — Google review policies
`[EXT]` For Google Business Profile and Maps reviews: do not offer incentives, do not discourage negative reviews or selectively ask for positive ones, do not post reviews of your own business or by anyone with a conflict of interest, do not post reviews on behalf of customers (for example on a tablet in the shop run by staff), and do not bulk-post or buy reviews. Flag policy-violating reviews of the business through the profile's report tool and keep the report reference; never retaliate. Link customers to the public review page directly.
- **Why:** Violations lead to review removal, profile suspension and loss of the reviews the business already earned.
- **Source:** Google Maps user-contributed content policy https://support.google.com/contributionpolicy/answer/7400114 ; Google Business Profile help, "Get more reviews" guidance https://support.google.com/business/answer/3474122 · **Verify by:** 2027-05-31

### M11-R09 — Read each other review platform's rules before the first ask
`[EXT]` For every other platform used (a third-party review site, a marketplace, an app store, a product-review app on the store), read its current business guidelines before the first ask and record the URL, the date read and the findings in [templates/review-policy-checklist.md](templates/review-policy-checklist.md). Typical differences: some forbid any incentive, some forbid asking only via their own invitation tool, some forbid reviews from people at the same address or network, and some forbid reproducing reviews elsewhere.
- **Why:** Policies differ and a breach can remove the business listing.
- **Source:** Each platform's own business guidelines, for example Trustpilot "Guidelines for businesses" (Trustpilot support centre), Amazon "Customer Product Reviews policies" (Amazon seller help), Apple App Store Review Guidelines section 5.6 https://developer.apple.com/app-store/review/guidelines/ · **Verify by:** 2027-05-31

### M11-R10 — Review rich results: use only real, platform-origin reviews and no self-serving review markup
`[EXT]` Mark up star ratings with structured data only for reviews that appear on the page, are not written by the business, and are about the specific item. Do not use review markup on LocalBusiness or Organization pages for reviews the business collected about itself ("self-serving" reviews). Do not mark up reviews copied from another site without the right to do so. Generate the markup from the real review feed (M06 schema-from-data) so the counts match the platform.
- **Why:** Invalid or misleading markup causes loss of rich results and manual actions.
- **Source:** Google Search Central, Review snippet structured data guidelines https://developers.google.com/search/docs/appearance/structured-data/review-snippet ; Schema.org Review https://schema.org/Review · **Verify by:** 2027-05-31

### M11-R11 — Review and consumer rules outside the US
`[EXT]` Before asking for or displaying reviews in the UK or EU, check the local rules: the UK Digital Markets, Competition and Consumers Act 2024 prohibits fake reviews and requires reasonable steps to prevent them; the EU Omnibus Directive requires businesses that publish consumer reviews to state whether and how they check that reviews come from real customers. Record the markets served and the findings in `knowledge/customer-messaging.md`.
- **Why:** Fines are set per market and apply to sellers who serve its consumers.
- **Source:** UK Digital Markets, Competition and Consumers Act 2024 (legislation.gov.uk) https://www.legislation.gov.uk/ukpga/2024/13/contents ; Directive (EU) 2019/2161 (Omnibus) https://eur-lex.europa.eu/eli/dir/2019/2161/oj · **Verify by:** 2027-05-31

## 4. Procedure

**Step 1 — Choose platforms.** For each model: local service, the Google business review page ([M08](../M08-local-presence/MODULE.md)); e-commerce, product reviews on the store plus one brand platform where buyers look; B2B, the platform buyers use. Decision: no more than two public destinations at first.

**Step 2 — Policy check (M11-R05 to R11).** Fill [templates/review-policy-checklist.md](templates/review-policy-checklist.md) for each platform. Record URL and date. Any rule that conflicts with the ask design changes the design, not the rule.

**Step 3 — Baseline.** Read review count and rating on each platform today and the top 3 competitors' counts (M11-R01). Write them to `metrics/readings.csv` with source and date.

**Step 4 — Eligible customers and timing.** Define "eligible" (every completed order or job) and the ask timing per product or service. Decision for e-commerce: delivery confirmed + days of use (apparel: suggested 7 days, a starting value to test). Decision for service: the same day after completion.

**Step 5 — Wording and approval.** Take the template for the model, fill the placeholders, check against the policy checklist (no incentive words, no star or sentiment words, no scripted text), get the founder's approval of the exact version, record the DEC row and content hash.

**Step 6 — Build the ask.** E-commerce: add to the post-purchase flow (M10-R16), once per order, with caps and quiet hours. Service: one-tap message. Both: link straight to the public page. Add the flow to the automation registry. Test with a test order or job and record the result.

**Step 7 — Log.** Fill [templates/review-ask-log.md](templates/review-ask-log.md) weekly: eligible, sent, reviews, platform count and rating, send rate, response rate, review rate.

**Step 8 — Reply to reviews.** Use [templates/review-reply-templates.md](templates/review-reply-templates.md) and [prompts/review-reply-drafter.md](prompts/review-reply-drafter.md). Reply to positive and neutral reviews with the templates inside the response target set in M10. Negative reviews: draft a reply, give the founder a decision card, and offer to resolve the matter privately; never argue, reveal customer data, offer something in exchange for removing a review, or threaten legal action. Suspected fake or policy-violating reviews: report through the platform tool and keep the reference; do not reply in a way that confirms private details.

**Step 9 — Proof library (HYP, P2).** For each result, case study or UGC piece: fill [templates/proof-library-entry.md](templates/proof-library-entry.md), get written permission, run the claims check ([prompts/proof-claims-check.md](prompts/proof-claims-check.md)), and record it. Use it only via an approved asset.

**Step 10 — Measure and adjust.** Monthly: send rate, response rate and review rate ([prompts/review-rate-read.md](prompts/review-rate-read.md)). If the send rate is below 100% of eligible customers, find out why (flow failure, consent, missing link) before changing the wording. Test timing or channel only through a change brief.

**Step 11 — Structured data and ads (P3, M11-R10).** Generate review markup from the real feed and verify counts. Use reviews in ads only where the platform and law allow, with an approved proof entry for each quoted line.

## 5. Templates and prompts

Templates (`templates/`): [review-ask-email.md](templates/review-ask-email.md), [review-ask-sms.md](templates/review-ask-sms.md), [review-ask-service.md](templates/review-ask-service.md), [review-reply-templates.md](templates/review-reply-templates.md), [review-ask-log.md](templates/review-ask-log.md), [proof-library-entry.md](templates/proof-library-entry.md), [review-policy-checklist.md](templates/review-policy-checklist.md).

Prompts (`prompts/`): [review-reply-drafter.md](prompts/review-reply-drafter.md), [proof-claims-check.md](prompts/proof-claims-check.md), [review-rate-read.md](prompts/review-rate-read.md).

Skills: [claims-check](../../skills/claims-check/SKILL.md), [link-first-messages](../../skills/link-first-messages/SKILL.md).

## 6. Reference implementations

- [RI09 compliant review ask](../../reference-implementations/RI09-compliant-review-ask/SPEC.md) — needed capability: a one-tap ask that fires once per order or job, requires recorded consent and recipient-local hours, carries no incentive and no suggested text, and records "ask sent" never "review written".
- [RI08 message caps and quiet hours](../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md) — shared caps and hours for the message that carries the ask.

## 7. Worked example

- [examples/kestrel-review-ask.md](examples/kestrel-review-ask.md) — *Synthetic example*: an online clothing brand builds the ask, logs send rate and handles a negative review.
- [examples/harbor-lane-review-ask.md](examples/harbor-lane-review-ask.md) — *Synthetic example*: a local service business with a one-tap ask and a baseline against competitors.

## 8. Failure modes and anti-patterns

- **Counting reviews, not asks:** reviews barely move and no one knows why. Detect: the weekly log has no "asks sent" column. Fix: M11-R03.
- **Incentives to be nice:** a discount code in the ask. Detect: search the ask text for discount, gift, entry, free. Fix: remove; M11-R02, R06, R08.
- **Review gating:** a "how was it?" step that sends unhappy people elsewhere. Detect: the ask link is not the public page. Fix: direct link.
- **Suggested text:** "Tell them we were fast and friendly". Detect: wording check. Fix: neutral ask.
- **Ask once, forget:** the flow is off since a platform change. Detect: send rate under 100%. Fix: registry reconcile and the log.
- **Staff and friends reviews:** Detect: reviewer names matching staff or family. Fix: remove and record; M11-R05.
- **Unreplied negatives:** Detect: negative reviews with no reply after the response target. Fix: card to the founder.
- **Self-serving markup:** star markup on the home page for the business's own Google reviews. Detect: validator and manual check. Fix: M11-R10.
- **Over-quoted proof:** a testimonial shown without permission or beyond what it said. Detect: proof library entry has no permission. Fix: claims check.

## 9. Metrics

| Metric | How | How often | Counts as a result |
|---|---|---|---|
| Eligible customers | Orders or jobs export | Weekly | Count recorded |
| Asks sent and send rate | Flow or message log | Weekly | Send rate 100% of eligible, or each gap explained |
| Response rate (reviews ÷ asks) | Platform count minus last count, over asks | Monthly | Recorded with the number of asks |
| Review rate (reviews ÷ eligible) | Same | Monthly | Trend over 3 months |
| Review count and rating per platform | Platform page or export | Weekly | Against competitor benchmark |
| Reply time to negative reviews | Platform | Weekly | Within the response target |
| Reviews reported as policy-violating and outcome | Platform reports | Monthly | Each with a reference |
| Proof entries with permission | Library | Monthly | All used entries have permission and claim id |

## 10. Done criteria

### P1
- [ ] **M11-P1-01** The review ask is live for every eligible order or job: the flow or one-tap tool is in `knowledge/automation-registry.md` with owner, scope, off switch and a reconcile date within 7 days. *Evidence:* file
- [ ] **M11-P1-02** The ask wording is one approved version used for every customer, with a decision row naming its content hash. *Evidence:* approval
- [ ] **M11-P1-03** The ask text and the flow contain none of: discount, coupon, gift, free, entry, win, refund, points, a star count, or suggested review wording (checked by search and by reading). *Evidence:* review
- [ ] **M11-P1-04** The ask link opens the public review page directly with no intermediate screen, form or question. *Evidence:* live-check
- [ ] **M11-P1-05** A policy checklist is completed for each review platform used, with URL and date read. *Evidence:* file
- [ ] **M11-P1-06** The log records for each of the last 4 weeks: eligible customers, asks sent, reviews received, platform count and rating (or `not-measured` with a reason). *Evidence:* file
- [ ] **M11-P1-07** The log shows no order or job asked more than once, and every eligible order or job from the last 4 weeks has either an ask or a recorded reason (delayed until complaint resolved, no consent, no contact route). *Evidence:* export
- [ ] **M11-P1-08** A decision row records the policy: no incentives, no gating, no insider or purchased reviews, no suggested text. *Evidence:* approval

### P2
- [ ] **M11-P2-01** The review rate (reviews ÷ eligible customers) is calculated for each of the last 3 months with the source of the review count named. *Evidence:* read-back
- [ ] **M11-P2-02** Every review received in the last 30 days has a reply or a recorded decision not to reply, and every negative review was answered within the response target. *Evidence:* export
- [ ] **M11-P2-03** The proof library has at least 3 entries, each with a source, the exact fact, written permission reference and a claim id. *Evidence:* file
- [ ] **M11-P2-04** Every proof item published in the last 30 days has a claims-check result and an approval row. *Evidence:* approval
- [ ] **M11-P2-05** Any change to ask timing, channel or wording in the last 90 days has a change brief and a read-back, or is in `changes/UNMEASURED.md`. *Evidence:* read-back
- [ ] **M11-P2-06** A competitor review-count benchmark was recorded in the last 90 days with source and date. *Evidence:* file

### P3
- [ ] **M11-P3-01** Any review structured data on the site is generated from the real review feed, and a test report shows the marked-up count and rating equal the platform values and no self-serving review markup on organization or local-business pages. *Evidence:* test-report
- [ ] **M11-P3-02** Every ad or page that quotes a review or testimonial maps each quote to a proof library entry with permission and to an approval row. *Evidence:* approval
- [ ] **M11-P3-03** A dated note records that the sources for M11-R05 to M11-R11 were opened and checked on or before the section 13 review date. *Evidence:* file

## 11. Dependencies, cost and effort

- **Depends on:** [M01](../M01-operating-record/MODULE.md) (ledger), [M05](../M05-truth-claims-compliance/MODULE.md) (claims, consent), [M10](../M10-messaging-customer-response/MODULE.md) (the message that carries the ask, caps, hours).
- **Used by:** [M07](../M07-search-entity-ai-visibility/MODULE.md), [M08](../M08-local-presence/MODULE.md) (profiles), [M14](../M14-paid-acquisition/MODULE.md) (ad proof), [M15](../M15-offer-product-positioning/MODULE.md).
- **Cost:** none for platform review pages; a review-app or flow tool may carry a monthly fee (value-test it in M16).
- **Effort:** P1 about half a day to build and test the ask; 10 minutes per week to log; replies a few minutes each.

## 12. Adapters

See [adapters/messaging/README.md](../../adapters/messaging/README.md) (the sending tool), [adapters/site/README.md](../../adapters/site/README.md) (review display and markup), [adapters/marketplaces/README.md](../../adapters/marketplaces/README.md) (marketplace review rules). Name the chosen tools in `knowledge/systems-map.md`.

## 13. Review date

Re-verify all `[EXT]` rules (M11-R05 to M11-R11) by **2027-05-31**. The FTC rule, Google's policies and the UK and EU regimes are recent and still being enforced and clarified; check enforcement guidance first.
