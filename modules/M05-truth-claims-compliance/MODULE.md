# M05 — Truth, claims, consent and compliance

> **Applies to:** every business, from day one (all models, all stages) · **Default levels:** P1 core, P2 audit and gate, P3 automation · **Depends on:** M01, M02 · **Framework version:** 1.0.0

## 1. Purpose

Never publish anything untrue, unprovable, non-compliant or unapproved.

Four failures this module prevents:
1. A wrong fact (old address, wrong shipping country, invented credential) spreads from one page or directory into every other surface, including AI answers, and cannot be recalled.
2. A claim (material, origin, "eco", "was" price, "free shipping", "certified") cannot be backed with evidence when a customer, platform or regulator asks.
3. Tracking and cookies run in a region where the law requires consent, or the privacy policy describes tools that are not running.
4. Something goes public that the founder never approved, and nobody can show who approved what.

This module owns the **truth files** (what is factually true about the business), the **claims register** (what the business may say, with evidence), the **never-say list**, the **consent method**, the **privacy keep-out list**, the **freeze runbook** and the **approval trail**. Every other module that publishes (M06 site, M07 search, M09 content, M10 messaging, M11 reviews, M13 outreach and marketplaces, M14 ads) reads these files and may not contradict them.

## 2. When it applies

Always. There is no business model for which this module is off.

| Situation | What to do |
|---|---|
| **From zero** | Build the truth and claims files before the first public page, listing or post. Start from the founder interview (discovery D1) and the offer-and-catalog truth in `core/knowledge-templates/`. Nothing is public yet, so P1 is "build right the first time". |
| **Existing business** | Start with an honesty pass: scan every public surface against the new files and list mismatches (M05-R09 legacy audit). Fix in severity order (procedure step 7). |
| **E-commerce / apparel** | Claim classes that matter most: fibre content and origin, care, sizing and fit, sustainability words, price references and discounts, shipping and returns promises, reviews and influencer posts. Rules M05-R11 to M05-R17 apply. |
| **Local service / service-area** | Entity facts that matter most: legal name, address visibility, service area list, licences and credentials wording, guarantees and response times. |
| **B2B / SaaS / professional service** | Claim classes: customer logos and case studies (written permission), security and compliance badges, uptime and performance numbers, "certified" or "partner" wording, regulated-profession advertising rules. |
| **Creator** | Sponsorship disclosure, affiliate links, reviews of products received free. |
| **Main constraint = founder attention** | Keep the registers short (only claims actually used) and let the AI do the surface scan; the founder only approves the register and any new claim. |
| **Main constraint = inventory or cash** | Pay particular attention to price-reference and scarcity claims: a "last chance" or "was" price used to clear stock is the most common compliance error. |

The regulatory rules in this module are **US-first with EU/UK pointers**. If the business sells to other regions, the AI adds that region's rules as `[EXT]` rows with sources and a verify-by date and records the decision in `memory/DECISIONS.md`. This module gives method and sources, not legal advice: for a high-risk claim (health, financial, children's products, supplements, regulated profession) the AI tells the founder to get qualified legal review and records that advice in the claims register.

## 3. Rules

### M05-R01 — One founder-approved entity truth file overrides tool advice
`[D-IMPLEMENTED]` Create one file of verified business facts (legal and trading name, address visibility, service area or shipping countries, contact channels, hours, official profile URLs, return address, credentials with exact wording, product-fact fields such as materials and origin) and have the founder approve it. When a tool, plugin, directory or audit suggests something different (for example "add a street address"), the truth file wins; log the suggestion as a "rule decision", not a defect. Enforce the file with tests on built output (see RI01 and RI02).
- **Why:** Facts leak from the first wrong source into directories and AI answers, and every later fix has to chase copies. One approved file is the only place to start a correction.
- **Evidence:** Source business (a local mobile service business, 2026): outdated and invented business details had spread from directories into AI answers; the fixes could only be made after one truth file existed. A third-party audit tool repeatedly flagged a field the founder had deliberately left blank; the flag was logged as a rule decision and left alone. Built and used; no outcome measured.

