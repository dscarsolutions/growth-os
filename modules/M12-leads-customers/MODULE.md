# M12 — Lead and customer management

> **Applies to:** lead-based models (local service, service-area, B2B, professional service, SaaS sales) for the full module; customer records, orders, segments and repeat purchase for every business, including e-commerce · **Default levels:** P1 on at activation; P2 when lifecycle data exists; P3 only if native tools fail a value test · **Depends on:** M01, M02, M05, M10 · **Framework version:** 1.0.0

## 1. Purpose

Know who has asked, who has bought and what the business owes them, in one system, with honest counts. The module separates a lead from a customer, makes every form and order land where the work is done, puts paid-but-unfulfilled obligations at the top of the daily queue, and gives agents scoped access to the records.

## 2. When it applies

**Lead-based models** (local service, service-area, B2B, professional service, SaaS sales): the whole module. A lead is a person or company that asked or was found; a customer exists only once there is a booking, order or signed deal.

**E-commerce and any business taking orders online:** the customer-record, order, segment, repeat-purchase and obligations parts (M12-R06, R15, R16, R17 to R19) apply fully. "Lead" means a pre-customer contact: an abandoned checkout, a DM asking a question, a wholesale or creator inquiry, a custom-order request. A contact is not a customer until an order exists.

**Branch on the main constraint**
- **Demand:** the funnel is the work: capture every entry point (R07), fast first response ([M10-R12](../M10-messaging-customer-response/MODULE.md)), repeat purchase (R16).
- **Capacity:** the obligations queue and waiting honesty matter most. Do not accept leads you cannot serve; set a waiting-list status and message. Triage by readiness (R05) with a daily owner action, or the queue only grows.
- **Inventory:** the order states include back-order and pre-order; every back-ordered or pre-ordered paid order has a dated update promise (R06, R19).
- **Cash:** use the store or booking platform's native customer records and one spreadsheet export; no custom tools (R14).
- **Founder attention:** the work inbox shows only what needs the founder now (R04); everything else is rule-based.

**Branch on stage**
- **From zero:** pick the native system first (store platform customer list, a free CRM, or a spreadsheet with a strict header row), define states, test each form with a synthetic submission, then collect.
- **Existing:** inventory every place contact data lives (store, inbox, spreadsheets, phone, marketplaces), choose the one system of record, import with R15, and run the first obligations sweep (R06) before anything else.

**When it does not apply:** a business that only sells through a marketplace that owns the customer record still keeps its own order log and obligations queue (R06); set the rest to Off with the reason.

## 3. Rules

### M12-R01 — A lead is not a customer; explicit lifecycle and close reasons
`[D-IMPLEMENTED]` Keep leads and customers as separate records. A lead has states open, converted and closed. An unconfirmed caller, a DM, an abandoned checkout or a form submission never creates a customer; only a booking, a paid order or a signed deal does. Closing a lead takes one reason from a fixed list, mapped to coarse reasons for reports ([templates/lead-lifecycle.md](templates/lead-lifecycle.md)). Closing removes the lead from every count and queue and ends its reminders; reopening restores it with its forms. Audit both. Reference implementation: [RI10](../../reference-implementations/RI10-lead-customer-lifecycle/SPEC.md).
- **Why:** Mixing leads into the customer list inflates counts, sends the wrong messages and hides real work.
- **Evidence:** Source business (a local mobile service business, 2026): the tap count to close a declined lead that had sent a form fell from 6 taps plus 2 stale items to fewer taps with no leftovers (derived from code, not timed). Over the following weeks 7 leads were closed, all under the coarse reason "other", which suggests the detailed reasons were barely used.

### M12-R02 — Quick capture with dedupe and "quoted, never invented" suggestions
`[D-IMPLEMENTED]` Make "new lead" the primary action: autosave; refuse to create a second open lead for a phone number or email that already has one (show the existing lead); require an idempotency key on save so a double tap does not create two; never put phone numbers or emails in URLs. When suggestions are made from pasted notes (item, size, product, date), each suggestion quotes the exact words it came from and nothing is pre-selected; never parse prices, dates, names or diagnoses automatically. A missed suggestion costs one tap; a wrong one costs trust.
- **Why:** Duplicates and invented fields spread through every later step.
- **Evidence:** Source business (a local mobile service business, 2026): built and used; no capture-time measurement was recorded.

