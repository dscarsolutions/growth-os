# M09 — Content and social media

> **Applies to:** every business with, or planning, a public social presence (e-commerce, local service, service-area, B2B, professional service, SaaS/app, creator, hybrid) · **Default levels:** P1 on at activation; P2 once a weekly cadence is stable; P3 only as experiments · **Depends on:** M01, M02, M05 · **Framework version:** 1.0.0

## 1. Purpose

Keep the business's public accounts active, accurate and safe to publish without the founder reviewing every post. The module fixes who approves what, when posts go out, how real content is mixed with filler, how far ahead the queue runs, how every public line is checked before it is scheduled, and how the business learns which content types work on which platform.

## 2. When it applies

Applies to every business that posts, or will post, on any social platform or short-video channel. Default level is P1.

**Branch on stage**
- **From zero (no accounts, no audience, no assets):** create clean business accounts first (M09-R12), write the profile basics (M09-R13), then start in approval mode (M09-R14): the AI drafts, the founder approves every post. Move to the real-asset-approval plus QA-gate mode only after the gate shows a stable pass rate. Build the first golden reference assets (M09-R07) from the first approved posts. An e-commerce brand with no product photography yet starts with the recording card (M09-R10) before anything else.
- **Existing (accounts, history, a posting habit):** run the account hygiene audit first (Step 1 in section 4), reconcile what each platform shows as scheduled and posted against the record, then run the QA gate over everything already scheduled. Expect the first run to fail items.

**Branch on the main constraint (from discovery)**
- **Demand is the constraint:** content is the main free acquisition lever. Run P1 and P2 fully; measure DM and link clicks per content type (M09-R19).
- **Capacity is the constraint (a service business booked out):** do not push content that creates leads the business cannot serve. Keep accounts alive at the minimum slot count, favour proof and education over offers, and send inquiries to the waiting-list or intake path in [M12](../M12-leads-customers/MODULE.md).
- **Inventory is the constraint:** feature only items in stock or with a dated restock; the claims file ([M05](../M05-truth-claims-compliance/MODULE.md)) must list current availability wording. Pre-launch drops are allowed only with a stated ship window.
- **Cash is the constraint:** real content costs time, not money. Use no paid music, no paid tools beyond the scheduler, and no AI filler until the real-content routine exists (M09-R03).
- **Founder attention is the constraint:** batch approvals into one weekly session (the weekly approval batch in M09-R01); the QA gate and the privacy screen carry the rest. Never ask the founder to approve single posts through the week.

**When it does not apply:** a business that has decided not to use social channels sets M09 to Off in `plan/activation.md` with the reason, and relies on [M07](../M07-search-entity-ai-visibility/MODULE.md) (search and entity), [M11](../M11-reviews-reputation/MODULE.md) (reviews) and [M13](../M13-outreach-partnerships-marketplaces/MODULE.md) (outreach and marketplaces) for reach. Even then, keep one reserved, accurate profile on each major platform so no one else holds the brand name (M09-R12, M09-R13).

## 3. Rules

### M09-R01 — Founder one-tap approval of each real asset
`[D-IMPLEMENTED]` Make the founder's approval of every real asset (a photo, clip or story about the business's own products, work or customers) a single tap on a flag in the tool where the assets live (for example "favourite" in an editor, "approved" album, or a thumbs-up in a shared folder). The AI writes titles, captions, tags and schedules only for flagged assets and never edits the approved footage itself. After the tap, the AI runs the privacy and claims screen from the keep-out list (M09-R10) and holds any asset that fails; a hold goes back to the founder with the reason, it is never silently fixed. When the founder has little time, batch the taps into one weekly session.
- **Why:** The founder keeps control of what real people, places and products appear publicly, and the AI still does all the handling work. A tap alone is not a safety check, so the screen follows it.
- **Evidence:** Source business (a local mobile service business, 2026): approval was one tap on a favourite in the editing tool and agents did metadata and scheduling. At the first check after the tap, 2 of 3 approved clips failed an agent privacy and claims screen and 1 was a duplicate; 3 of 6 candidates had been held in an earlier check.