### M05-R02 — Claims governance with a two-round independent wording review
`[D-IMPLEMENTED]` Only claims in the claims register may be published. Every new page, listing, ad or post that contains a claim goes to an independent reviewer (a different model or a fresh context, M02) with the claims register and never-say list. Run two rounds: round 1 finds problems, the author fixes, round 2 confirms. Then run the banned-claim tests on built output.
- **Why:** Authors defend their own wording; a second reader checks the text against the register, not against intent. Universal claims ("fixes every...") and outcome promises ("we repair that instead") are the typical round-1 findings.
- **Evidence:** Source business (a local mobile service business, 2026): three wording findings (two universal claims and one outcome promise) were caught and fixed in round 1 of two independent reviews before publication; round 2 confirmed. Tests grepping built pages for banned claim classes ran on every branch. No outcome measured.

### M05-R03 — Never-advertise and never-invent lists, with credential wording, enforced by build tests
`[D-IMPLEMENTED]` Keep two lists in the claims file: **never advertise** (claim classes the business does not make: guarantees, turnaround times, universal coverage, "24/7", unsupported superlatives, and so on) and **never invent** (reviews, ratings, testimonials, certifications, awards, customer names, stock counts, scarcity). Write each credential's exact permitted wording ("passed the X exam", never "X-certified" unless certified). Turn each list entry into a test that fails the build or release gate if the text appears on any public page.
- **Why:** Rules written in a document are forgotten by the next agent; rules written as tests fail loudly.
- **Evidence:** Source business (a local mobile service business, 2026): a first-generation site carried "certified" wording, placeholder testimonials and a service the business did not offer; after the lists and tests were added, the rebuilt site passed 18 guard tests on the main branch and each draft branch added its own banned-claim guard. No outcome measured.

### M05-R04 — Trust without reviews: an "evidence on hand / must not be fabricated" list
`[D-IMPLEMENTED]` Write down what proof the business really has (method, real photos, named people, real credentials, real policies, real numbers with their source) and what it must not fabricate (reviews, ratings, review counts, testimonials, certifications, scarcity, "customers bought" counters). Show only the first list. If the business has no reviews yet, show method and real photos, and run the compliant review ask (M11) rather than inventing proof.
- **Why:** Fabricated proof is a platform-policy and legal risk and destroys trust when found. Honest proof from day one costs nothing.
- **Evidence:** Source business (a local mobile service business, 2026): the rebuilt site showed no reviews, ratings, counts, guarantees, prices or turnaround times because none were verified; proof was limited to the method, a qualification statement, an independence statement and real work photos. No outcome measured.

### M05-R05 — Real-photo policy with a privacy check before publishing
`[D-IMPLEMENTED]` Use real photos and footage of the business's own work and products where the founder has the rights. Before publishing any photo or clip, check frames, screens and backgrounds for identifiers (plates, serial or vehicle numbers, house numbers, addresses, faces or voices without consent, order slips, customer names, desktop icons, tokens, tags and stickers) and record the check. Require alt text. Hold, never silently edit, anything that fails; ask the founder.
- **Why:** One visible identifier in a published image cannot be undone, and an image can contradict the claims register.
- **Evidence:** Source business (a local mobile service business, 2026): the photo review flagged four risks on a launch set (a partly visible identifying number, a sticker that revealed a location, a stray desktop icon, undersized screenshots) for the founder before launch; built and used; no outcome measured.

### M05-R06 — Consent method: founder rule, official-source legal check, region defaults, matching policy, disclosure test
`[D-IMPLEMENTED]` Decide consent in this order and record each step in a consent decision record: (1) the founder states the preference (for example "a banner only if legally required"); (2) the AI researches the legal requirement from official sources for every region the business serves or advertises to; (3) set region-specific defaults (for example consent denied by default in regions that require opt-in, granted elsewhere only where the law allows it); (4) write a privacy policy that describes exactly the tags and tools that run; (5) add a test that the policy disclosures match the tags found in the built output. Honour any earlier refusal a visitor stored. Implement with RI05.
- **Why:** A banner that is not needed costs conversions and covers content; a missing banner where one is needed is a legal exposure. A policy that names tools that do not run, or omits tools that do, is a misstatement.
- **Evidence:** Source business (a local mobile service business, 2026): the site moved from "all granted, no banner" to an opt-in banner and then, after the founder's rule and an official-source check, to no banner with consent denied by default in 32 regions that require it and the privacy policy rewritten; the mobile banner had been covering the hero text above the call bar. Built and used; no conversion effect measured.