### M12-R03 — Self-qualifying intake form; completion is intent
`[D-OBSERVED]` Give each prospect a short form to fill in ([templates/intake-form-spec.md](templates/intake-form-spec.md)): contact, what they need, a required "How did you hear about us?", optional photos or files, a per-lead link that expires, and a limit on submissions. Treat a completed form as the strongest intent signal; a lead with a completed form is triaged first (M12-R05). For e-commerce use the same pattern for custom orders, wholesale and creator applications, and returns (photo upload). Write only the fields the owner ticks into the record and never overwrite existing values. Strip photo metadata on the server.
- **Why:** The form filters out low intent and delivers the facts needed to quote or ship, without a back-and-forth.
- **Evidence:** Source business (a local mobile service business, 2026): of 183 leads, 39 carried a form source answer, 29 were open with a form in and 86 were open with no form; the owner judged form completion the best intent signal, but no controlled comparison of form versus no-form conversion exists.

### M12-R04 — One "what needs me now" inbox, ordered by readiness, one action per item, honest counts
`[D-IMPLEMENTED]` Provide one work inbox ([templates/work-inbox-spec.md](templates/work-inbox-spec.md)) ordered by readiness. Each item has one action button (follow up, call, schedule, ship, refund, reply). Counts shown are the counts of the underlying query, no more and no less. Fold items older than 30 days with no signal into an "Older (n)" line and snoozed items into a "Snoozed (n)" line; never delete. "Waiting" means the business asked and the customer has not replied since; one tap "they replied" moves it back. Keep the design simple: the source business redesigned its inbox seven times, which is a warning, not a model. Prefer the business's native inbox or helpdesk before custom views (M12-R14).
- **Why:** A single honest list is what actually gets worked; lists with hidden or inflated counts lose trust.
- **Evidence:** Source business (a local mobile service business, 2026): tap counts fell (finding the next leads went from scanning the whole list to 1 tap; derived from code, not timed), but the filled-form queue grew from 29 to 32 over two days with 0 scheduled, so the inbox did not fix the capacity problem (see M10-R12).

### M12-R05 — Explainable rule-based triage with an override
`[D-IMPLEMENTED]` Give each open lead exactly one category from verifiable facts only, first match wins, and show the reason on the card. Starting categories for a lead-based business: reschedule now, ready to book, needs follow-up (not contacted, or 48 hours without an answer), waiting on customer. "High value" is only the owner's own choice. For e-commerce use observable behaviour segments (new, repeat, lapsed, wholesale, at risk) with the reason visible ([templates/segments.md](templates/segments.md)). Let the human override and show what the rules would have said. Never auto-reject a lead and never use an AI score as the reason. Simplify the user interface; the source business built this and then mostly hid it.
- **Why:** Explainable rules can be trusted and corrected; opaque scores cannot.
- **Evidence:** Source business (a local mobile service business, 2026): built, then partly rejected and hidden in the interface to keep it simple; no outcome measured.

### M12-R06 — Paid but unfulfilled is the top queue; escalate after 3 days
`[D-OBSERVED]` Maintain an obligations queue ([templates/obligations-queue.md](templates/obligations-queue.md)) that always sits above leads. It contains every item where the customer has paid or the business has promised something and the promise is not yet met: service: paid diagnostic or deposit with no estimate or follow-up job; e-commerce: paid order not shipped within the promised window, pre-order with no update within the update promise, return received and refund not issued, replacement promised and not sent. Sweep it every business day. Escalate any item older than 3 days (or the shorter promise window) to the founder first thing in the next card. Gather missing facts from the records before asking anyone. Use [prompts/obligations-sweep.md](prompts/obligations-sweep.md) and [skills/obligations-sweep/SKILL.md](../../skills/obligations-sweep/SKILL.md).
- **Why:** Paid customers are the business's largest liability and its best advocates; the source business found them behind prospects.
- **Evidence:** Source business (a local mobile service business, 2026): on the first sweep, of 69 jobs read, 32 had an invoice with a payment, 8 were paid with no estimate and all 8 were over 3 days old (the oldest 34 days); only 4 estimates existed across 69 jobs.

