# M10 — Messaging, DMs and customer response

> **Applies to:** every business that talks to customers or prospects by DM, comment, email, SMS or chat · **Default levels:** P1 on at activation; P2 when volume or lifecycle flows exist; P3 only for routine replies through official channels · **Depends on:** M01, M02, M05 · **Framework version:** 1.0.0

## 1. Purpose

Make sure every customer and prospect gets a fast, accurate, consistent and lawful reply, without the founder answering every message by hand. The module fixes the single human inbox, the approved reply library, what is sent automatically and what needs approval, how often and when a person may be messaged, and how response speed is measured.

## 2. When it applies

Applies to every business. Default level is P1. What is automated by default depends on the business model.

**Default send authority by model (the founder confirms at discovery D6; see the matrix template)**
- **E-commerce and any business that takes orders online: transactional and approved lifecycle messages run automatically.** Order confirmation, shipping, delivery or delay notice, refund processed, abandoned cart, post-purchase, winback and back-in-stock flows send without a human tap, inside frequency caps and quiet hours (M10-R16). A human approves: the wording of each flow once (version-bound), the first send of each broadcast campaign, replies to complaints, discounts and pricing exceptions, wholesale and press messages.
- **Local service, service-area, B2B and professional service (lead-based):** the source business sent nothing to customers automatically except each platform's own first-message auto-reply, and the founder approved every other send. Start the same way. Automate booking and appointment confirmations only after the founder approves the template, then widen authority on low-risk steps first (M10-R13).
- **SaaS/app:** onboarding and billing notices are transactional and automatic; product-marketing email follows the lifecycle rules.
- **Creator:** native auto-replies and a small reply library; brand-deal and press messages stay human.

**Branch on the main constraint**
- **Demand:** lifecycle flows (cart, post-purchase, winback) are a main lever; run them at P2 with caps.
- **Capacity (a booked-out service business):** speed to response means nothing without capacity or an owner action (M10-R12). The first auto-reply and the reply library must state the real response window, the waiting-list or intake path and no promises of dates. Do not build nudge flows that create demand the business cannot serve.
- **Inventory:** back-in-stock and waitlist messages are P1 for an e-commerce brand with sell-outs; never promise a ship date the stock does not support; pre-order messages state the dated ship window.
- **Cash:** prefer email and native platform tools (no per-message cost); use SMS only for transactional messages and a small number of high-value flows, because each message costs money and registration (M10-R20).
- **Founder attention:** use the reply library, the escalation list and one 15-minute daily inbox pass; everything else is automatic or queued.

**Branch on stage**
- **From zero:** no inbox history. Build the library from the 20 questions the founder expects most; add real questions weekly. Enable native platform order emails first.
- **Existing:** export the last 90 days of messages, sort by intent, count, then build the library from real wording. Run the speed-to-response baseline before changing anything (M10-R12).

**When it does not apply:** never fully off. A business with no customer messaging yet still records an authority matrix and keeps the consent rules (M10-R17 to M10-R24) ready.

## 3. Rules

### M10-R01 — One human inbox for DMs
`[D-IMPLEMENTED]` Route every platform's DMs, comments and message requests to one place a human actually reads (a helpdesk inbox, a shared mailbox, or one platform's business inbox), and name its owner in `knowledge/systems-map.md`. Tell people in auto-replies and bios where to continue. Keep replies for each customer in one thread.
- **Why:** The founder did not want to monitor several platform inboxes separately.
- **Evidence:** Source business (a local mobile service business, 2026): built and used with a phone as the single inbox; end to end not tested; one social contact reported calling the number twice after the DM line, which is anecdotal.

### M10-R02 — Approved reply library per intent; complaints escalate to the founder
`[D-IMPLEMENTED]` Keep a library of short approved replies, one set per intent (templates: [reply-library-ecommerce.md](templates/reply-library-ecommerce.md), [reply-library-service.md](templates/reply-library-service.md)). Public comments use warmer variants; DMs use one short line. Reply in the language the customer wrote in, only if the library has an approved version in it. Replies end with one clear next step. Never include prices, advice, promises, appointment times, delivery dates or discounts unless approved in `knowledge/claims.md` or the offer file. Never edit a reply already posted. Complaints, negative, legal, safety and press items are never answered from the library: they go to the founder through the escalation path ([templates/complaint-escalation.md](templates/complaint-escalation.md)). See [skills/reply-library-pass/SKILL.md](../../skills/reply-library-pass/SKILL.md).
- **Why:** Consistent short replies cut time and avoid promises the business cannot keep.
- **Evidence:** Source business (a local mobile service business, 2026): a small fixed library was approved by the founder; a combined multi-language DM approved and sent to 14 people was later disliked, which led to English-first, one short message. On one check a reply existed on 10 of 10 comments in 14 days; conversion was not measured.