### M09-R02 — Fixed slots, one asset to all accounts, schedule never "publish now"
`[D-IMPLEMENTED]` Post in fixed daily slots chosen by the founder (record them in `knowledge/content-rules.md`). Send one asset to every account the format fits. Always use the scheduler's "select time" action, never "publish now". Before confirming each schedule action, re-check the destination boxes one by one because schedulers can pre-tick accounts. After saving, reload the scheduler and read the calendar back to confirm the item, time and destinations (verify after reload). Test slot times against each other through a change brief ([M04](../M04-change-management-experiments/MODULE.md)); do not copy another business's times.
- **Why:** Consistency is cheap to keep when the slots are fixed, and the destination check stops posts going to the wrong account. A reload read-back catches silent failures.
- **Evidence:** Source business (a local mobile service business, 2026): 33 scheduled entries in one week were posted with 0 failed, and later weeks also recorded 0 failed; the planned comparison of two slot times was never run, so the slot times themselves are untested.

### M09-R03 — AI-generated filler only after a real-content routine exists
`[D-IMPLEMENTED]` Do not use AI-generated filler (animated explainers, generated images, synthetic voice videos) as the main content. Allow it only when (a) the real-content routine in M09-R10 exists and has run, (b) it follows the mix rule in M09-R05, and (c) each filler item passes the QA gate (M09-R06). For apparel and other physical products, filler means product and styling slideshows or lookbook animations built from real product photos, never synthetic people wearing the product. Never present AI-generated people as customers.
- **Why:** Real footage drew more views per post in the only comparison available, and filler cannot carry trust or proof.
- **Evidence:** Source business (a local mobile service business, 2026): in week 1, 12 AI-animated posts averaged 479 views per post against 2,244 for 1 real clip (single data point, views read from platform screens); no lead was attributed to either.

### M09-R04 — Creative versions chosen by side-by-side founder review
`[D-IMPLEMENTED]` When two creative versions exist (template, cover, caption style, thumbnail), show the founder both versions of the same asset side by side and record the choice and the date in the decision ledger. Treat the choice as a preference until views or clicks show a difference; test the versions against each other with a change brief if the difference matters.
- **Why:** Founders judge creative faster and with more confidence from a direct comparison than from a description.
- **Evidence:** Source business (a local mobile service business, 2026): the founder compared two versions of one short side by side and chose one; the versions were never compared on views, so the preference is the only evidence.

### M09-R05 — Mix rule: real content first, filler capped, never silent
`[D-IMPLEMENTED]` Apply this mix per slot day and write the numbers into `knowledge/content-rules.md`. Starting values: 0 real assets that day means at most 1 filler post; 1 real asset means the real asset first and at most 1 filler; 2 or more real assets means real assets only. Never more than 1 filler item per day. Never let an account go silent: if neither real content nor allowed filler is ready, raise the runway alert (M09-R09) and tell the founder. Add category caps (for example at most a set share of promotional posts in any 10 posts) and the per-platform duplicate check from M09-R15.
- **Why:** The founder wants real work to lead, the accounts to stay alive and no flooding with generated content.
- **Evidence:** Source business (a local mobile service business, 2026): the runway target was reached (14 to 18 days ahead) but in practice only 1 real clip was posted in 12 days, so the mix was almost all filler. The rule needs a real-content supply (M09-R10) to work.

### M09-R06 — Content QA gate by a reviewer from a different model
`[D-IMPLEMENTED]` Before anything is scheduled, a reviewer from a different model or vendor than the writer, in a fresh context, reads every script, on-screen text, title and caption and returns PASS, or FAIL with the failing line and an exact rewrite. Use the criteria in [templates/content-qa-checklist.md](templates/content-qa-checklist.md) and the reviewer prompt in [prompts/content-qa-reviewer.md](prompts/content-qa-reviewer.md). Only a PASS on the exact final text counts; any later change, even shortening a title, needs a new PASS. Record each result in the gate log (template). Scheduled items with no PASS are fixed or deleted before a cutoff time on their day. A fail means it does not post; a missed day is better than a bad post. Run the gate over items already scheduled the first time it is switched on. See [skills/content-qa-gate/SKILL.md](../../skills/content-qa-gate/SKILL.md).
- **Why:** The writer checked rules (prices, location) but not sense. A published video with a meaningless opening and a circular closing line showed that rule checks alone miss plain nonsense.
- **Evidence:** Source business (a local mobile service business, 2026): the gate log holds 29 passes and at least 11 fails. On its first run all 10 already-scheduled items failed (over-claiming, assuming a single cause, jargon, advice). The rewritten reference video was judged much better by the founder; there is no view or lead difference between gated and ungated posts.