### M12-R07 — Every form delivers into the system you work in, is tested and is monitored
`[D-IMPLEMENTED]` List every entry point (contact form, wholesale form, newsletter, returns form, checkout, marketplace messages, DMs, phone) in the lifecycle file. Each must deliver a record into the one system of record, with source, the campaign tags that arrived and an idempotent id, using a signed server-to-server delivery where a form posts into another system ([RI06](../../reference-implementations/RI06-honest-form-signed-delivery/SPEC.md)). Test each entry point every month with a synthetic submission and alert on silence ([templates/form-test-log.md](templates/form-test-log.md)). Show the visitor success only when delivery returned an id; keep their data and offer a fallback channel on failure.
- **Why:** A form that posts into the wrong place loses leads without any error.
- **Evidence:** Source business (a local mobile service business, 2026): a signed delivery from the website into the CRM was built on both sides but never switched on, and the live form kept posting to a different place; 0 leads with a verified source resulted.

### M12-R08 — Missed-call capture with one disclosed informational text (conditional: phone-led businesses)
`[D-IMPLEMENTED]` For businesses that win work by phone: forward unanswered calls to a number that plays a greeting, creates or updates the caller's lead, logs the call and optionally sends one informational text (business card link, intake link, STOP notice) only if: the caller heard the disclosure, the number is in a supported country, it is not marked no-texts or opted out, none was sent in the last 30 days, and the hourly and daily caps are not reached. Take "sent" and "delivered" only from provider reports; make retries claim-based; STOP and START set the no-texts flag; delete voicemails after 30 days. Follow the consent and registration rules in [M10-R19 and M10-R20](../M10-messaging-customer-response/MODULE.md).
- **Why:** Missed calls are lost leads in phone-led work, and the safety design (one text, disclosure, caps, STOP) keeps it lawful.
- **Evidence:** Source business (a local mobile service business, 2026): built and tested; never activated.

### M12-R09 — Voice note to CRM record to drafted follow-up
`[HYP]` After a call, a visit or a market stall, let the person record one voice note that the AI turns into a lead or customer record (find by phone or email; never choose among several matches; ask by voice only when there are 0 or 2 or more matches) and a drafted follow-up that a person sends. Never send without the person's confirmation.
- **Why:** It would remove typing at the moment the memory is freshest.
- **Test it:** Metric: share of calls or visits that end with a complete record within 1 hour, and the median taps per record. Window: 4 weeks before versus 4 weeks after. Pass: at least 80% with a record within 1 hour (starting threshold; set in the brief) and no rise in duplicate records. Run through a change brief ([M04](../M04-change-management-experiments/MODULE.md)). The source business built the lookup and prepare tools and never ran the whole flow.

### M12-R10 — Laptop-to-phone texting hand-off and contact cards (conditional)
`[D-IMPLEMENTED]` Where the founder texts customers from their own phone: offer "copy number" and "copy message" on the computer and record only "you marked this sent". Offer a contact card (vCard) so the customer's name, not just a number, shows in the messages app, and share the business's own card link with first texts. Both are conditional on the owner-phone texting model and do not apply to e-commerce.
- **Why:** It removes typing and errors when a person texts from their own phone.
- **Evidence:** Source business (a local mobile service business, 2026): taps for the laptop route went from 3 plus typing to 5 with no typing (derived from code); no adoption or outcome measure.