### M10-R03 — Browser-bot DM replies: do not reuse the implementation
`[D-IMPLEMENTED]` Do not answer DMs or comments with a bot that drives a signed-in web browser. Use each platform's native inbox, native auto-replies, or an official API or partner integration (M10-R23).
- **Why:** The source business ran such a routine every 2 hours and found it fragile and against platform terms by its own judgment.
- **Evidence:** Source business (a local mobile service business, 2026): the routine ran daily and covered about 50 DM threads and 17 of 18 comments at one check, but whole days of passes were missed (laptop battery, pause, no logs), and one possible lead aged out of the 14-day window unanswered. Platform terms were judged to conflict.

### M10-R04 — Native platform auto-replies first
`[D-IMPLEMENTED]` On every platform that has an inbox, switch on the native instant reply and FAQ or quick-reply features before building anything else. Write one owner-approved universal reply ([templates/native-auto-replies.md](templates/native-auto-replies.md)). It states what the business is, the real response window and one clear next step, with no prices or promises. Check each platform's setting after switching it on.
- **Why:** It is the cheapest compliant automation and the platforms support it officially.
- **Evidence:** Source business (a local mobile service business, 2026): one approved universal reply was used as the native first-message auto-reply; no outcome was measured. A mixed account structure made it impossible on one platform (see M09-R12).

### M10-R05 — Marketplace listings where policy forbids the category
`[D-REJECTED]` Do not list services or products on a marketplace or classifieds channel before reading that channel's policy for the category and recording the answer. Research policy first and record it in `knowledge/systems-map.md`.
- **Why:** A marketplace listing for services was researched and then dropped because the policy did not allow the category.
- **Evidence:** Source business (a local mobile service business, 2026): the platform's marketplace policy was researched for a service category and the listing was not pursued.
- **Do instead:** Check the policy page for the exact category, record the URL and the finding in a decision row, then choose a permitted channel ([M13](../M13-outreach-partnerships-marketplaces/MODULE.md)).

### M10-R06 — Public reply, then private message; never claim a message you did not send
`[D-IMPLEMENTED]` Answer a public comment with one short public reply that moves the person to the private channel, then send a separate private message. Never write "we sent you a DM" unless the private message was delivered. Praise gets a public thank-you and no DM. Do not discuss prices or personal details in public comments. Move to private only with consent where the platform requires it (a reply to a customer who messaged first).
- **Why:** Sales conversations do not belong in public comments, and a false "sent" claim erodes trust.
- **Evidence:** Source business (a local mobile service business, 2026): used with manual follow-up DMs; the comment-to-message API was researched and was not available to the account.

### M10-R07 — Bulk-message hygiene
`[D-IMPLEMENTED]` For any one-time batch send to waiting contacts follow [templates/bulk-send-checklist.md](templates/bulk-send-checklist.md): show the founder a real example before the batch; check each thread first; type the whole message; read it back; press send once; verify one message appears; log counts. A one-off approval covers only the exact approved text; any changed wording needs a new approval.
- **Why:** Typing shortcuts can split a message into several sends, and approval of one text is not approval of its edits.
- **Evidence:** Source business (a local mobile service business, 2026): 14 of 14 waiting requests were answered with the approved text; 13 were clean and 1 was split into 4 messages because the line-break key sends on that platform.

### M10-R08 — Short, link-first messages
`[HYP]` Write texts and emails as one short phrase followed by the link on its own line, so the preview card does the work. Use for intake links, back-in-stock, abandoned cart and booking links ([templates/lifecycle-messages.md](templates/lifecycle-messages.md); [skills/link-first-messages/SKILL.md](../../skills/link-first-messages/SKILL.md)).
- **Why:** Most people click the link rather than read instructions.
- **Test it:** Metric: click-through rate of the link per send for the new short wording versus the current wording. Window: at least 14 days or 200 sends per variant, whichever is later. Pass: new wording click-through at least equal to the control and opt-outs not higher. Run through a change brief ([M04](../M04-change-management-experiments/MODULE.md)). The source business decided this wording and built it on a branch but never shipped it.