### M09-R07 — Golden reference asset per format; hook makes sense alone and states the WHY
`[D-IMPLEMENTED]` Pick one approved asset per format (short video, carousel, story, product post) as the golden reference and store its text in `knowledge/content-rules.md`. Every new draft is compared with it at the QA gate. The hook must make sense read alone, name a real customer problem, desire or question, and state the WHY within the first seconds or first line. Use plain, confident wording and hedged claims ("some", "may") instead of universal claims; a fix or product step promises no outcome the footage or evidence does not show.
- **Why:** A concrete exemplar guides writers better than abstract rules, and the hook is the only part many viewers see.
- **Evidence:** Source business (a local mobile service business, 2026): one approved video became the reference for all new scripts; the evidence is the founder's preference only (the reference got 455 views against an average of 479 for filler, so no measurable lift).

### M09-R08 — Topic backlog with a duplicate rule
`[D-IMPLEMENTED]` Keep a backlog of ideas with hook, customer question, keywords, audience, status and the claim it relies on ([templates/topic-backlog.md](templates/topic-backlog.md)). One idea per post. A new topic is a duplicate if it answers the same customer question or reuses a hook; reject it or merge it. Refill the backlog when fewer than 3 approved topics remain. Put topics that touch held claims or unavailable items on hold with the reason.
- **Why:** It prevents repetitive posts and keeps topics inside the claims file.
- **Evidence:** Source business (a local mobile service business, 2026): 2 duplicates were caught before posting; no outcome was measured.

### M09-R09 — Runway target, alerts and "verify before done"
`[D-IMPLEMENTED]` Measure runway as days of posts already scheduled. Set the target (starting value: 14 days ahead for each account) in `knowledge/content-rules.md`. Raise an alert to the attention inbox when runway falls under 2 days, when a post fails, or when a posting tool is signed out; the alert goes to the founder only through the decision-card path ([M01](../M01-operating-record/MODULE.md)). The daily routine (section 4, Step 9) ends with "verify before done": yesterday's posts are checked live, the next 48 hours are QA-gated, and empty slots for the runway window are listed. Check each platform's field limits (for example title length) when writing metadata. See [skills/content-runway/SKILL.md](../../skills/content-runway/SKILL.md).
- **Why:** Silence came from an empty queue, and failures came from unverified runs.
- **Evidence:** Source business (a local mobile service business, 2026): runway went from 0 days to 14 to 18 days over about two weeks, with 0 failed posts recorded in the following 11 days. Background renders that ended the session unscheduled and a platform title-length limit caused misses before the checks were added.

### M09-R10 — Real-content recording routine
`[HYP]` Set up a recording routine so a steady supply of real assets exists: a one-page card with a shot list, a keep-out list, a phone setup, a weekly cadence and a "failure becomes rule" loop ([templates/real-content-recording-card.md](templates/real-content-recording-card.md); [skills/real-content-recording-card/SKILL.md](../../skills/real-content-recording-card/SKILL.md)). When an approved asset fails the privacy or claims screen, add a filming rule to the card so the next shoot avoids it. For e-commerce, the shots are packing, unboxing, try-on, fabric close-ups, behind the scenes and customer-permitted content.
- **Why:** Real content outperformed filler in the only comparison, and approved assets kept failing the keep-out screen until each failure became a filming rule.
- **Test it:** Metric: approved real assets per week and real share of published posts. Window: 4 weeks from the first shoot. Pass rule: set in the change brief before starting (suggested: at least 3 approved real assets per week in each of the 4 weeks, and real posts at least half of all posts). Fail: under half of that. Run through a change brief ([M04](../M04-change-management-experiments/MODULE.md)). The source business built and reviewed this routine but the founder never saw it, so it has no result.

### M09-R11 — Speak to every level of expertise; wording is a hypothesis
`[D-IMPLEMENTED]` Use the accurate product or service names and also the customer's everyday and symptom words; never treat different things as the same thing. For apparel: product names plus plain fit and feel words (for example "relaxed", "runs small"), spoken to fashion insiders and casual shoppers. Judge wording by qualified leads, clicks and sales, not by engagement alone. Record wording choices as hypotheses until search or DM-language data supports them ([M07](../M07-search-entity-ai-visibility/MODULE.md) vocabulary register).
- **Why:** Buyers search and speak at different expertise levels, and engagement is not demand.
- **Evidence:** Source business (a local mobile service business, 2026): built and used as a business-wide principle; no measurement exists. The only language analysis was a theme count of about 50 direct messages.