### M05-R07 — Content privacy and claims screen with a keep-out list
`[D-IMPLEMENTED]` Before any real clip, photo or story is scheduled, screen it against a written keep-out list: personal identifiers, customer faces or voices without consent, prices if prices are never advertised, services on the never-advertise list, results the footage does not show, possible duplicates. Screen audio from the transcript and frames at readable resolution. Hold failures; never edit them without the founder.
- **Why:** Content volume makes manual spotting unreliable; a fixed list makes the screen repeatable.
- **Evidence:** Source business (a local mobile service business, 2026): across two screening runs, 5 of 9 candidate clips were held (identifiers on screen, a universal-coverage claim, a quoted price, a plate, a face or voice). The first run used low-resolution previews and checked audio from transcripts only, so small text could be missed.

### M05-R08 — Caption, title and location wording rules and a banned-words list
`[D-IMPLEMENTED]` Keep a short wording-rules file: how the business names itself, how it describes where it operates (and which two phrasings are forbidden because they mislead), the standard closing line, banned words and claim types, title length limits per platform. Check captions and titles against it in the content QA gate (M09).
- **Why:** Small phrasing choices ("only in X", "X and surrounding areas") create implied promises or hide real coverage. A fixed wording file removes the daily judgement call.
- **Evidence:** Source business (a local mobile service business, 2026): wording rules were written after two phrasings were found to either exclude nearby towns or imply no travel fee; rules applied to every video caption and title. No outcome measured.

### M05-R09 — Audit legacy content first
`[D-OBSERVED]` On day one of an existing business, audit content that predates the rules, starting with pinned posts, top-performing posts, the home page, the oldest listings and anything shown in paid ads. Score each item against the truth file, claims register and never-say list; fix or remove by severity (see procedure step 7). Repeat quarterly for pinned and top content.
- **Why:** Old content that gets the most views carries the largest claim risk, and new rules do not reach it automatically.
- **Evidence:** Source business (a local mobile service business, 2026): the pinned and most-viewed posts made before the rules held the biggest claim risks (a price, unsupported credentials, a service the business does not offer). One post failed a common-sense check after going live on four accounts and had to be deleted from all four the same day.

### M05-R10 — Public-presence freeze with evidence preservation
`[D-IMPLEMENTED]` Keep a written freeze runbook. When the founder says stop, or after an unexplained public change or customer report: no agent may modify, delete, publish or "correct" any listing, page, profile, ad, price, schema or post; the freeze also holds any pending "publish" answer until the founder re-confirms; preserve evidence first (captures, exports, platform change histories, approval trail); run a read-only audit; report; lift only on the founder's recorded word. Pause rather than delete. Test the freeze once at setup (D6). See `../../skills/freeze-switch/SKILL.md`.
- **Why:** Fixing in a hurry destroys the evidence needed to find the cause, and an agent that "corrects" during an incident compounds it.
- **Evidence:** Source business (a local mobile service business, 2026): after an unexplained report, a freeze stopped all public changes within the same day; two pending publish approvals were held; the audit used the approval trail to check which public changes had an approval on record. Control only; no outcome measured.

