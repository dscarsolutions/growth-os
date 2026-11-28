# Interview 05: Operations

**Purpose.** Record how an order or job moves from request to delivery and aftercare: fulfilment, inventory, capacity, suppliers, support and the tools used. Capacity and inventory limits are classified in D4 from this record. Recording rules: `discovery/PROTOCOL.md` section 1.

**Home file.** `knowledge/discovery/05-operations.md`. Tools listed here (OPR-06) are verified into `knowledge/systems-map.md` in D2.

## Find first (read-only)
Read the shipping, returns and contact pages; read the booking or scheduling page; check the checkout flow without ordering (add to cart only if the founder has approved a test order later; never place an order during discovery); check the store's public stock display (sold-out labels, pre-order labels); check the public availability of booking slots. Say: "The site shows [x] for shipping and [y] for stock. Is that how it really works?"

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| OPR-01 | Order or job flow, step by step, with who does each step | Finds delays and unowned steps | `05-operations.md` | No |
| OPR-02 | Fulfilment model: own, third-party logistics, dropship, print-on-demand, in-house delivery | Decides claims, costs and risks | `05-operations.md` | Partly |
| OPR-03 | Inventory: what is held, tracking method, reorder rule, minimum order quantities, lead times | Inventory is the usual limit for product businesses | `05-operations.md` | Partly (stock display) |
| OPR-04 | Capacity: maximum orders or jobs per day or week; what limits it | Capacity limits decide whether to grow demand | `05-operations.md` | No |
| OPR-05 | Current response times (messages, quotes, calls, orders to ship) | Speed to response is a core metric | `05-operations.md` | Partly (reviews, messages) |
| OPR-06 | Tools in use for orders, bookings, accounting, support, scheduling, communications | Seeds the systems map | `05-operations.md` | Partly |
| OPR-07 | Booking, scheduling or checkout and payment flow | Every path gets tested | `05-operations.md` | Yes (public part) |
| OPR-08 | Returns or re-work process: who inspects, restock, refund timing | Returns drive cost and policy truth | `05-operations.md` | Partly (policy page) |
| OPR-09 | Suppliers and lead times; single-supplier dependencies | Risk and the inventory constraint | `05-operations.md` | No |
| OPR-10 | Quality control: what is checked before sending or finishing | Risk, claims, returns | `05-operations.md` | No |
| OPR-11 | Customer support hours and who answers | Expectations and quiet hours | `05-operations.md` | Partly |
| OPR-12 | Founder hours per week on operations (not growth) | Attention constraint evidence | `05-operations.md` | No |
| OPR-13 | Documents in use: quote, invoice, terms, policies, contracts | Truth and compliance checks | `05-operations.md` | Partly |

## Questions

**Q1.** Ask: "Walk me through what happens from the moment someone orders or asks for a job until they have it and you've followed up. Who does each step?"
*Why:* "I want to see where things wait or get dropped." Fields: OPR-01. Follow-up: "Which step is slowest or most often late?"

**Q2.** Ask: "How do you fulfil: you pack and ship yourself, a warehouse does it, a partner prints and ships on demand, or your team goes to the customer?"
*Why:* "It decides what I may say about delivery and where the risks are." Fields: OPR-02. Branch e-commerce: "Which carriers and which countries? Do you offer tracking?" Local/service: "Do you use your own vehicles and staff or subcontractors?"

**Q3.** (Product models.) Ask: "How much stock do you hold, how do you know what's left, and how do you decide to reorder? What's the minimum order and lead time from your supplier?"
*Why:* "Stock is usually what limits a product business, and it decides how hard we can push demand." Fields: OPR-03. Apparel follow-ups: "Is stock tracked by style, colour and size? Which sizes run out first? Do you pre-order, or make to order? How long from reorder to stock?" From zero: "What is the first production run, per style and size, and what did you pay for it?" Service models: ask about parts, materials or supplies; skip if none and record `not applicable`.

**Q4.** Ask: "What's the most you can handle in a week, orders, jobs or clients, before quality or speed suffers? What limits it?"
*Why:* "If you can't serve more, extra demand creates problems instead of income." Fields: OPR-04. Follow-up: "Are you at that limit now?"

**Q5.** Ask: "How fast do you usually answer a message, a quote request, a call? How fast do orders ship?"
*Why:* "Speed to reply decides many sales, and I'll measure it." Fields: OPR-05. Ask for honest numbers; record as `founder-stated`; later compare against data.

**Q6.** Ask: "Which tools do you use to run the business: store, bookings, accounting, support, texting, spreadsheets?"
*Why:* "They become the systems map; I'll check each one read-only later." Fields: OPR-06. Never ask for logins.

**Q7.** Ask: "How does a customer book or check out, and how do they pay?"
*Why:* "I'll test this end to end later, and it must match what we tell customers." Fields: OPR-07. Skip when found; confirm.

**Q8.** Ask: "When something comes back or needs fixing, what happens step by step, and how long until the refund or fix?"
*Why:* "The returns promise must match what really happens." Fields: OPR-08. Apparel: "Who inspects returned items, can they be resold, who pays shipping?"

**Q9.** Ask: "Who supplies you, how long do they take, and what happens if they're late or stop?"
*Why:* "A single supplier is a risk that can stop sales." Fields: OPR-09. Skip for pure services with no suppliers.

**Q10.** Ask: "What do you check before something goes out or a job is closed?"
*Why:* "Quality problems become returns and bad reviews." Fields: OPR-10. Apparel: "Do you check each garment, a sample per batch, or nothing?"

**Q11.** Ask: "When are you available to customers, and who covers when you aren't?"
*Why:* "It sets what auto-replies say and what I may promise." Fields: OPR-11.

**Q12.** Ask: "About how many hours a week do you spend on running the business, packing, jobs or admin, as opposed to growing it?"
*Why:* "If operations eat your week, growth work has to be small and automatic." Fields: OPR-12.

**Q13.** Ask: "Which documents do you use: quotes, invoices, terms, policies? Where are they?"
*Why:* "Public claims must match the documents." Fields: OPR-13.

## Adaptive rules
- From zero: Q1 to Q5 become the planned flow. Ask Q3 as "what are you ordering for launch, and with what money?" Record the planned flow and flag each untested step in `plan/p1-backlog.md`.
- If the founder cannot give response times, record `unknown` and measure in D3 (not-measured row with fix date).
- Service models: replace "stock" with "tools, parts, vehicles".
- Software models: replace order flow with signup-to-activation flow; replace inventory with infrastructure limits.

## Read-back
> Here is what I have recorded about how you operate. Correct anything wrong.
> - Flow: [OPR-01]. Fulfilment: [OPR-02]. Stock and reordering: [OPR-03]. Suppliers: [OPR-09].
> - Capacity: [OPR-04]. Response today: [OPR-05]. Support hours: [OPR-11].
> - Booking or checkout: [OPR-07]. Returns or re-work: [OPR-08]. Quality checks: [OPR-10].
> - Tools: [OPR-06]. Documents: [OPR-13]. Your hours on operations: [OPR-12].
> - Still unknown: [list].
> Is that right?

On confirmation: `decision` row quoting the founder and naming the SHA.