### M09-R12 — Clean business accounts
`[D-OBSERVED]` Before any automation, create or confirm a clean business portfolio: business accounts separate from personal profiles, the Instagram account linked to the Facebook Page, a backup admin on each platform, two-factor on, and no personal profile posting as the brand. Record every account in `knowledge/systems-map.md` and `knowledge/automation-registry.md` ([M18](../M18-automation-ai-workforce-safety/MODULE.md)). The AI must not link accounts, open settings or ask for logins until the founder has done or approved the cleanup. Use [templates/account-hygiene-checklist.md](templates/account-hygiene-checklist.md).
- **Why:** Mixed accounts block native automation and put the brand at risk from posts by the wrong identity.
- **Evidence:** Source business (a local mobile service business, 2026): mixed personal and business accounts, an old partner portfolio and an unlinked Instagram account made the Instagram auto-reply impossible, meant Page messages were never read by agents and delayed first-post verification by 10 days. An off-brand comment appeared from the business account on another party's post; who wrote it was never verified.

### M09-R13 — Profile basics: what you sell, for whom, where, one clear action
`[D-IMPLEMENTED]` Every profile (bio, About, Page, link page) states what the business sells, for whom, where it serves or ships, and one clear action (a link, a text line, a booking or shop link). Respect each platform's character limits. Do not put prices, unapproved claims or shipping promises in bios unless they are in `knowledge/claims.md`. Use [templates/profile-basics.md](templates/profile-basics.md).
- **Why:** Profile visits are wasted when the profile has no action or does not say what is sold.
- **Evidence:** Source business (a local mobile service business, 2026): one platform showed 88 profile visits in 7 days with no contact action in the bio; the bios were then updated, and the effect was not measured.

### M09-R14 — Draft-for-approval overnight mode: start there, graduate to autopilot
`[D-REJECTED]` Do not copy the source business's nightly draft-for-approval runbook as a lasting mode, and do not jump straight to autopilot either. Start every new business in approval mode (the AI drafts, the founder approves each post), record the QA gate pass rate weekly, and graduate to autopilot (founder approves real assets only, QA gate approves the rest) when the gate shows a stable pass rate for the number of weeks the founder chooses; record the graduation as a decision row (default suggestion: 4 clean weeks, not evidence-based).
- **Why:** The overnight approval mode was replaced because the founder wanted no previews, and the autopilot that replaced it published items that all failed the first QA run.
- **Evidence:** Source business (a local mobile service business, 2026): the overnight approval mode ran at most once or twice before being superseded; the autopilot that replaced it left 10 scheduled items that all failed the first QA gate run.
- **Do instead:** Start in approval mode, write the graduation test into the decision ledger, graduate after the QA gate shows a stable pass rate, and keep the real-asset tap (M09-R01) after graduation.

### M09-R15 — "No filler, stop when the batch runs out" with category caps and duplicate check
`[D-REJECTED]` Do not stop posting when the current batch of real assets runs out. Keep the rule's two useful parts: category caps (a maximum share of any one content category, for example promotional or one product line, in any 10 posts) and a per-platform duplicate check before scheduling. The duplicate check covers: asset inventory, same asset or subject within 30 days, calendar, the asset's post badge in the tool, the live profile, and the slot. Re-post an asset to platforms it missed.
- **Why:** The stop rule left accounts silent for long stretches, while the caps and the duplicate check kept quality.
- **Evidence:** Source business (a local mobile service business, 2026): accounts posted nothing for about two weeks once and for about a week twice under the stop rule; the duplicate check reconciled 35 of 35 posts with 0 failures, and 15 assets that never reached one platform were re-posted.
- **Do instead:** Use capped filler (M09-R05) and a runway target (M09-R09) so accounts never go silent, and keep the caps and the duplicate check.

### M09-R16 — External content-idea intake: claims versus verified
`[D-IMPLEMENTED]` Treat every outside idea (a reel, a competitor post, a trend, a creator tip) as a claim. File it, classify it (useful, keep, noise), and split what is evidence from what is claimed. Never build from an example unless the founder says "build this". Reject fake testimonials, including AI-generated testimonial videos, as unlawful (M09-R22, [M11](../M11-reviews-reputation/MODULE.md)). Use [templates/idea-intake-note.md](templates/idea-intake-note.md), [prompts/idea-intake-classifier.md](prompts/idea-intake-classifier.md) and [skills/external-idea-intake/SKILL.md](../../skills/external-idea-intake/SKILL.md). Ideas that need business changes go to the idea inbox in [M17](../M17-business-review-competitive-intel/MODULE.md).
- **Why:** The founder sends many examples. Filing prevents loss, and the claim split prevents building on hype.
- **Evidence:** Source business (a local mobile service business, 2026): built and used; no outcome measured.