### M10-R09 — Honest hand-off: prefilled links, no fake "sent" state, consent, quiet hours, quiet periods
`[D-IMPLEMENTED]` When a person sends the message (the founder taps send in their own messages app), the system opens a prefilled composer and records only "composer opened" and the person's own "I sent it". Never record "sent", "delivered" or "read" unless the provider reports it. Refuse to message contacts marked "no texts". Apply a quiet period of 3 days to repeat messages of the same kind (time-critical messages excepted). Marketing-type messages need recorded consent and the recipient's local 8 AM to 9 PM. Check the prefill separator on the real phone model before relying on it. Reference implementation: [RI08](../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md).
- **Why:** Fake "sent" states inflate numbers and hide failures, and consent and hours protect both customers and the business.
- **Evidence:** Source business (a local mobile service business, 2026): nine message templates opened the phone's composer with the text filled and the founder tapped send; no outcome measured; real-device confirmation of the separator was still open.

### M10-R10 — At most 2 unanswered nudges per contact per sequence
`[D-IMPLEMENTED]` Count messages sent to a contact since they last replied. At 2 unanswered, stop the sequence and offer a different action (a call, a human reply, or silence). Opening the same message again within 15 minutes counts as a retry, not a new message. Apply the cap to every sender, human or automated. Reference implementation: [RI08](../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md).
- **Why:** More than two nudges become pressure and raise opt-outs and complaints.
- **Evidence:** Source business (a local mobile service business, 2026): built and used in the CRM and the phone shortcut tools; no outcome measured.

### M10-R11 — One-tap personalised follow-up; auto-archive after 30 days of no signal
`[D-IMPLEMENTED]` Put one follow-up button on each lead or contact card that prefills an approved follow-up with the known details (and a clean fallback when details are missing). Count each tap toward the cap in M10-R10. After 30 days with no customer signal, move the contact to an "Older" list; never delete it. In e-commerce, run the same pattern as automated flows (browse and cart abandonment, DM lead nurture) with the same cap and the same sunset.
- **Why:** A one-tap follow-up removes friction, and the sunset keeps lists clean.
- **Evidence:** Source business (a local mobile service business, 2026): built and used; no reply-rate or recovered-lead measure was recorded.

### M10-R12 — Speed to response needs capacity and an owner action
`[D-OBSERVED]` Set a response-time target per channel ([templates/response-time-target.md](templates/response-time-target.md)) and measure it weekly: median time to first reply and share replied within target. A priority list without capacity or a named owner action converts nothing. If the backlog grows for two weeks, raise it as a capacity decision, not as another report. High-intent contacts (filled a form, started checkout, asked a buying question) are answered first.
- **Why:** The business measured waiting times in weeks for its best prospects, so a ranked list alone did not help.
- **Evidence:** Source business (a local mobile service business, 2026): 32 customers who had filled the intake form were waiting, 20 of them for 15 days or more, with the longest at 31 days; between two nightly sweeps 0 were scheduled.

### M10-R13 — Earn trust in automation on low-risk steps; write the send-authority matrix early
`[D-OBSERVED]` At D6 write the send-authority matrix ([templates/send-authority-matrix.md](templates/send-authority-matrix.md)) into `memory/DECISIONS.md` under `## Authority matrix`: for each message type, whether the AI may send alone, needs approval, or is never allowed. Start narrow where the model is lead-based and widen on low-risk steps once their error rate is known. For e-commerce, apply the inverted default in M10-R16. Agents stay silent on topics the founder reserved (for example customer texting) and do not send reminders about them.
- **Why:** Automation that the founder does not trust is switched off; automation outside the matrix creates customer-facing errors.
- **Evidence:** Source business (a local mobile service business, 2026): nothing customer-facing was sent automatically except the platform-native auto-reply; the founder initiated every other message, and agents drafted. No outcome is attributable.

### M10-R14 — Social DM to checkout or booking link in the same channel
`[D-OBSERVED]` Move a DM conversation to a purchase or booking link inside the same platform (product link, shop tag, booking link) instead of switching to another channel. Switch channels only when the customer asks or the task needs it (a phone call, a file).
- **Why:** Each channel switch loses people.
- **Evidence:** Source business (a local mobile service business, 2026): the DM-to-text hand-off sent people to a phone number; two chats had already moved to another app on their own and one asked to be texted at their own number; conversion was not measured.

### M10-R15 — Proactive status updates
`[HYP]` Send a status message before the customer has to ask: on the way, running late, shipped, delayed. For e-commerce these are automatic transactional messages ([templates/transactional-messages.md](templates/transactional-messages.md)); for service businesses they are drafted one-tap messages ([templates/service-status-messages.md](templates/service-status-messages.md)).
- **Why:** Fewer status questions and fewer complaints are expected.
- **Test it:** Metric: "where is my order/job" contacts per 100 orders or jobs. Window: 4 weeks before versus 4 weeks after. Pass: at least 20% fewer such contacts with no rise in opt-outs or complaints (threshold is a starting value, set in the brief). Run through a change brief (M04). The source business drafted these but never used them.