### M12-R11 — Immutable issued documents and honest "sent" states for quotes and invoices
`[D-IMPLEMENTED]` Freeze every quote or invoice at issue: numbered, immutable, and the one the customer receives is the one in the record. State "sent" only when it was sent: "marked as sent" by the person, or provider-confirmed for automatic sends. A receipt shows payments to date, balance, and "paid" only when covered. For wholesale (line sheets, pro-forma and deposit invoices) use the commerce or invoicing tool's issued-document features; do not build a custom sender.
- **Why:** The share-first approach once let a customer receive an unnumbered draft that differed from the record.
- **Evidence:** Source business (a local mobile service business, 2026): the send flow was redesigned four times over about a week; no outcome measured.

### M12-R12 — Agents read the CRM through a scoped, audited connector; mask personal data
`[D-IMPLEMENTED]` Give each agent a connector with least privilege, read-mostly, with every call audited ([templates/crm-agent-access-scope.md](templates/crm-agent-access-scope.md)). Mask phone numbers and emails in tool results by default. Allow writes only as two steps (preview, then a confirmed apply) with an audit row. Return contact details only for one confirmed action. Use a scoped, read-only key from the store or CRM for reporting agents. See [skills/crm-record-checks/SKILL.md](../../skills/crm-record-checks/SKILL.md).
- **Why:** Agents need facts without carrying customers' personal data through every context.
- **Evidence:** Source business (a local mobile service business, 2026): built and used for aggregates and lookups; no outcome measured.

### M12-R13 — Dashboards that poll a database can exhaust quotas; health checks must test real reads
`[D-OBSERVED]` Cache dashboard data, poll at the slowest useful interval, and build health checks that run a real read of a known record, not just a "service is up" answer. Index every per-record lookup used by a list. Alert on read volume and query counts.
- **Why:** The source business's list query ran far more often than planned while its health check kept saying OK.
- **Evidence:** Source business (a local mobile service business, 2026): a list query ran 193 times at about 35,000 rows each; a tablet dashboard polling every 5 minutes made it worse; the service was down about 35 minutes while the health endpoint reported OK.

### M12-R14 — Use the business's native tools; transfer principles, not a custom app
`[D-IMPLEMENTED]` Use the store platform's customer and order tools, the helpdesk and the booking tool before building anything. Build custom only if a native tool fails a named need, proven through a tool value test ([M16](../M16-pricing-economics-tools-cost/MODULE.md)). Principles carried from the source business's custom CRM: lead is not customer, honest states, caps, one inbox, scoped agent access.
- **Why:** The source business's CRM was built for field service, and its industry-specific parts do not transfer.
- **Evidence:** Source business (a local mobile service business, 2026): an inventory of its CRM features showed which were generic (lead lifecycle, caps, honest states, scoped access) and which were industry-specific; no external business had used it.

### M12-R15 — Imports: validate headers, never merge on name alone, label imported data
`[D-IMPLEMENTED]` Before importing customers, orders or invoices, validate the header row against the expected columns and stop on a mismatch. Never merge records on name alone; merge only on a stable id, an email or a phone, and list ambiguous matches for a human. Reconcile counts (rows in, created, merged, skipped, rejected). Label imported records with their source and import date, and report imported history separately from native records ([templates/import-checklist.md](templates/import-checklist.md)). Use when migrating a store, an email list or a CRM.
- **Why:** Silent merges and unlabelled history corrupt revenue and customer counts.
- **Evidence:** Source business (a local mobile service business, 2026): a spreadsheet import with strict header checks, reconciliation and no silent merges was built; no outcome measured; imported history was reported separately.