### M09-R17 — Tiny content health dashboard with a writer that rejects personal data
`[D-IMPLEMENTED]` Keep one small status file ([templates/content-health-dashboard.md](templates/content-health-dashboard.md)) with, per platform: posted today, next post time, days of posts ready, open messages, last pass time and login status. The writer that updates it rejects personal data: currency symbols with amounts, phone numbers, email addresses, handles and links. Counts only.
- **Why:** The founder can see at a glance whether the content work keeps up, and the file cannot leak customer data.
- **Evidence:** Source business (a local mobile service business, 2026): built and used; no outcome measured.

### M09-R18 — Problem-story titles beat jargon titles (observation)
`[D-OBSERVED]` Write titles as the customer's problem or story, not as category jargon. Compare title style locally in the weekly performance table ([templates/weekly-performance-table.md](templates/weekly-performance-table.md)) before making it a rule for the business.
- **Why:** The pattern matches how viewers decide to watch, but it was not tied to sales.
- **Evidence:** Source business (a local mobile service business, 2026): problem-story titles drew far more views than jargon titles across 17 videos; no sales were attributed.

### M09-R19 — Weekly performance table by content type and platform
`[D-IMPLEMENTED]` Each week, fill one table with rows for content type (real, filler, product, offer, education, behind the scenes, user-generated) and columns for each platform: posts, views, link clicks or profile actions, saves and shares, DMs started, sales or leads attributed where an attribution source exists ([M03](../M03-measurement-attribution/MODULE.md), [reference implementation RI07](../../reference-implementations/RI07-attribution-classes/SPEC.md)). Read the numbers from the platform's analytics or an export, and write `not-measured` with a reason where unavailable; never write 0 for an unread value. Add one decision line: what to make more of, less of, and what to test next. Use the prompt [prompts/weekly-content-read.md](prompts/weekly-content-read.md).
- **Why:** Without a table by type and platform, claims such as "real beats filler" stay anecdotes.
- **Evidence:** Source business (a local mobile service business, 2026): a weekly views table was built and read once; its numbers were read by an agent from platform screens, not exports, and no sales were attributed to any content.

### M09-R20 — Music rights for business content
`[EXT]` Use only music licensed for commercial use on business accounts: each platform's commercial music library, music in the editing tool's licensed library, or music licensed directly with a record of the licence. Do not use trending or popular tracks from the consumer music catalogue in business posts, and do not use music in scheduled posts unless the track is in the commercial library at the time of posting. Record the track source in the asset metadata.
- **Why:** Business accounts do not receive the consumer music licences, and unlicensed music brings muted posts, takedowns and account strikes.
- **Source:** Meta Music Guidelines https://www.facebook.com/legal/music_guidelines ; TikTok Commercial Music Library terms (TikTok for Business) · **Verify by:** 2027-05-31

### M09-R21 — Likeness, release and copyright for real and user-generated assets
`[EXT]` Get a written release (a message thread that clearly grants permission is acceptable if saved) before publishing an identifiable person's face, voice, name or home, and before reposting customer-made content. Store the release path in the asset metadata ([templates/ugc-and-likeness-release.md](templates/ugc-and-likeness-release.md)). Copyright stays with the creator of customer content; permission to repost is not implied by a tag or a hashtag. Right-of-publicity law is set by state in the US and differs elsewhere; the founder decides, with a lawyer where uncertain.
- **Why:** Using someone's likeness or work without permission exposes the business to claims and takedowns and breaks customer trust.
- **Source:** U.S. Copyright Office, "Copyright Basics" and FAQ https://www.copyright.gov/help/faq/ ; state right-of-publicity statutes (varies by state; confirm with counsel) · **Verify by:** 2027-05-31

### M09-R22 — Disclose material connections in endorsements and sponsored content
`[EXT]` Disclose clearly and close to the claim any material connection to an endorser (payment, free product, affiliate commission, employment, family). Use the platform's branded-content or paid-partnership tool where it exists, plus a plain-language disclosure in the post. Do not post, commission or amplify fake testimonials (including AI-generated people presented as customers); see [M11](../M11-reviews-reputation/MODULE.md). Add the disclosure wording to `knowledge/content-rules.md`.
- **Why:** The FTC treats undisclosed material connections and fabricated endorsements as deceptive.
- **Source:** FTC Endorsement Guides, 16 CFR Part 255 https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255 ; FTC "Disclosures 101 for Social Media Influencers" https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers · **Verify by:** 2027-05-31

