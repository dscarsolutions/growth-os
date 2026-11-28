# Classify: stage, model, main constraint (phase D4)

Output: `plan/classification.md` (format in `discovery/PROTOCOL.md`, D4). Each choice needs a cited fact (interview field ID) or reading (`readings.csv` row). The thresholds below are framework decision rules; the founder may change one through a decision row that says why.

Order: stage, then model, then constraint. Record the evidence, not the conclusion alone.

---

## 1. Stage

| Stage | Evidence test (all conditions of the row must hold) |
|---|---|
| **from-zero** | Fewer than 10 paid orders or jobs from people the founder did not know before, OR no live way for a stranger to buy or book. |
| **early** | 10 or more such paid orders or jobs, AND fewer than 100 (or fewer than 20 clients for B2B and professional service), OR trading under 12 months. |
| **established** | Trading 12 months or more, AND 100 or more paid orders or jobs (20 or more clients for B2B and professional service), AND repeat or referral sales exist. |

How to test:
1. Ask for the first-sale date (IDN-05) and the count of paid orders or jobs from strangers (an export beats an estimate; CUS-06, D3 readings).
2. Count only paid orders or jobs; free trials, giveaways and friends-and-family sales do not count.
3. If the counts are `unknown`, classify as the earlier stage and set the re-check date to 30 days.
4. If the evidence sits between two rows, choose the earlier stage. An earlier stage only adds foundation work; a later stage skips it.

Examples (*Synthetic examples.*):
- Kestrel Apparel: first production run ordered, site not yet live, 0 sales. Stage `from-zero`.
- A candle shop that sold 40 orders over 5 months: `early`.
- Harbor Lane Plumbing: trading 9 years, about 140 jobs a month, 38% repeat or referral. Stage `established`.
- A plumber who has been trading 9 years but has no records and no counts: `unknown`, so classify `early` and re-check in 30 days.

From zero versus existing path: `from-zero` follows the from-zero path; `early` and `established` follow the existing path.

---

## 2. Model

Pick one primary model. Add secondary models only when they bring 25% or more of revenue (if known) or of orders or leads (if not), or of the founder's working time. List more than one only then.

| Model | Evidence test | Typical signals |
|---|---|---|
| **e-commerce** | Customers buy physical or digital products online and the business ships them (or delivers a download) | Cart, checkout, shipping, stock; includes apparel brands selling direct |
| **local-service** | Customers come to a location the business runs (shop, clinic, studio, salon) or call to book a set time there | Hours, address, walk-ins, map profile |
| **service-area** | The business travels to the customer inside a defined area | Service radius, call-out, dispatch, no public address |
| **b2b** | The buyer is a business; a sales conversation or quote is normal; the cycle is weeks to months | Account, quote, contract, repeat orders |
| **professional-service** | The product is advice or work by a person with a credential or specialist skill, sold by engagement | Consultation, retainer, case work |
| **saas-app** | Customers use software or an app on subscription or one-time purchase | Sign-up, activation, churn |
| **creator** | Income comes from an audience: subscriptions, sponsorship, products, courses | Followers, content, sponsorship |
| **hybrid** | Two or more of the above each meet the 25% rule | List primary and secondary |

How to test:
1. Use IDN-13 (how money is made), OFR-01, OFR-06, CHN-01.
2. Ask: "Where does the customer give the business money, and where is the work done?" Online and shipped: e-commerce. At the business's location: local-service. At the customer's location: service-area.
3. Apply the 25% rule to find secondary models. If revenue is unknown use order or lead counts; if those are unknown too, use the founder's stated split and mark `founder-stated`.
4. Set the flags in `plan/classification.md`: `has_site`, `has_location_or_area` (true for local-service and service-area; for others only if they have a physical shop, showroom or regular market stall), `phone_led` (more than 40% of enquiries by phone, or the founder says phone is the main path), `ships_products`, `sells_in_marketplaces`, `repeat_customers`, `regulated_claims`.

Examples (*Synthetic examples.*):
- Kestrel Apparel: sells clothing online and ships it. `e-commerce`. Flags: ships_products yes, has_location_or_area no, phone_led no.
- Harbor Lane Plumbing: plumbers go to homes within about 25 miles. `service-area`. Flags: has_location_or_area yes, phone_led yes, repeat_customers yes.
- Ledgerline (B2B SaaS): `saas-app`, secondary `b2b` if a sales team closes annual contracts.
- A bakery with a shop (60%) and a wedding-cake order service delivered to customers (40%): primary `local-service`, secondary `service-area`; hybrid.

