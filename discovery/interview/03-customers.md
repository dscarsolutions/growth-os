# Interview 03: Customers

**Purpose.** Record who buys (or should), why, how they decide, what they ask and what goes wrong. The record is the base for positioning, messaging, review asks and attribution. Recording rules: `discovery/PROTOCOL.md` section 1.

**Home file.** `knowledge/discovery/03-customers.md`. Frequently asked questions (CUS-09) also feed `knowledge/customer-messaging.md` as candidate reply topics (copy the question list there only, not the facts).

## Find first (read-only)
Read public reviews and Q and A on the map profile, marketplace listings and social comments; read the FAQ page; check the support inbox only if the founder grants read-only access (count topics, do not copy personal data); read any customer list export the founder supplies for counts only (rows, how many have email, how many have consent), never names. Say: "In public reviews people mostly mention [x]. Does that match your experience?"

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| CUS-01 | Ideal customer in the founder's words | Positioning and targeting start here | `03-customers.md` | No |
| CUS-02 | Who actually buys today (top three types), or "none yet" | Compares the ideal with reality | `03-customers.md` | Partly (reviews, orders) |
| CUS-03 | Buying trigger: what makes them buy now | Timing of messages and content | `03-customers.md` | Partly |
| CUS-04 | How customers find you, according to the founder | A belief to test against data in D3 and M03 | `03-customers.md` | No |
| CUS-05 | Decision process: objections, time to decide, who else decides | Shapes pages, replies and follow-up | `03-customers.md` | Partly (questions in DMs and reviews) |
| CUS-06 | Repeat and referral behaviour | Repeat is often the largest traceable source | `03-customers.md` | Partly (order export) |
| CUS-07 | Where customers are (regions, cities) | Local presence, shipping, consent rules | `03-customers.md` | Partly (orders, analytics) |
| CUS-08 | Customer data held: lists, counts, consent state | Needed for the privacy and consent decisions and the lifecycle (M12) | `03-customers.md` (counts only) | Partly (export) |
| CUS-09 | Top questions customers ask | Seeds the reply library and FAQ | `03-customers.md` and `customer-messaging.md` | Partly |
| CUS-10 | Top complaints and what goes wrong | Risk and service priorities | `03-customers.md` | Partly (reviews) |
| CUS-11 | Fit, size and return reasons (apparel); for others: top reasons for refunds or re-work | The main fixable loss in apparel and many services | `03-customers.md` | Partly (return export) |
| CUS-12 | Customer voice assets: reviews, testimonials, messages usable with permission | Proof must be real and permitted | `03-customers.md` | Partly |

## Questions

**Q1.** Ask: "Describe your best customer: who they are and why they buy from you."
*Why:* "I'll write for that person, in your words." Fields: CUS-01. From zero: "Who do you picture buying first?"

**Q2.** Ask: "Who actually buys from you now? Give me the top two or three kinds of customer." From zero: skip; record `not applicable`, reason "no customers yet", and ask instead "Who will you ask to buy first (friends excluded)?"
*Why:* "The people who really buy may differ from the ones you imagined." Fields: CUS-02.

**Q3.** Ask: "What usually makes someone decide to buy right now?"
*Why:* "So messages and content arrive at that moment." Fields: CUS-03. Branches: local service "Is it usually an emergency, a planned job, or a scheduled service?"; apparel "Is it a gift, an event, a season, a drop?"; B2B "Is there a budget cycle or an event that triggers it?"

**Q4.** Ask: "How do you think customers find you?"
*Why:* "I'll keep this as your belief and compare it with the numbers later. Beliefs about channels are often wrong." Fields: CUS-04.

**Q5.** Ask: "What do people hesitate about before buying, and how long do they take to decide?"
*Why:* "Objections become page copy and reply answers." Fields: CUS-05. Branches: apparel "Is it fit, fabric, price, shipping time, or trust in a new brand?"; service "Do they compare quotes? Does someone else (partner, landlord, manager) approve?"; B2B/SaaS "Who else signs off, and how long is the cycle?"

**Q6.** Ask: "Do customers come back or refer others? About how many?"
*Why:* "Repeat and referral are usually the cheapest sales and the easiest to under-measure." Fields: CUS-06. From zero: record "planned": "How will you invite a second purchase or a referral?" Follow-up for existing: "Can you export orders with customer IDs to count repeat buyers?"

**Q7.** Ask: "Where are most of your customers: which cities, regions or countries?"
*Why:* "It decides local listings, shipping, language, and privacy and consent rules." Fields: CUS-07. Skip when analytics or an order export shows it and the founder confirms.

**Q8.** Ask: "Do you keep a list of customers or subscribers: email, phone, social followers? Roughly how many, and did they agree to hear from you?"
*Why:* "What I may send depends on consent. I only need counts; I won't copy anyone's details." Fields: CUS-08. Never ask for the list contents. Record counts and consent source (checkbox, purchase, scraped, unknown).

**Q9.** Ask: "What are the questions customers ask most?"
*Why:* "Those become approved replies, so answers are consistent and fast." Fields: CUS-09. Apparel prompt: "Do many ask about size or fit? What do you tell them?"

**Q10.** Ask: "What goes wrong most often, and what do unhappy customers complain about?"
*Why:* "I need to know the risks before I draft anything customer-facing." Fields: CUS-10.

**Q11.** (Apparel.) Ask: "When items come back, what are the usual reasons: too small, too big, not as expected, quality? Roughly what share of orders?"
*Why:* "Fit and expectation gaps are the most fixable loss in clothing; I'll record the real reasons rather than guessing." Fields: CUS-11. Follow-up: "Do you track returns by size and style?" From zero: record "planned; to be measured from the first 30 orders". Non-apparel: "What are the usual reasons for refunds, re-work or cancellations?"

**Q12.** Ask: "Do you have reviews, testimonials or kind messages from customers? Do you have permission to use them?"
*Why:* "Proof must be real, and quoting a customer needs their permission." Fields: CUS-12. Do not copy customer messages into the repository; record counts, where they are, and the permission status.

## Adaptive rules
- From zero, Q2, Q6, Q10, Q11, Q12 become plan questions or `not applicable` (no customers yet). Record as `planned` or `not applicable` with reason.
- Do not ask Q7 if an analytics or order export in the repository already shows regions.
- Local service: add "How far do customers drive or how far do you travel?" to Q7.
- B2B: replace "customer" with "buyer and user"; ask who the buyer, the user and the signer are.

## Read-back
> Here is what I have recorded about your customers. Correct anything wrong.
> - Ideal: [CUS-01]. Today: [CUS-02]. They buy when: [CUS-03].
> - You think they find you through: [CUS-04] (to be checked against data).
> - Hesitations: [CUS-05]. Repeat and referral: [CUS-06]. Where: [CUS-07].
> - Lists (counts only): [CUS-08]. Top questions: [CUS-09]. Top complaints: [CUS-10]. Returns or refunds: [CUS-11].
> - Real proof available: [CUS-12].
> - Still unknown: [list].
> Is that right?

On confirmation: `decision` row quoting the founder and naming the SHA.