### M09-R23 — Label realistic AI-generated content as the platforms require
`[EXT]` When a post contains realistic AI-generated or materially edited images, audio or video, use the platform's AI-content label or disclosure setting and keep the label on when cross-posting. Do not depict real people saying or doing things they did not do. Record which assets are AI-generated in the asset metadata.
- **Why:** Platform policies require labels for realistic synthetic media, and unlabelled content can be removed or restricted.
- **Source:** Meta, "Our approach to labeling AI-generated content and manipulated media" https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/ ; TikTok Community Guidelines, AI-generated content section https://www.tiktok.com/community-guidelines · **Verify by:** 2027-05-31

## 4. Procedure

**Step 1 — Account hygiene audit (M09-R12).** List every account the business owns or could be confused with. For each: who owns it, whether it is a business account, whether two-factor is on, whether a backup admin exists, whether it is linked to the right sibling account. Decision: any personal profile in use as the brand, or any unlinked account, goes on the founder's cleanup list; the AI does not touch settings until the founder acts. Record accounts in `knowledge/systems-map.md`.

**Step 2 — Profiles (M09-R13).** Fill [templates/profile-basics.md](templates/profile-basics.md) for each platform, check the claims file, check character limits, and get the founder's approval of the exact text. Publish after approval (M05 publish gate); read the live profile back.

**Step 3 — Content rules (M09-R05, R07, R11, R15).** Fill `core/knowledge-templates/content-rules.md` in the instance: slots, mix numbers, category caps, golden reference text per format, never-say pointer to `knowledge/claims.md`, disclosure wording, filler policy. Get the founder's approval and record a decision row.

**Step 4 — Choose the operating mode (M09-R14).** From zero: approval mode. Existing with a stable record of QA passes: real-asset approval plus gate. Decision point: record the mode and the graduation test in the ledger.

**Step 5 — Slots (M09-R02).** Pick the slot times and the platforms per format. Plan a test of slot times through a change brief once volume allows. Fill [templates/content-slot-schedule.md](templates/content-slot-schedule.md).

**Step 6 — Real-asset pipeline (M09-R01, R10, R21).** Founder records using the recording card; uploads to the asset folder; taps to approve; the AI runs the privacy and claims screen ([prompts/real-asset-privacy-screen.md](prompts/real-asset-privacy-screen.md)); checks releases and music; writes metadata; sends text through the QA gate; schedules. Decision: if the screen fails, hold and tell the founder with the reason and the filming rule that would have prevented it.

**Step 7 — Backlog (M09-R08).** Add ideas to the backlog table, apply the duplicate rule, keep at least 3 approved topics.

**Step 8 — QA gate (M09-R06).** Send final text of each item to the reviewer with the prompt. Record verdict in the gate log. On FAIL, apply the rewrite or rewrite, then request a new PASS on the final text. Max 2 fix rounds per item, then drop it or escalate to the founder.

**Step 9 — Daily routine (M09-R09).** (1) Open each platform's own list of posts; verify yesterday's posts are live and match the approved text. (2) QA-gate the next 48 hours. (3) List empty slots for the runway window. (4) Fill them in this order: approved real assets, then capped filler, then new drafts. (5) Schedule using "select time", check destinations, reload and read back. (6) Update the backlog and gate log. (7) Update the health dashboard. (8) Write a counts-only checkpoint. If runway is under 2 days, raise the alert.

**Step 10 — Weekly performance table (M09-R19).** Pull analytics or exports; fill the table; write the decision line; add any test to the change register.

**Step 11 — Idea intake (M09-R16).** On any outside idea: fill the intake note, classify, split claims and evidence, queue under "keep" or drop under "noise". Build only on "build this".

**Step 12 — Failure becomes rule.** Any asset that fails the screen or the gate, any post that was removed or corrected, and any platform error adds one line to the recording card, the content rules or the gate prompt, with a decision row if it changes a standing rule.

## 5. Templates and prompts

Templates (in `templates/`):
- [content-qa-checklist.md](templates/content-qa-checklist.md) — criteria, verdict format and gate log row.
- [real-content-recording-card.md](templates/real-content-recording-card.md) — shot list, keep-out list, phone setup, weekly cadence, 2-week starter plan, failure-to-rule log.
- [topic-backlog.md](templates/topic-backlog.md) — backlog table and duplicate rule.
- [weekly-performance-table.md](templates/weekly-performance-table.md) — table by content type and platform, decision line.
- [content-slot-schedule.md](templates/content-slot-schedule.md) — slot plan, destination check, verify after reload.
- [account-hygiene-checklist.md](templates/account-hygiene-checklist.md) — day-1 clean account checklist.
- [profile-basics.md](templates/profile-basics.md) — profile fields per platform.
- [idea-intake-note.md](templates/idea-intake-note.md) — external idea intake form.
- [content-health-dashboard.md](templates/content-health-dashboard.md) — counts-only health file.
- [ugc-and-likeness-release.md](templates/ugc-and-likeness-release.md) — release wording and metadata fields.