### M10-R16 — E-commerce default: transactional and approved lifecycle messages run automatically
`[HYP]` For an e-commerce business, run these automatically: order confirmation, shipping confirmation with tracking, delivery or delay notice, refund processed, abandoned cart (at most 2 messages), post-purchase (care or fit tips, then a review ask per M11), back-in-stock for people who asked, and winback. Each flow uses wording approved once and tied to an exact version, each is in the automation registry, each obeys the caps and quiet hours in [templates/message-flow-spec.md](templates/message-flow-spec.md), and each respects consent (M10-R17 to M10-R24). The founder approves the first send of each broadcast campaign, wholesale and press messages, complaint replies, and any discount.
- **Why:** An online store cannot work if order and cart messages are sent by hand; the source business was capacity-limited, sold services and sent nothing automatically, so this default is inverted for stores.
- **Test it:** Metric per flow: revenue or recovered orders attributed (M03 source classes), opt-out rate per send, and spam complaint rate. Window: 28 days after launch of each flow. Pass: attributed result recorded, opt-outs under 0.5% per send and complaints under 0.1% (starting thresholds; the founder may change them in the brief). Stop the flow if complaint rate reaches 0.3%. Run each flow launch through a change brief (M04).

### M10-R17 — CAN-SPAM for commercial email
`[EXT]` For every commercial email: use accurate "From", "To" and routing information; a subject line that does not mislead; identify it as an advertisement where it is one; include the business's valid physical postal address; include a clear way to opt out and honour the opt-out within 10 business days (target: immediately), never charging a fee or requiring more than an email reply or one web page. Transactional or relationship messages (order confirmation, shipping, account notices) are exempt from the opt-out and advertisement rules only when their primary purpose is transactional; they must still not carry false headers. Do not sell or transfer addresses of people who opted out. The business remains responsible for emails sent on its behalf by any tool.
- **Why:** The rule has civil penalties per email and applies to B2B email as well.
- **Source:** FTC, CAN-SPAM Act: A Compliance Guide for Business https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business · **Verify by:** 2027-05-31