### M12-R16 — Customer record, orders, segments and repeat purchase (e-commerce and any repeat-purchase business)
`[HYP]` Keep one customer record per person with: contact, consent per channel with source and timestamp, first and last order dates, order count, total spent, first-touch source class (verified, entered or customer-said; never merged; [RI07](../../reference-implementations/RI07-attribution-classes/SPEC.md)), support history and tags ([templates/customer-record.md](templates/customer-record.md)). Keep orders with explicit states ([templates/order-states-and-fulfilment.md](templates/order-states-and-fulfilment.md)). Define segments by observable behaviour and show the reason ([templates/segments.md](templates/segments.md)). Measure repeat purchase by cohort: of customers whose first order was in month M, the share who ordered again within 90 days ([prompts/repeat-purchase-read.md](prompts/repeat-purchase-read.md)). Use the repeat-purchase read, not blended revenue, to decide whether to invest in lifecycle messages ([M10-R16](../M10-messaging-customer-response/MODULE.md)).
- **Why:** Acquisition cost only pays back if a share of customers buy again; without the cohort read the business cannot tell.
- **Test it:** Metric: 90-day repeat purchase rate by first-order monthly cohort, with and without the post-purchase flow (holdout of 10% of new customers who get no lifecycle message, if the founder approves). Window: at least 3 cohorts and 90 days after the last cohort's first order. Pass rule: written in the change brief before launch (suggested: flow group at least 3 percentage points higher with no rise in unsubscribes). Run through a change brief ([M04](../M04-change-management-experiments/MODULE.md)).

### M12-R17 — Privacy rights and data handling for customer records
`[EXT]` Know which privacy laws apply to the markets served and keep a documented process for access, correction, deletion and opt-out requests ([templates/data-rights-request.md](templates/data-rights-request.md)). Starting points: California residents have the right to know, delete, correct and opt out of sale or sharing under the CCPA as amended; individuals in the EU and UK have rights of access, rectification, erasure, restriction, portability and objection under the GDPR, to be answered within one month (extendable in complex cases). Publish a privacy policy that matches the data actually collected and the tools in use. Keep personal data out of repositories and logs; keep consent records and the minimum data needed.
- **Why:** Requests have legal deadlines, and an unplanned request is expensive to answer.
- **Source:** California Attorney General, California Consumer Privacy Act https://oag.ca.gov/privacy/ccpa ; Regulation (EU) 2016/679 (GDPR) Articles 12 to 22 https://eur-lex.europa.eu/eli/reg/2016/679/oj · **Verify by:** 2027-05-31

### M12-R18 — Never store payment card data in the CRM or the record
`[EXT]` Do not store full card numbers, security codes or magnetic-stripe data in the CRM, spreadsheets, messages, tickets or repository. Take card payments only through a PCI-compliant payment provider's hosted fields or checkout so card data never touches the business's systems. If a customer sends card details in a message, do not use them; delete the message where the platform allows and tell the customer to pay through the checkout link. Record only a payment reference, brand and the last 4 digits when needed.
- **Why:** Holding card data brings the full PCI DSS burden and breach liability.
- **Source:** PCI Security Standards Council, PCI DSS https://www.pcisecuritystandards.org/document_library/ · **Verify by:** 2027-05-31

### M12-R19 — Ship on time or give the customer a delay notice and a cancel option (FTC Mail, Internet or Telephone Order Rule)
`[EXT]` For orders placed online, by phone or by mail in the US: ship within the time stated at the point of sale, or within 30 days if none is stated. If shipment will be late, send a delay notice before the deadline with the new date and the option to cancel for a full refund; if the delay is more than 30 days past the original date, cancel and refund unless the customer agrees in writing to wait. Refund promptly when an order is cancelled. Wire this into the obligations queue (M12-R06) and the delay message ([M10 transactional T4](../M10-messaging-customer-response/templates/transactional-messages.md)). Pre-orders must state the ship window clearly.
- **Why:** The rule applies to every online seller and non-compliance carries civil penalties.
- **Source:** FTC, Business Guide to the Mail, Internet or Telephone Order Merchandise Rule https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule ; 16 CFR Part 435 https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-435 · **Verify by:** 2027-05-31

## 4. Procedure

**Step 1 — Choose the one system of record.** Name it in `knowledge/systems-map.md`: for leads, and for customers and orders (these can be the same tool). Use native tools (M12-R14). Decision: more than one system means one is declared the record and the others feed it.