Prompts (in `prompts/`):
- [content-qa-reviewer.md](prompts/content-qa-reviewer.md) — different-model reviewer.
- [real-asset-privacy-screen.md](prompts/real-asset-privacy-screen.md) — keep-out screen after approval.
- [idea-intake-classifier.md](prompts/idea-intake-classifier.md) — claims versus verified.
- [weekly-content-read.md](prompts/weekly-content-read.md) — weekly table read-out.

Skills: [content-qa-gate](../../skills/content-qa-gate/SKILL.md), [content-runway](../../skills/content-runway/SKILL.md), [real-content-recording-card](../../skills/real-content-recording-card/SKILL.md), [external-idea-intake](../../skills/external-idea-intake/SKILL.md), [approval-preview](../../skills/approval-preview/SKILL.md), [claims-check](../../skills/claims-check/SKILL.md).

## 6. Reference implementations

No reference implementation is required to run this module. Related capabilities:
- [RI07 attribution classes](../../reference-implementations/RI07-attribution-classes/SPEC.md) — needed to attribute sales and leads to content types in the weekly table (verified, entered and customer-said sources kept apart; Unknown is never 0).
- [RI04 conversion event layer](../../reference-implementations/RI04-conversion-event-layer/SPEC.md) — needed so link clicks from bios and posts arrive as named events.

## 7. Worked example

See [examples/kestrel-first-month.md](examples/kestrel-first-month.md) (*Synthetic example*: a from-zero online clothing brand sets up accounts, approval mode, slots, the gate and the first weekly table) and [examples/qa-gate-first-run.md](examples/qa-gate-first-run.md) (*Example from the source business (sanitised)*: first gate run over scheduled items).

## 8. Failure modes and anti-patterns

- **Approval treated as safety:** the founder's tap is assumed to mean the asset is safe. Detect: any approved asset that later fails the screen. Fix: the screen always runs after the tap (M09-R01).
- **Rules checked, sense not checked:** captions follow the claims file but make no sense. Detect: QA gate fails on "common sense" or "WHY" criteria. Fix: a different-model reviewer (M09-R06).
- **Filler flood:** the mix drifts to nearly all filler because real content does not arrive. Detect: weekly table real share under half. Fix: M09-R10 and the cap in M09-R05.
- **Silent accounts:** nothing posted for a week. Detect: runway under 2 days alert, health dashboard. Fix: M09-R09, never the "stop" rule (M09-R15).
- **Autopilot before trust:** scheduled items never gated. Detect: items in the scheduler with no PASS in the log. Fix: start in approval mode (M09-R14).
- **Mixed accounts:** personal profile posts as the brand. Detect: account audit, comments or posts the founder did not write. Fix: M09-R12.
- **Unverified "done":** a schedule action is assumed to have worked. Detect: no read-back after reload in the log. Fix: M09-R02, M09-R09.
- **Stale approval:** text edited after PASS. Detect: hash or text of scheduled item differs from the gate log. Fix: new PASS on the exact final text.
- **Unmeasured claims about content:** "real beats filler" repeated without a table. Detect: no weekly table in the last 2 weeks. Fix: M09-R19.

## 9. Metrics

| Metric | How | How often | Counts as a result |
|---|---|---|---|
| Runway (days scheduled) per account | Platform scheduler list | Daily | At or above the target for 4 consecutive weeks |
| QA gate pass rate (first-round) | Gate log | Weekly | Stable across the weeks chosen for graduation |
| Real share of published posts | Weekly table | Weekly | At or above the target in the brief (M09-R10) |
| Posts failed or removed | Platform history | Weekly | 0 unexplained |
| Views, link clicks, saves, DMs started per content type and platform | Analytics export | Weekly | Read-back in the weekly table, with `not-measured` where unavailable |
| Sales or leads attributed to content | Attribution source (M03) | Monthly | Only verified or entered sources counted as proof; customer-said shown separately |
| Approved real assets per week | Asset folder export | Weekly | At or above the target |
| Held assets (privacy or claims) | Screen log | Weekly | Each hold has a filming rule or an explicit "no rule needed" |

## 10. Done criteria