---

## 3. Main constraint

The constraint is the one limit that, if relaxed by about 20%, would raise results the most. Choose one main constraint and one runner-up. `[D-OBSERVED]`

- **Evidence:** Source business (a local mobile service business, 2026): its decisions on follow-up and ads were built for a capacity-limited business; a business review of measured inputs showed leads were not the limit and the owner's hours were.

| Constraint | Evidence test | Typical numbers |
|---|---|---|
| **demand** | Capacity or stock sits idle. Customers could be served faster than they arrive. | Booking calendar has free slots in the next 7 days on most days; stock covers more than 12 weeks of sales; sessions or leads fall short of the goal in AMB-02 by a clear margin |
| **capacity** | Work waits for people or equipment. Customers are turned away or delayed. | Next free slot is more than 7 days away; work is turned away; the founder works over 50 hours a week on delivery |
| **inventory** | Sales are lost or delayed because the right goods are not available, or the minimum order, lead time or cash tied up in stock blocks growth. | Best sellers or key sizes out of stock; lead time over 6 weeks; more than 20% of attempted purchases hit a sold-out item |
| **cash** | The business cannot pay for the next step (stock, ads, a hire, a tool) and the step is known to be needed. | Runway under 3 months; a needed stock order or hire is unfunded; payout delays |
| **attention** | Delivery capacity exists but the founder's time for decisions, replies, approvals and growth work is the limit. Work waits for the founder, not for equipment or people. | Messages or leads waiting over 24 hours; approvals pending over a week; under 5 hours a week for growth (CON-06) |

How to test, in order:
1. Collect the five evidence blocks from interview 06 and the D3 readings.
2. Run each test above and write one line per constraint: "passed because [fact]" or "not passed because [fact]" or "not measurable yet because [reason]".
3. Ignore the founder's belief (CON-01) until all five lines exist. Then compare. If they differ, tell the founder both and why.
4. If more than one test passes, choose the one with the strongest evidence. If still tied, use this precedence: cash, then inventory, then capacity, then attention, then demand. Reason: the first four stop spending on demand from working; demand is only the limit when none of the four is.
5. To separate capacity from attention, ask: "If you hired someone to do the delivery work, would the business grow? Or would it still wait for your decisions, replies and approvals?" Delivery work: capacity. Decisions and replies: attention.
6. From zero: demand is not measurable until 30 days of real traffic. Do not classify demand as the constraint before launch. Record "demand: not measurable yet, re-check in 30 days after launch". The usual from-zero constraints are cash and inventory.

Examples (*Synthetic examples.*):
- Kestrel Apparel (from zero): runway about 4 months; first production run already paid; a second run of the best-selling style could not be funded without selling the first. Cash: passed (next stock order unfunded). Inventory: passed (minimum order of 50 units per style limits the number of sizes). Attention: not passed (founder has 15 hours a week). Demand: not measurable yet. Main constraint `cash`, runner-up `inventory`.
- Harbor Lane Plumbing (established): booked 9 days out; turns away 10 to 15 jobs a month; the owner also quotes and dispatches 12 hours a week. Capacity: passed. Attention: passed (owner does dispatch and quotes). Demand: not passed. Main constraint `capacity`, runner-up `attention`. Consequence: paid acquisition stays off.
- A candle shop with 3 weeks of stock on hand, steady 4 orders a day and a 2-day fulfilment time: capacity not passed, inventory not passed, demand passed. Main constraint `demand`.

Re-classify when: the re-check date arrives; a business review (M17) finds different evidence; the founder hires, funds or relaunches; or a weekly read shows the limit has moved (for example the booking calendar empties).

---

## 4. Disagreements and thin evidence

- If the founder disagrees with the evidence-based constraint: record both. Use the founder's choice for the model. For the constraint, activate by the evidence-based choice but keep the founder's choice as runner-up, and set a 30-day re-check; say so plainly in the D4 summary.
- If the evidence is thin: pick by the precedence rule, label the evidence `thin`, and set the re-check date to 30 days.
- Never record a constraint without at least one cited fact or reading.

## 5. Feeding D5

`plan/classification.md` is the input for `discovery/activation-matrix.md`: the flags decide on/off for conditional modules, and the main constraint and stage decide starting level and emphasis.