**Step 2 — Define lifecycle and states.** Fill [templates/lead-lifecycle.md](templates/lead-lifecycle.md) and [templates/order-states-and-fulfilment.md](templates/order-states-and-fulfilment.md): states, who may change them, close reasons, which events create a customer.

**Step 3 — List and test every entry point (M12-R07).** Fill the entry table in the lifecycle file. For each entry point run a synthetic submission, confirm one record arrives with source and id, and write the result in [templates/form-test-log.md](templates/form-test-log.md). Decision: any entry point that fails is fixed before any ad or post sends traffic to it.

**Step 4 — Intake form (M12-R03).** Write the form from [templates/intake-form-spec.md](templates/intake-form-spec.md). Required source question. Link expiry and limits. Test it.

**Step 5 — Dedupe and capture (M12-R02).** Set the rules: same phone or email means update the open lead; idempotency key on save; no personal data in URLs.

**Step 6 — Customer record and consent (M12-R16).** Fill [templates/customer-record.md](templates/customer-record.md). Store consent per channel with source and timestamp. No card data (M12-R18).

**Step 7 — Obligations queue and daily sweep (M12-R06, M12-R19).** Fill [templates/obligations-queue.md](templates/obligations-queue.md) with the thresholds. Each business day: run the sweep prompt, update the queue, escalate items over threshold. Record the dated sweep in the log. Priority order: (1) paid but unfulfilled, (2) promised and overdue, (3) customer waiting on a reply or return decision, (4) high-intent leads, (5) other leads.

**Step 8 — Work inbox and triage (M12-R04, M12-R05).** Build or configure the inbox per [templates/work-inbox-spec.md](templates/work-inbox-spec.md). Counts equal query counts. Use the triage rules; show the reason.

**Step 9 — Segments and repeat purchase (P2, M12-R16).** Define segments, then each month run the repeat purchase read for cohorts; write readings.

**Step 10 — Agent access (M12-R12).** Create the scoped connector or a read-only key; fill [templates/crm-agent-access-scope.md](templates/crm-agent-access-scope.md); test masking; store audit rows.

**Step 11 — Imports (M12-R15).** Run the checklist before any migration.

**Step 12 — Health checks (M12-R13).** Real-read health check; polling intervals documented.

**Step 13 — Data-rights requests (M12-R17).** On a request: log it, verify identity by an existing method, collect, answer within the deadline, record.

**Step 14 — Weekly review.** Read: new leads, converted, closed with reasons, oldest waiting, obligations over threshold, repeat purchase. Record decisions in the ledger.

## 5. Templates and prompts

Templates (`templates/`): [lead-lifecycle.md](templates/lead-lifecycle.md), [customer-record.md](templates/customer-record.md), [order-states-and-fulfilment.md](templates/order-states-and-fulfilment.md), [obligations-queue.md](templates/obligations-queue.md), [segments.md](templates/segments.md), [intake-form-spec.md](templates/intake-form-spec.md), [form-test-log.md](templates/form-test-log.md), [import-checklist.md](templates/import-checklist.md), [crm-agent-access-scope.md](templates/crm-agent-access-scope.md), [work-inbox-spec.md](templates/work-inbox-spec.md), [data-rights-request.md](templates/data-rights-request.md).

Prompts (`prompts/`): [obligations-sweep.md](prompts/obligations-sweep.md), [crm-record-check.md](prompts/crm-record-check.md), [triage-explainer.md](prompts/triage-explainer.md), [repeat-purchase-read.md](prompts/repeat-purchase-read.md).

Skills: [obligations-sweep](../../skills/obligations-sweep/SKILL.md), [crm-record-checks](../../skills/crm-record-checks/SKILL.md).

## 6. Reference implementations

- [RI10 lead versus customer lifecycle](../../reference-implementations/RI10-lead-customer-lifecycle/SPEC.md) — capability: prospect is not a customer, fixed close reasons with coarse mapping, audit on close and reopen, self-qualifying intake.
- [RI07 attribution classes](../../reference-implementations/RI07-attribution-classes/SPEC.md) — verified, entered and customer-said sources never merged; Unknown never zero.
- [RI06 honest form with signed delivery](../../reference-implementations/RI06-honest-form-signed-delivery/SPEC.md) — success only with a server id, signed webhook, idempotent ids, fallback channel.
- [RI08 message caps and quiet hours](../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md) — caps and honest hand-off used by follow-ups.