### P1
- [ ] **M09-P1-01** `knowledge/systems-map.md` lists every business social account, and every row of the account hygiene checklist has a date and an evidence reference. *Evidence:* file
- [ ] **M09-P1-02** Every platform profile has all four profile-basics lines filled, the exact text has an approval decision row, and a live read-back of each profile is dated after that approval. *Evidence:* live-check
- [ ] **M09-P1-03** `knowledge/content-rules.md` records the founder-approved operating mode (approval mode or real-asset approval plus gate), the slots, the mix numbers and the golden reference text per format in use. *Evidence:* approval
- [ ] **M09-P1-04** Every item currently in the scheduler has a gate log row with verdict PASS whose text hash equals the hash of the scheduled text. *Evidence:* export
- [ ] **M09-P1-05** In every gate log row the reviewer model differs from the writer model. *Evidence:* file
- [ ] **M09-P1-06** Weekly performance tables exist for each of the last 2 weeks with no empty cell (each cell is a number or `not-measured (reason)`) and a decision line. *Evidence:* file
- [ ] **M09-P1-07** Every posting or scheduling automation is in `knowledge/automation-registry.md` with owner, schedule, scope and off switch, and its last-reconciled date is within 7 days. *Evidence:* file
- [ ] **M09-P1-08** Every approved real asset in the last 4 weeks has a privacy screen result (CLEAR or HOLD) logged, and every HOLD has a reason. *Evidence:* file

### P2
- [ ] **M09-P2-01** Runway was at or above the target on every account on each of the last 28 days. *Evidence:* export
- [ ] **M09-P2-02** The topic backlog has at least 3 approved topics and no two rows with the same hook or customer question unless one is marked duplicate. *Evidence:* file
- [ ] **M09-P2-03** The weekly tables for the last 4 weeks show no more than 1 filler post per day and category shares within the caps in `knowledge/content-rules.md`. *Evidence:* export
- [ ] **M09-P2-04** A recording card exists and the failure-to-rule log has a row for every HOLD from the last 4 weeks. *Evidence:* file
- [ ] **M09-P2-05** A change brief exists for the slot-time test, or a decision row states why it has not started yet. *Evidence:* brief
- [ ] **M09-P2-06** The content health dashboard was updated in the last 7 days and contains no currency amount, phone number, email address, @handle or link. *Evidence:* file
- [ ] **M09-P2-07** Every external idea received in the last 4 weeks has an intake note with a classification and a claims-versus-verified split. *Evidence:* file
- [ ] **M09-P2-08** Every published post that shows an identifiable person or customer content has a release path in its metadata, and every post with music has a licensed music source recorded. *Evidence:* export

### P3
- [ ] **M09-P3-01** Any AI filler beyond capped product slideshows runs only under a change brief that compares it with real content, with a metric, window and pass rule. *Evidence:* brief
- [ ] **M09-P3-02** Each filler experiment past its window has a READBACK.md with a result. *Evidence:* read-back
- [ ] **M09-P3-03** A decision row records the autopilot graduation decision (or "not yet") and cites the weekly first-round QA pass rates it was based on. *Evidence:* approval
- [ ] **M09-P3-04** A dated note records that the sources of M09-R20 to M09-R23 were opened and checked, on or before the review date in section 13. *Evidence:* file

## 11. Dependencies, cost and effort

- **Depends on:** [M01](../M01-operating-record/MODULE.md) (ledger, approvals), [M02](../M02-verification-quality/MODULE.md) (independent review, verification states), [M05](../M05-truth-claims-compliance/MODULE.md) (claims file, never-say list, publish gate).
- **Used by:** [M10](../M10-messaging-customer-response/MODULE.md) (DMs from posts), [M11](../M11-reviews-reputation/MODULE.md) (proof), [M14](../M14-paid-acquisition/MODULE.md) (creative).
- **Cost:** a scheduler (often free tier or low monthly cost), a second model for the QA gate (low per-item cost), phone camera. No paid tool is required.
- **Effort:** P1 setup 1 to 2 working sessions plus about 15 minutes per day for the AI routine; founder time 15 to 30 minutes per week for tapping approvals (batch).

## 12. Adapters

See [adapters/site/README.md](../../adapters/site/README.md) for link pages and shop links, and [adapters/messaging/README.md](../../adapters/messaging/README.md) for platform inboxes. Scheduler choice is a capability (schedule to several accounts, select time, read-back calendar); name the chosen tool in `knowledge/systems-map.md`, not here.

## 13. Review date

Re-verify all `[EXT]` rules (M09-R20 to M09-R23) by **2027-05-31**: platform music, AI-label and branded-content policies change often. Re-check the profile character limits at the same time.