### M10-R18 — Email authentication and bulk-sender requirements
`[EXT]` Authenticate the sending domain with SPF and DKIM and publish a DMARC policy. For marketing email, include one-click unsubscribe (List-Unsubscribe headers) and keep the spam complaint rate low (the mailbox providers' guidance is below 0.1% and never at or above 0.3%). Send from a domain the business owns, not a shared free-mail address. Check the setup with a test message and the provider's postmaster tools.
- **Why:** Large mailbox providers reject or filter unauthenticated bulk email and email with high complaint rates, which silently ends lifecycle revenue.
- **Source:** Google, Email sender guidelines https://support.google.com/a/answer/81126 ; Yahoo Sender Hub best practices https://senders.yahooinc.com/best-practices/ · **Verify by:** 2027-05-31

### M10-R19 — SMS consent, content and quiet hours (US: TCPA)
`[EXT]` Send marketing text messages only with prior express written consent: a clear opt-in at the point of collection that names the business, says the messages are marketing, gives frequency and "message and data rates may apply", points to STOP and HELP, and is not pre-ticked and not a condition of purchase. Keep consent as a dated record (text of the opt-in, source, timestamp, number). Transactional texts (order, shipping, delivery) need prior express consent, which may be given by supplying the number for that purpose at checkout; keep marketing consent separate from it. Honour STOP and any clear opt-out wording at once, across every flow. Do not text between 9 PM and 8 AM in the recipient's local time. Do not buy lists. Consult counsel for state "mini-TCPA" laws and the current FCC rules on revocation of consent.
- **Why:** The statute allows private lawsuits with statutory damages per message, so consent records are the only defence.
- **Source:** FCC, 47 CFR 64.1200 https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200 ; 47 U.S.C. 227 (Telephone Consumer Protection Act) https://www.law.cornell.edu/uscode/text/47/227 · **Verify by:** 2027-05-31

### M10-R20 — A2P 10DLC and toll-free registration before business SMS
`[EXT]` Before sending business texts to US numbers from 10-digit local numbers, register the brand and the messaging campaign (use case, sample messages, opt-in method, opt-out language) through the messaging provider's registration process; for toll-free numbers, complete toll-free verification. Match the registration to what is actually sent: the same use case, the same opt-in wording and the same sender name. Do not use a personal phone number for automated business texts. Record the registration status in `knowledge/systems-map.md` (reference only, no credentials).
- **Why:** Unregistered application-to-person traffic is filtered or blocked by carriers, and mismatches are the main cause of rejection.
- **Source:** CTIA Messaging Principles and Best Practices https://www.ctia.org/the-wireless-industry/industry-commitments/messaging-interoperability-sms-mms ; The Campaign Registry and the chosen messaging provider's registration documentation · **Verify by:** 2027-05-31

### M10-R21 — Meta 24-hour messaging window (Messenger and Instagram)
`[EXT]` Reply to a person on Messenger or Instagram inside the standard 24-hour window that starts at their last message. Outside the window, send only what the platform's current policy permits (for example human-agent follow-up within its extended window, or a recurring-notification opt-in the person gave). Never send promotional content outside the window. Do not use paid-only tools to get around the window. When a thread passes the window, move it to email or another channel the person consented to.
- **Why:** Sending outside the window breaches the platform's messaging policy and can restrict the Page or account.
- **Source:** Meta for Developers, Messenger Platform policy overview https://developers.facebook.com/docs/messenger-platform/policy/policy-overview ; Instagram Platform messaging documentation (Meta for Developers) · **Verify by:** 2027-05-31

### M10-R22 — WhatsApp Business messaging policy
`[EXT]` Use WhatsApp for business messaging only with the person's opt-in, through the WhatsApp Business app or the official Business Platform. Reply freely inside the 24-hour customer-service window that opens when the person messages; outside it, send only pre-approved template messages. Do not send unsolicited messages, do not use the consumer app for bulk sends, and honour block and stop requests. Do not sell regulated or prohibited categories listed in the Commerce Policy.
- **Why:** Breaches lead to number bans, which cannot be easily reversed.
- **Source:** WhatsApp Business Messaging Policy and WhatsApp Commerce Policy https://business.whatsapp.com/policy · **Verify by:** 2027-05-31

### M10-R23 — Automate messaging only through official channels
`[EXT]` Automate DMs, comments and replies only through the platform's own tools, its official API, or an approved partner integration. Do not drive a signed-in browser, use scraping, share logins with bots or use unofficial clients. Register every automation with a send scope in `knowledge/automation-registry.md` (M18). Review the platform's automation rules before each new automation.
- **Why:** Platform terms prohibit unauthorised automation and the account can be restricted or removed.
- **Source:** Meta Platform Terms https://developers.facebook.com/terms/ ; TikTok Developer Terms of Service and Business Messaging documentation (TikTok for Developers) · **Verify by:** 2027-05-31

### M10-R24 — Consent and marketing rules outside the US
`[EXT]` Before messaging people in another market, check its rules and record the answer in `knowledge/customer-messaging.md`. European Union and UK: marketing email and SMS need prior opt-in consent (with a narrow soft opt-in for existing customers on similar products) and GDPR rules on lawful basis, access and erasure apply. Canada: CASL requires express or implied consent, sender identification and a working unsubscribe. Use the consent-by-region capability in [RI05](../../reference-implementations/RI05-consent-by-region/SPEC.md) and the checklist in [templates/consent-and-registration-checklist.md](templates/consent-and-registration-checklist.md).
- **Why:** Penalties are set per market and apply to the sender regardless of where the business is based.
- **Source:** Regulation (EU) 2016/679 (GDPR) https://eur-lex.europa.eu/eli/reg/2016/679/oj ; Directive 2002/58/EC (ePrivacy) Article 13 https://eur-lex.europa.eu/eli/dir/2002/58/oj ; UK ICO, direct marketing and PECR guidance https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/ ; Canada, CASL guidance https://fightspam.gc.ca/ · **Verify by:** 2027-05-31

## 4. Procedure

**Step 1 — Channels and the one inbox (M10-R01).** List every channel customers can reach the business on: platform DMs and comments, email, SMS, chat, phone, marketplace messages. Pick the one human inbox and its owner; record both. Decision: if two channels cannot be merged, name a second owner and a reply-time target for each.

**Step 2 — Native auto-replies (M10-R04).** On each platform with an inbox switch on the native instant reply and FAQ. Use the approved text from [templates/native-auto-replies.md](templates/native-auto-replies.md) after the founder approves it. Test with a message from a test account and read the reply back.

**Step 3 — Reply library (M10-R02).** From the last 90 days of real messages (or the 20 expected questions when there is no history), list intents. Use the intent lists in the two library templates. For each intent write one DM line and one public-comment line. Check each against claims. The founder approves the library by exact version; record the DEC row.

**Step 4 — Authority matrix (M10-R13, M10-R16).** Fill [templates/send-authority-matrix.md](templates/send-authority-matrix.md) with the founder. Use the inverted default for e-commerce. Record it under `## Authority matrix` in the ledger. Record each automatic flow in the automation registry.

**Step 5 — Response-time target and measurement (M10-R12).** Fill [templates/response-time-target.md](templates/response-time-target.md). Measure the baseline for 2 weeks before changing anything, from the inbox export. Write readings to `metrics/readings.csv`. Decision: if the backlog grows, bring a capacity decision to the founder.

**Step 6 — Transactional messages (M10-R15, M10-R16).** For a business taking orders: enable order confirmation, shipping, delivery or delay, refund messages in the store platform; copy from [templates/transactional-messages.md](templates/transactional-messages.md); test with a real test order and record the result. Email first; add SMS only with consent (M10-R19).

**Step 7 — Consent, registration, authentication (M10-R17 to R24).** Run the [consent and registration checklist](templates/consent-and-registration-checklist.md): marketing consent boxes unticked by default and stored; unsubscribe works; sender domain authenticated; SMS registered; platform windows understood. Do not start Step 8 until every applicable row is done.

**Step 8 — Lifecycle flows (M10-R10, R11, R16).** For each flow (abandoned cart, post-purchase, winback, back-in-stock, lead nurture) fill [templates/message-flow-spec.md](templates/message-flow-spec.md): trigger, delay, message count (cap), quiet hours, suppression rules, sunset, consent required, stop conditions. Use the copy in [templates/lifecycle-messages.md](templates/lifecycle-messages.md). Approve wording once by exact version. Launch one flow at a time with a change brief and read it back after 28 days. Reference implementation: [RI08](../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md).

**Step 9 — Daily inbox pass (about 15 minutes).** Use [prompts/inbox-pass.md](prompts/inbox-pass.md): read every new item, classify intent, answer from the library, queue complaints and unknowns for the founder, log counts only, verify each reply is visible, and note any message past its response-time target.

**Step 10 — Public reply then private message (M10-R06).** Public line first, private message second; only claim a DM that was delivered; praise gets no DM.

**Step 11 — Bulk sends (M10-R07).** Follow [templates/bulk-send-checklist.md](templates/bulk-send-checklist.md).

**Step 12 — Complaints (M10-R02).** On a complaint, negative message, legal threat, safety issue or press request: do not reply from the library; apply the template, summarise facts from the record, give the founder a recommended reply and a yes/no card.

**Step 13 — DM-to-sale measurement (P2).** Each week count conversations started, conversations that received a checkout or booking link, and orders or bookings attributed to those (customer-said source and verified link source kept apart; M03 and [RI07](../../reference-implementations/RI07-attribution-classes/SPEC.md)). Write `not-measured` with the reason when links are not tracked.

**Step 14 — Official-API automation for routine replies (P3, M10-R23).** Only for intents already stable in the library: build through the platform's official API or partner tool, restrict it to the approved library, QA-sample 10% of automatic replies weekly with [prompts/message-qa-reviewer.md](prompts/message-qa-reviewer.md), add an off switch, register it.

**Step 15 — Failure becomes rule.** Any misdirected, split, late, complained-about or unconsented message adds a line to the library, the matrix or the flow spec and, if standing, a decision row.

## 5. Templates and prompts

Templates (`templates/`):
- [reply-library-ecommerce.md](templates/reply-library-ecommerce.md) — reply per intent for a store.
- [reply-library-service.md](templates/reply-library-service.md) — reply per intent for a service business.
- [transactional-messages.md](templates/transactional-messages.md) — order confirmation, shipping, delivery, delay, refund.
- [lifecycle-messages.md](templates/lifecycle-messages.md) — abandoned cart, post-purchase, winback, back-in-stock, lead follow-up (link-first).
- [service-status-messages.md](templates/service-status-messages.md) — on the way, running late, quote reminder, appointment confirm, payment reminder.
- [send-authority-matrix.md](templates/send-authority-matrix.md) — message types by who may send.
- [native-auto-replies.md](templates/native-auto-replies.md) — first-message auto-reply text.
- [response-time-target.md](templates/response-time-target.md) — target, measurement and weekly reading.
- [message-flow-spec.md](templates/message-flow-spec.md) — caps, quiet hours, sunset per flow.
- [bulk-send-checklist.md](templates/bulk-send-checklist.md) — one-off batch send.
- [consent-and-registration-checklist.md](templates/consent-and-registration-checklist.md) — consent, registration, authentication.
- [complaint-escalation.md](templates/complaint-escalation.md) — escalation list and founder card.

Prompts (`prompts/`): [reply-drafter.md](prompts/reply-drafter.md), [message-qa-reviewer.md](prompts/message-qa-reviewer.md), [inbox-pass.md](prompts/inbox-pass.md), [speed-to-response-report.md](prompts/speed-to-response-report.md).

Skills: [link-first-messages](../../skills/link-first-messages/SKILL.md), [reply-library-pass](../../skills/reply-library-pass/SKILL.md), [authorization-records](../../skills/authorization-records/SKILL.md), [freeze-switch](../../skills/freeze-switch/SKILL.md).

## 6. Reference implementations

- [RI08 message caps, quiet hours, honest hand-off](../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md) — capability needed: per-contact caps, quiet periods, recipient-local quiet hours, no fake "sent" state, refusal for contacts marked no-texts.
- [RI05 consent defaults by region](../../reference-implementations/RI05-consent-by-region/SPEC.md) — consent rules by market.
- [RI07 attribution classes](../../reference-implementations/RI07-attribution-classes/SPEC.md) — attribute DM-to-sale and flow revenue without mixing verified and customer-said sources.

## 7. Worked example

- [examples/kestrel-messaging-setup.md](examples/kestrel-messaging-setup.md) — *Synthetic example*: a from-zero clothing store sets up library, native replies, transactional and cart flows with caps.
- [examples/harbor-lane-dm-and-status.md](examples/harbor-lane-dm-and-status.md) — *Synthetic example*: a capacity-limited service business with a reply library and approved status messages.
- [examples/speed-to-response-backlog.md](examples/speed-to-response-backlog.md) — *Example from the source business (sanitised)*: the priority list with no capacity behind it.

## 8. Failure modes and anti-patterns

- **Priority list with no action:** the list grows and nothing converts. Detect: waiting count up two weeks running. Fix: capacity decision (M10-R12).
- **Browser-bot dependence:** replies stop when a laptop sleeps. Detect: gaps in pass logs. Fix: native or official channels (M10-R03, R23).
- **Fake "sent" counts:** "sent" recorded when only a composer opened. Detect: sent count exceeds provider reports. Fix: M10-R09.
- **Split or edited bulk sends:** line-break key sends. Detect: more than one bubble per thread. Fix: M10-R07.
- **Stale approval:** copy edited after approval. Detect: flow text hash differs from the approved version. Fix: new approval.
- **Cap blindness:** multiple flows hit the same person in one day. Detect: contact-level send log. Fix: global per-contact cap in the flow spec.
- **Marketing under a transactional consent:** promos sent to people who gave their number for order updates. Detect: consent record source. Fix: M10-R19.
- **Silent channel:** one platform inbox not read for days. Detect: oldest unanswered age per channel. Fix: M10-R01.
- **Trust before evidence:** automation widened without a record of low-risk success. Fix: M10-R13.
- **Public DM claims:** "we DM'd you" with no DM. Fix: M10-R06.

## 9. Metrics

| Metric | How | How often | Counts as a result |
|---|---|---|---|
| Median time to first reply, per channel | Inbox export | Weekly | At or under the target in the response-time file |
| Share replied within target | Inbox export | Weekly | Reported with the count of items |
| Oldest unanswered item age | Inbox | Daily | Under the target on every day |
| Transactional delivery success | Store or provider logs | Weekly | Failures investigated, 0 unexplained |
| Opt-out rate per send, per flow | Flow tool export | Per flow, 28-day read-back | Under the threshold in the brief |
| Spam complaint rate | Mailbox provider postmaster tools or provider report | Weekly | Under 0.1%; never 0.3% or more |
| Messages outside quiet hours or over cap | Send log | Weekly | 0 |
| DM-to-sale | Weekly table (M09) and attribution (M03) | Weekly | Orders or bookings with verified or entered source; customer-said shown apart |
| Flow revenue per flow | Attributed orders | 28-day read-back | Pass or fail against the brief |

## 10. Done criteria

### P1
- [ ] **M10-P1-01** An approved reply library exists with at least one approved DM reply and one public reply for every intent in the template intent list that applies to the business, and a decision row names the exact version approved. *Evidence:* approval
- [ ] **M10-P1-02** The library marks complaint, negative, legal, safety and press items as "escalate", and the escalation path names an owner and a response window. *Evidence:* file
- [ ] **M10-P1-03** A native auto-reply is switched on for every platform that has an inbox, with the approved text, and a test message from a test account received the reply on each platform. *Evidence:* live-check
- [ ] **M10-P1-04** The send-authority matrix is recorded under `## Authority matrix` in `memory/DECISIONS.md` with a row for every message type the business sends (auto / approval / never), quoting the founder. *Evidence:* approval
- [ ] **M10-P1-05** A response-time target per channel is recorded and `metrics/readings.csv` has a reading (a value or `not-measured` with a reason and fix date) for each of the last 2 weeks. *Evidence:* file
- [ ] **M10-P1-06** For a business that takes orders or bookings online, order or booking confirmation, shipping or status, delay and refund messages are enabled and each was tested with a real test order or booking; the test report shows what each message said and when it arrived. *Evidence:* test-report
- [ ] **M10-P1-07** Marketing consent is collected separately from order or booking consent, is not pre-ticked, and each consent is stored with text, source, timestamp and contact; an unsubscribe or STOP test removed a test contact from all flows. *Evidence:* test-report
- [ ] **M10-P1-08** Every automatic message flow is a row in `knowledge/automation-registry.md` with owner, schedule, scope, off switch and a reconcile date within 7 days. *Evidence:* file

### P2
- [ ] **M10-P2-01** Caps and quiet hours are configured in every flow as specified in the flow spec, and the last 7 days of send logs show 0 messages outside recipient-local quiet hours and 0 contacts over the cap. *Evidence:* export
- [ ] **M10-P2-02** DM-to-sale is recorded weekly for the last 4 weeks (conversations started, links sent, orders or bookings attributed, with source class), or `not-measured` with a reason and a fix date. *Evidence:* file
- [ ] **M10-P2-03** If SMS marketing is used, brand and campaign registration (or toll-free verification) is approved and the reference is recorded; if not used, a decision row states SMS marketing is off. *Evidence:* file
- [ ] **M10-P2-04** The sending domain passes SPF, DKIM and DMARC and marketing email carries one-click unsubscribe, shown by a test message header export. *Evidence:* export
- [ ] **M10-P2-05** A sample of up to 10 recent opt-outs shows each was applied before the next scheduled send and no opted-out contact was messaged afterwards. *Evidence:* export
- [ ] **M10-P2-06** The share of items replied within target is reported for the last 4 weeks, and any week under target has a recorded action. *Evidence:* file
- [ ] **M10-P2-07** Each live flow launched in the last 90 days has a change brief and, if past its window, a read-back with a result. *Evidence:* read-back
- [ ] **M10-P2-08** The weekly review reconciled the automation registry against each platform's own list in each of the last 4 weeks. *Evidence:* file

### P3
- [ ] **M10-P3-01** Every automated reply through an official API or partner tool is in the registry, restricted to approved library replies, and has a weekly QA sample log of 10% of its replies reviewed by a different model. *Evidence:* export
- [ ] **M10-P3-02** The registry and the platforms' connected-apps lists show no automation that drives a signed-in browser to send DMs or comments. *Evidence:* file
- [ ] **M10-P3-03** Every change to a lifecycle flow in the last 90 days is covered by a change brief with a read-back or is listed in `changes/UNMEASURED.md`. *Evidence:* file
- [ ] **M10-P3-04** A dated note records that the sources for M10-R17 to M10-R24 were opened and checked on or before the section 13 review date. *Evidence:* file

## 11. Dependencies, cost and effort

- **Depends on:** [M01](../M01-operating-record/MODULE.md) (ledger, authority matrix), [M02](../M02-verification-quality/MODULE.md) (tests, review), [M05](../M05-truth-claims-compliance/MODULE.md) (claims, consent, never-say).
- **Used by:** [M09](../M09-content-social/MODULE.md), [M11](../M11-reviews-reputation/MODULE.md) (review ask is a message), [M12](../M12-leads-customers/MODULE.md) (contacts and consent), [M18](../M18-automation-ai-workforce-safety/MODULE.md) (registry, freeze).
- **Cost:** native inboxes are free; a helpdesk or flow tool is usually a monthly fee scaled by contacts; SMS costs per message plus registration fees; this is a decision for [M16](../M16-pricing-economics-tools-cost/MODULE.md) tool value tests.
- **Effort:** P1 about 2 working sessions plus 15 minutes per day; each lifecycle flow about half a day to write, test and approve.

## 12. Adapters

See [adapters/messaging/README.md](../../adapters/messaging/README.md) for inbox, email and SMS tools and [adapters/crm/README.md](../../adapters/crm/README.md) for contact records. Name the chosen tools in `knowledge/systems-map.md`.

## 13. Review date

Re-verify all `[EXT]` rules (M10-R17 to M10-R24) by **2027-05-31**. Messaging windows, bulk-sender thresholds and SMS registration rules change often; check the TCPA revocation rules and the Meta message-tag list first.