## 7. Worked example

- [examples/kestrel-customer-orders.md](examples/kestrel-customer-orders.md) — *Synthetic example*: an online clothing brand sets up customer records, order states, the obligations queue, segments and a repeat-purchase read.
- [examples/harbor-lane-lead-lifecycle.md](examples/harbor-lane-lead-lifecycle.md) — *Synthetic example*: a service business sets lead states, an intake form and a work inbox.
- [examples/paid-no-estimate-sweep.md](examples/paid-no-estimate-sweep.md) — *Example from the source business (sanitised)*: the first obligations sweep.

## 8. Failure modes and anti-patterns

- **Prospects counted as customers:** Detect: customers with no order or booking. Fix: M12-R01.
- **Form posts nowhere:** Detect: no synthetic test this month; entry point with 0 records. Fix: M12-R07.
- **Duplicate leads:** Detect: two open leads with the same phone or email. Fix: M12-R02.
- **Paid but forgotten:** Detect: oldest unfulfilled age, queue not swept for a day. Fix: M12-R06.
- **Priority list without action:** Detect: queue grows two weeks. Fix: capacity decision (M10-R12).
- **Inbox redesign loop:** Detect: more than 2 redesigns without a metric. Fix: use the native inbox.
- **Dashboard poll outage:** Detect: health check green while the page fails. Fix: M12-R13.
- **Silent merges on import:** Detect: record count after import differs from reconciliation. Fix: M12-R15.
- **Personal data in agent context or repo:** Detect: privacy guard. Fix: masked connector (M12-R12).
- **Card data in notes:** Detect: search for 13 to 19 digit strings. Fix: M12-R18.
- **Late shipment without notice:** Detect: shipped-by dates passed. Fix: M12-R19.

## 9. Metrics

| Metric | How | How often | Counts as a result |
|---|---|---|---|
| New leads, converted, closed (with reasons) | System export | Weekly | Reasons recorded on every close |
| Share of leads with form completed | Intake form records | Weekly | Reported with counts |
| Time from first contact to first reply, high-intent | Inbox and record timestamps | Weekly | Against target (M10) |
| Oldest paid-but-unfulfilled item age | Obligations queue | Daily | Under the threshold every day |
| Count of obligations over threshold | Queue | Daily | 0 or each escalated |
| Entry-point test result per month | Form test log | Monthly | All pass |
| Duplicate open records | Query | Weekly | 0 |
| Repeat purchase rate (90-day cohort) | Orders export | Monthly | Cohort method documented |
| Orders by state, share late | Store export | Weekly | Late share explained |
| Data-rights requests answered in time | Request log | Monthly | 100% |

## 10. Done criteria

### P1
- [ ] **M12-P1-01** `knowledge/systems-map.md` names one system of record for leads and one for customers and orders (they may be the same tool), and every other place holding contact data is listed as feeding it or retired. *Evidence:* file
- [ ] **M12-P1-02** The lifecycle file lists every entry point (forms, checkout, DMs, calls, marketplaces, wholesale), and each has a synthetic test in the last 30 days that created exactly one record with source and id. *Evidence:* test-report
- [ ] **M12-P1-03** A duplicate-submission test (same phone or email submitted twice) leaves one open record, not two. *Evidence:* test-report
- [ ] **M12-P1-04** A query shows 0 customer records that have no order or booking. *Evidence:* export
- [ ] **M12-P1-05** The obligations queue file exists with the priority order and thresholds, and the sweep log has an entry for each of the last 10 business days. *Evidence:* file
- [ ] **M12-P1-06** Every obligations item older than 3 days (or its shorter promise window) has an escalation record naming the founder card or decision. *Evidence:* file
- [ ] **M12-P1-07** The counts shown in the work inbox equal the counts of the underlying queries on a sampled day. *Evidence:* export
- [ ] **M12-P1-08** Every contact created in the last 30 days has consent fields per channel with source and timestamp (sampled: 20 contacts or all if fewer). *Evidence:* export
- [ ] **M12-P1-09** A search of the system of record, the repository and recent logs finds no 13 to 19 digit card-number pattern and no government ID number. *Evidence:* test-report