### M05-R11 — Every claim needs substantiation before it is published
`[EXT]` Treat every objective claim about the product, price, performance, origin, environmental benefit or results as requiring evidence on file before publication, and store the evidence reference next to the claim in the claims register. If the evidence is missing, the claim goes on the never-say list until it exists. High-risk categories (health, supplements, financial, children's products, cosmetics, food) need qualified review before any claim is approved.
- **Why:** Regulators and platforms judge claims by whether the advertiser had a reasonable basis at the time of the claim.
- **Source:** FTC Policy Statement Regarding Advertising Substantiation (Federal Trade Commission), https://www.ftc.gov/legal-library/browse/ftc-policy-statement-regarding-advertising-substantiation ; FTC "Advertising and Marketing" business guidance, https://www.ftc.gov/business-guidance/advertising-marketing · **Verify by:** 2027-05-31

### M05-R12 — Endorsements, influencer posts and consumer reviews follow FTC rules
`[EXT]` Disclose material connections (free product, payment, affiliate commission, employment, family) clearly and close to the endorsement, in the same medium; require the same of creators and affiliates in writing; never write, buy, trade for or suppress reviews; never present reviews of a different product as reviews of this one; never use AI-generated or fake reviews or testimonials. Record the rule in the claims file and apply it in M09, M11 and M13.
- **Why:** The FTC Endorsement Guides and the 2024 consumer-reviews rule make deceptive reviews and undisclosed endorsements enforceable violations with civil penalties.
- **Source:** FTC Endorsement Guides (16 CFR Part 255) and FTC "Disclosures 101 for Social Media Influencers", https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers ; Trade Regulation Rule on the Use of Consumer Reviews and Testimonials (16 CFR Part 465), https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465 · **Verify by:** 2027-05-31

### M05-R13 — Price-reference, discount and scarcity claims need a real basis
`[EXT]` A "was" or "regular" price is allowed only if it is a price at which the item was actually offered in good faith, for a meaningful period, recently, in the same market. A "% off" or "sale" claim must be computed from that reference. Record for every promoted price reference: the former price, the dates and channels it applied, and who approved. Do not publish countdown timers that reset, "only 3 left" when stock is not low, or "limited edition" without a limit. For EU/UK sales, apply the lowest-price-in-the-prior-30-days rule for announced reductions.
- **Why:** Fictitious comparative prices and false urgency are classic deceptive-pricing violations; clearance campaigns under inventory or cash pressure are the highest-risk moment.
- **Source:** FTC Guides Against Deceptive Pricing (16 CFR Part 233), https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233 ; EU Directive 98/6/EC Article 6a as inserted by Directive (EU) 2019/2161, https://eur-lex.europa.eu/eli/dir/2019/2161/oj · **Verify by:** 2027-05-31

### M05-R14 — Textile, fibre, origin, care and environmental claims follow the labelling rules
`[EXT]` For apparel and other textile products: state fibre content by generic name and percentage on the label, and keep product-page fibre content identical to the label; apply the country-of-origin disclosure rules for textiles; use "Made in USA" only if the product meets the FTC's "all or virtually all" standard; supply care instructions that comply with the Care Labeling Rule; treat "eco", "sustainable", "organic", "recycled", "biodegradable" and "carbon neutral" as claims that need specific, substantiated, qualified wording. Put approved fibre, origin and care wording in the catalog truth file and test product pages against it.
- **Why:** Mislabelled fibre content and unqualified environmental claims are standing enforcement areas, and product pages count as advertising for these rules.
- **Source:** Textile Fiber Products Identification Act and 16 CFR Part 303, https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-303 ; FTC "Threading Your Way Through the Labeling Requirements Under the Textile and Wool Acts", https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts ; Made in USA Labeling Rule (16 CFR Part 323) ; Care Labeling Rule (16 CFR Part 423) ; Green Guides (16 CFR Part 260), https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-260 · **Verify by:** 2027-05-31

### M05-R15 — Shipping, delivery and refund promises must be kept
`[EXT]` Publish a shipping time only if the business can meet it for most orders; if an order will be late, notify the customer and offer to cancel with refund; do not advertise "free shipping" with a hidden condition. Keep the shipping and returns pages identical to the Merchant Center and structured-data policies (M06). Record the promise, its basis and its owner in the claims register.
- **Why:** The FTC Mail, Internet or Telephone Order Merchandise Rule requires a reasonable basis for shipping claims and prompt notice of delays.
- **Source:** FTC Mail, Internet, or Telephone Order Merchandise Rule (16 CFR Part 435) and the FTC "Business Guide to the Mail, Internet, or Telephone Order Merchandise Rule", https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-435 · **Verify by:** 2027-05-31

### M05-R16 — Consent and privacy law basics: GDPR/ePrivacy, US state privacy laws, opt-out signals
`[EXT]` Determine, per region served, whether non-essential cookies, pixels and analytics need opt-in consent (EU/UK: yes, under the ePrivacy rules and GDPR) or opt-out and notice (many US states). Check US state thresholds (revenue, number of consumers, share of revenue from selling data) before assuming a law applies; where it applies, honour opt-out preference signals such as Global Privacy Control, offer a "do not sell or share" path and keep a current privacy policy. Do not use session-replay or ad pixels on pages that collect sensitive data without a legal check. Keep a one-page record of the analysis per region (template: consent decision record) and re-check at the verify-by date.
- **Why:** Obligations differ by region and change; thresholds decide whether a US law applies at all, and ad platforms impose their own consent rules for EEA/UK traffic.
- **Source:** Regulation (EU) 2016/679 (GDPR), https://eur-lex.europa.eu/eli/reg/2016/679/oj ; Directive 2002/58/EC as amended (ePrivacy), https://eur-lex.europa.eu/eli/dir/2002/58/oj ; California Consumer Privacy Act, https://oag.ca.gov/privacy/ccpa ; IAPP US State Privacy Legislation Tracker, https://iapp.org/resources/article/us-state-privacy-legislation-tracker/ ; Global Privacy Control, https://globalprivacycontrol.org/ ; Google EU user consent policy, https://www.google.com/about/company/user-consent-policy/ · **Verify by:** 2027-05-31

### M05-R17 — Marketplace and advertising platform policies are part of the claims check
`[EXT]` For each marketplace, shopping feed or ad platform the business uses, the AI reads the current seller, listing and advertising policies (restricted claims, required product data, review and incentive rules, prohibited content) and adds the binding ones to the claims file as "platform rules" with the policy name, page and date read. A listing or ad is not published until it passes both the claims register and the platform rules.
- **Why:** Platforms enforce their own claim rules, often stricter than law, and account suspension is a growth-stopping event.
- **Source:** Google Merchant Center policies (Google), https://support.google.com/merchants/answer/6149970 ; Google Ads policies (Google), https://support.google.com/adspolicy/answer/6008942 ; the seller policy pages of each other marketplace used (name the document and the date read in the claims file) · **Verify by:** 2027-05-31

## 4. Procedure

Run once at P1, then on each trigger named in step 10. Inputs: discovery interview answers (D1), asset audit (D2), existing public surfaces.

1. **Collect facts.** From the interview and public sources, fill `templates/entity-truth-file.md`. Mark each field `founder-stated`, `verified-by-document` or `unknown`. Never ask the founder what a public source (registry, own site, listing) can answer; read it first. Decision point: if two sources disagree, ask the founder once and record the answer.
2. **Founder approves the truth file.** Present it as a founder decision card (`../../skills/founder-decision-cards/SKILL.md`). Record the approval in `memory/DECISIONS.md` (type `decision`) and put the DEC id in the file header.
3. **Build the claims register.** List every claim the business wants to make, one row per claim in `templates/claims-register.md` (instance file `knowledge/claims.md`, exact table format). For each: claim text, the evidence, approver (DEC id), surfaces where it may appear. Apply R11 and R13 to R16 per claim class. Decision point: no evidence means the claim goes on the never-say list, not into the register.
4. **Write the never-say list and never-invent list** (`templates/never-say-list.md`). Add credential wording. Add every platform rule found under R17.
5. **Write the privacy keep-out list** (`templates/privacy-keep-out-list.md`) and the wording rules (R08).
6. **Decide consent** with `templates/consent-decision-record.md`, steps in R06. Official sources only (`prompts/consent-legal-check.md`). Decision point: per region record "consent required", "opt-out and notice", or "not served". Implement with RI05 and M06; add the disclosure test.
7. **Scan every public surface.** List surfaces (site pages, product pages, listings, profiles, marketplace listings, ads, pinned and top posts, email templates, auto-replies, press and directory copies). Check each against truth file, register, never-say list and privacy list using `prompts/surface-scan.md`. Record results in `templates/legacy-content-audit.md` with a severity: **S1** false or illegal claim or private identifier (take it down first if it cannot be fixed within 24 hours), **S2** unsupported or off-register claim (fix within 7 days), **S3** wording-rule miss (fix at the next edit). Fixes to public surfaces follow M04 and the publish-approval procedure.
8. **Wording review.** For new copy, run the two-round independent review with `prompts/claims-wording-review.md`. Record both rounds as EV rows (evidence type `review`, reviewer different from author).
9. **Gate.** Put the claim tests (never-say strings, credential wording, no fake ratings, fibre and origin match) in the release gate (RI02) so a failing test blocks publication. Hosted-store path with no test runner: use the manual checklist twin (`checklists/P2.md`).
10. **Maintain.** Triggers: a new claim, a new region, a new platform, a new product category, a complaint, a regulator or platform notice, each verify-by date, each quarter (legacy audit of pinned and top content). Every change is a new approved row, never an edit of history.
11. **Freeze readiness.** Fill `templates/freeze-runbook.md` with the business's real surfaces and who holds each login. Test it once: the AI lists every surface and shows that it can stop each automation (M18 registry) without deleting anything. Record in EVIDENCE.md.
12. **Approval trail.** Keep `templates/approval-trail-log.md` current: for every public change, what changed, where, the version or hash, the approving DEC row, the live-check timestamp. A public change with no row is an incident (`core/procedures/incident.md`).

## 5. Templates and prompts

Templates (in `templates/`):
- `entity-truth-file.md` — the business facts file.
- `claims-register.md` — exact `knowledge/claims.md` format plus a claim-evidence worksheet.
- `never-say-list.md` — never-advertise, never-invent, credential wording.
- `privacy-keep-out-list.md` — content screen list.
- `consent-decision-record.md` — consent decision per region.
- `freeze-runbook.md` — stop, preserve, audit, lift.
- `approval-trail-log.md` — public change log.
- `legacy-content-audit.md` — surface audit table with severity.

Prompts (in `prompts/`):
- `claims-wording-review.md` — two-round independent wording review.
- `surface-scan.md` — live-versus-claims scan of a surface.
- `consent-legal-check.md` — official-source consent research.
- `privacy-screen.md` — image, clip and post privacy screen.
- `legacy-audit.md` — day-one audit of old content.

Shared: `../../prompts/claims-checker.md`, `../../prompts/independent-reviewer.md`, `../../prompts/review-lenses.md`.

## 6. Reference implementations

| ID | Capability needed | Use here |
|---|---|---|
| [RI01 truth-file-to-schema](../../reference-implementations/RI01-truth-file-to-schema/SPEC.md) | A machine-readable facts file that feeds copy and structured data | Makes R01 enforceable: facts exist once. |
| [RI02 built-output-guard-tests](../../reference-implementations/RI02-built-output-guard-tests/SPEC.md) | A way to run text checks on the built or exported pages | Never-say strings, no fake ratings, fibre and origin match (R03, R14). |
| [RI05 consent-by-region](../../reference-implementations/RI05-consent-by-region/SPEC.md) | Consent defaults by visitor region; tags honour them | R06 and R16. |
| [RI06 honest-form-signed-delivery](../../reference-implementations/RI06-honest-form-signed-delivery/SPEC.md) | A form that states only what really happened | Privacy notice at the point of data collection. |

Skills: [claims-check](../../skills/claims-check/SKILL.md), [content-qa-gate](../../skills/content-qa-gate/SKILL.md), [freeze-switch](../../skills/freeze-switch/SKILL.md), [approval-preview](../../skills/approval-preview/SKILL.md), [authorization-records](../../skills/authorization-records/SKILL.md), [independent-review](../../skills/independent-review/SKILL.md).

## 7. Worked example

- `examples/kestrel-claims-and-consent.md` — *Synthetic example:* a from-zero clothing brand builds its truth file, claims register, price-reference record and consent decision.
- `examples/harbor-lane-legacy-audit.md` — *Synthetic example:* an established local service audits its pinned content and runs a freeze.

## 8. Failure modes and anti-patterns

| Failure | Early detection | Fix |
|---|---|---|
| A tool's suggestion silently overrides the truth file (an SEO plugin adds a street address) | Built-output test comparing schema to the truth file fails | Log as rule decision; keep the file |
| Claims live in people's heads or a chat | Register has fewer rows than the claims found by the surface scan | Scan, add rows or delete claims |
| Review round skipped because "it is a small edit" | EV rows show no `review` evidence for a published page | Treat as unreviewed; run both rounds now |
| Rule checks pass but the content is wrong in a common-sense way (a video with a wrong explanation) | A fresh-context reviewer reads for sense, not only for rules | Add the "does this make sense to an expert" lens |
| Old pinned post still carries an unsupported claim | Quarterly legacy audit | Fix by severity |
| Banner added by default and covers content, or no banner where law needs one | Consent decision record missing or lacks official sources | Redo R06 |
| Privacy policy names tools that do not run | Disclosure test fails | Rewrite policy from the tags found |
| A "was" price with no history | Price-reference record missing | Remove the reference price until a basis exists |
| Founder decision asked repeatedly with no answer | Same open question in three status updates | Escalate as a decision card with a default and a deadline |
| Freeze never tested | No EV row for freeze test | Test it now |

## 9. Metrics

| Metric | How | Frequency | Counts as a result |
|---|---|---|---|
| Surface coverage | Surfaces scanned / surfaces listed (from the audit table) | At P1, then monthly | 100% scanned |
| Open S1 findings | Count of S1 rows with no fix | Weekly | 0 |
| Claims without evidence | Register rows with empty Evidence | Monthly | 0 |
| Public changes without approval row | Approval trail audit (published URLs vs rows) | Monthly | 0 |
| Review coverage | New claim-bearing pages with two `review` EV rows / total | Monthly | 100% |
| Consent test | Disclosure-versus-tags test result | Each release | Pass |
| Verify-by overdue | `[EXT]` rules used past their date | Quarterly | 0 |

## 10. Done criteria

### P1
- [ ] **M05-P1-01** Entity truth file exists at `knowledge/brand-entity.md`, every field filled or marked `unknown` with a fallback, and the file header cites a founder decision row (DEC) dated before any public page was published. *Evidence:* approval
- [ ] **M05-P1-02** `knowledge/claims.md` has an `## Approved claims` table (every row has Evidence and Approved (DEC) filled) and a `## Never say` list with at least 5 entries, plus a never-invent list and credential wording in the working file. *Evidence:* file
- [ ] **M05-P1-03** Surface scan covers 100% of the listed public surfaces: the audit table lists every surface from the systems map, and no row is "not scanned" without a stated reason. *Evidence:* export
- [ ] **M05-P1-04** Zero open S1 findings on any public surface. *Evidence:* live-check
- [ ] **M05-P1-05** Consent decision record exists, names at least one official source per served region (name, URL, date read), and has a founder decision row. *Evidence:* approval
- [ ] **M05-P1-06** Freeze runbook has every public surface and a named pause method, and one freeze dry run is recorded with an EV row showing all surfaces paused. *Evidence:* export
- [ ] **M05-P1-07** Claim-bearing pages published so far each have two review EV rows (round 1 and round 2) from a reviewer who is not the author. *Evidence:* review

### P2
- [ ] **M05-P2-01** Legacy content audit completed for pinned and top-performing content on every account (audit list built in the order of `prompts/legacy-audit.md`), with S1 and S2 closed. *Evidence:* export
- [ ] **M05-P2-02** Claim tests (never-say strings, credential wording, no invented ratings or reviews, product fibre and origin text equal to the catalog truth) run in the release gate and the last run shows 0 failed, 0 skipped. Hosted-store path: the manual checklist twin is filled and attached for the last release. *Evidence:* test-report
- [ ] **M05-P2-03** Approval trail log has a row for every public change in the last 30 days, each with a live-check cell filled. *Evidence:* export
- [ ] **M05-P2-04** `[EXT]` compliance rules used by the business (price references, endorsements and reviews, textile or sector labelling, shipping promises, privacy by region) each have a claims-register or consent row that cites the source and a verify-by date not in the past. *Evidence:* file
- [ ] **M05-P2-05** Platform rules block in `knowledge/claims.md` lists each marketplace, shopping feed and ad platform in use with policy name, page and date read. *Evidence:* file

### P3
- [ ] **M05-P3-01** An automated scan of all public surfaces (RI02-style checks plus live fetch) runs monthly, writes a dated report, and the last three reports exist. *Evidence:* export
- [ ] **M05-P3-02** Quarterly legacy audit of pinned and top content has been run at least once after P2, with the result in the audit table. *Evidence:* export
- [ ] **M05-P3-03** Every automation that can publish is checked monthly against the registry and the approval trail; the last reconcile is under 31 days old. *Evidence:* export


## 11. Dependencies, cost and effort

- **Depends on:** M01 (ledger, knowledge files, approvals), M02 (independent review, evidence states, release gate).
- **Used by:** M06, M07, M09, M10, M11, M13, M14, M15 (all publish through it).
- **Cost:** no paid tool is required. Qualified legal review for high-risk claims is a founder decision (cost unknown; get a quote, do not assume).
- **Effort:** P1 about 4 to 8 hours of AI work plus one 20-minute founder session per register; P2 about 4 hours; P3 depends on the scanner used (a script from RI02 is free).

## 12. Adapters

The module needs these capabilities; see `../../adapters/site/README.md`, `../../adapters/analytics/README.md`, `../../adapters/marketplaces/README.md`:
- a place for the truth and claims files (the instance repo),
- a way to run text checks on built or exported pages (a test runner, or the manual checklist twin for hosted stores: copy the live page text into the check),
- a consent tool or hand-written consent script that supports regional defaults,
- a way to list public surfaces per platform (platform change histories for the freeze runbook).

## 13. Review date

Re-verify every `[EXT]` rule and its source by **2027-05-31**. Re-verify sooner on a regulator announcement, a platform policy change or when entering a new region.