### P2
- [ ] **M12-P2-01** Every lead closed in the last 30 days has a close reason from the fixed list and a coarse reason mapping. *Evidence:* export
- [ ] **M12-P2-02** The intake form is live with a required "How did you hear about us?" and the weekly share of leads with a completed form is recorded for 4 weeks. *Evidence:* file
- [ ] **M12-P2-03** The agent connector or key is scoped read-mostly, phone and email are masked in tool results, writes need preview then confirm, and audit rows exist for the last 7 days. *Evidence:* export
- [ ] **M12-P2-04** For an e-commerce business, segments are defined with a visible reason on each record and at least one human override is recorded; for a lead-based business, triage categories and their reasons are defined and shown on cards. *Evidence:* file
- [ ] **M12-P2-05** The 90-day repeat purchase rate is computed for the last 3 first-order cohorts with the method written down, or `not-measured` with a reason and fix date. *Evidence:* read-back
- [ ] **M12-P2-06** Any import in the last 90 days has a reconciliation report (rows in, created, merged, skipped, rejected), records labelled with source and import date, and no merge on name alone. *Evidence:* file
- [ ] **M12-P2-07** A health check performs a real read of a known record, and a test report shows it fails when the database or the connector is unreachable. *Evidence:* test-report
- [ ] **M12-P2-08** A data-rights request process exists and a test request was completed inside the legal target of the strictest market served. *Evidence:* file

### P3
- [ ] **M12-P3-01** Any custom CRM, inbox or dashboard has a tool value test record showing which named need a native tool failed. *Evidence:* file
- [ ] **M12-P3-02** Any dashboard or poller documents its cache and poll interval, and its read volume over the last 7 days is within the plan limits. *Evidence:* export
- [ ] **M12-P3-03** A dated note records that the sources for M12-R17 to M12-R19 were opened and checked on or before the section 13 review date. *Evidence:* file

## 11. Dependencies, cost and effort

- **Depends on:** [M01](../M01-operating-record/MODULE.md), [M02](../M02-verification-quality/MODULE.md), [M05](../M05-truth-claims-compliance/MODULE.md) (consent, privacy), [M10](../M10-messaging-customer-response/MODULE.md) (caps, response targets), [M03](../M03-measurement-attribution/MODULE.md) (source classes).
- **Used by:** [M10](../M10-messaging-customer-response/MODULE.md), [M11](../M11-reviews-reputation/MODULE.md), [M13](../M13-outreach-partnerships-marketplaces/MODULE.md), [M14](../M14-paid-acquisition/MODULE.md), [M18](../M18-automation-ai-workforce-safety/MODULE.md).
- **Cost:** native store and helpdesk tools are usually included in their plans; a CRM, if needed, is a monthly fee; tool decisions go through [M16](../M16-pricing-economics-tools-cost/MODULE.md).
- **Effort:** P1 about 2 working sessions plus 10 minutes per day for the sweep; segments and cohort reads about an hour per month.

## 12. Adapters

See [adapters/crm/README.md](../../adapters/crm/README.md) (customer and lead records), [adapters/site/README.md](../../adapters/site/README.md) (forms and checkout), [adapters/marketplaces/README.md](../../adapters/marketplaces/README.md) (marketplace orders), [adapters/analytics/README.md](../../adapters/analytics/README.md) (source classes). Name the chosen tools in `knowledge/systems-map.md`.

## 13. Review date

Re-verify all `[EXT]` rules (M12-R17 to M12-R19) by **2027-05-31**. State privacy laws are being added every year; check the list of states and the FTC rule guidance first.
