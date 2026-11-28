# Interview 06: Constraints

**Purpose.** Find what limits growth: demand, capacity, inventory, cash or founder attention, plus legal and platform limits. The founder's belief is recorded; the evidence tests in `classify.md` decide the main constraint in D4. `[D-OBSERVED]` The strongest lesson from the source business: its growth limit was the owner's hours, not leads, and follow-up and ad decisions built for demand failed for a capacity-limited business.

- **Evidence:** Source business (a local mobile service business, 2026): a business review of measured inputs concluded leads were not the limit; the owner's hours were. A priority list with no capacity or owner action converted nothing: 32 customers who had filled in the intake form were waiting, 20 of them 15 or more days.

Recording rules: `discovery/PROTOCOL.md` section 1.

**Home file.** `knowledge/discovery/06-constraints.md`. Legal and regulatory items (CON-07) also feed candidate rows in `knowledge/claims.md` (as notes, not claims).

## Find first (read-only)
Check public licence registers for the trade or product (where the business is regulated); read the platforms' public policy pages for the channels in CHN-01; check marketplace and ad account restrictions only if the founder shows them; look at the booking page for the next free slot (capacity signal); look at the store's sold-out labels (inventory signal). Show: "The next free slot is [date]. The store shows [n] sizes sold out."

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| CON-01 | What the founder believes limits growth most | The belief to test | `06-constraints.md` | No |
| CON-02 | Demand evidence: more demand than can be served, or idle capacity or stock | Tests the demand constraint | `06-constraints.md` | Partly (booking page, stock display) |
| CON-03 | Capacity evidence: waitlist, turned-away work, overtime | Tests the capacity constraint | `06-constraints.md` | Partly |
| CON-04 | Inventory evidence: stock-outs, missing sizes, lead times, MOQs | Tests the inventory constraint | `06-constraints.md` | Partly |
| CON-05 | Cash evidence: months of runway, can fund stock, ads or hires | Tests the cash constraint | `06-constraints.md` | No |
| CON-06 | Attention evidence: hours per week available for growth, tasks piling up | Tests the attention constraint | `06-constraints.md` | No |
| CON-07 | Legal and regulatory: licences, insurance, regulated claims (textile labelling, trade licence), terms of the channels | Compliance limits on what can be said or sold | `06-constraints.md` | Partly |
| CON-08 | Platform restrictions: blocked accounts, policy strikes, restricted categories | Limits channels | `06-constraints.md` | No |
| CON-09 | Time horizon and commitments: full-time or side business, other job, season | Sets the pace | `06-constraints.md` | No |
| CON-10 | Non-negotiables: things never to do | Hard limits for the AI | `06-constraints.md` | No |
| CON-11 | Data and privacy obligations: regions of customers, consent law, children | Consent and messaging rules | `06-constraints.md` | Partly |
| CON-12 | Founder's technical comfort (editing a site, using ad tools, running commands) | Decides what the AI must do for them and how to explain | `06-constraints.md` | No |

## Questions

**Q1.** Ask: "If you could fix one thing to grow faster, what would it be?"
*Why:* "I'm recording your own view first; later I'll check it against the numbers." Fields: CON-01. Do not argue with it.

**Q2.** Ask: "Do you have more customers asking than you can serve, or are you waiting for more to come?"
*Why:* "That tells me whether the problem is getting customers or serving them." Fields: CON-02, CON-03. From zero: "Do you have people waiting for launch (a list, preorders, followers)? How many?" Follow-up (capacity): "Have you turned work away, or delayed customers, in the last month? How many?" Local/service: "How far out are you booked?"

**Q3.** (Product models.) Ask: "Have you run out of anything customers wanted? Which items, sizes or colours, and how often? How long does it take to restock, and what is the smallest order?"
*Why:* "Stock-outs lose sales and make advertising wasteful." Fields: CON-04. Apparel follow-ups: "Which sizes sell out first? Do you know which size run you'd order again? Do you do drops with fixed quantities?" Skip for pure services (`not applicable`, reason).

**Q4.** Ask: "Roughly how many months could the business run on the cash you have if sales stayed as they are? Could you pay for a stock order, ads or a hire today?"
*Why:* "Cash decides how much we can risk, and I won't suggest spending that isn't there. An approximate range is fine." Fields: CON-05. Record as a range; `unknown` allowed.

**Q5.** Ask: "How many hours a week can you give to growing the business, apart from the work itself? What's piling up?"
*Why:* "My plans must fit your hours, or they won't happen." Fields: CON-06.

**Q6.** Ask: "Do you need any licence, insurance or approval to sell or work, and are there things you must not claim by law?"
*Why:* "I won't draft anything that breaks a rule. Rules vary by place and product, so I'll check official sources." Fields: CON-07. Apparel prompt: "Do you label fibre content, country of origin and care?" Local trade prompt: "Which licence and insurance, and are the numbers allowed to be published?" Follow-up: "Do you make any health, safety or environmental claims?"

**Q7.** Ask: "Has any account, ad or listing ever been blocked, restricted or warned?"
*Why:* "It affects which channels are safe to use." Fields: CON-08.

**Q8.** Ask: "Is this your full-time business, a side business, or a launch alongside a job? Any dates that matter, such as a season, a launch or a move?"
*Why:* "It sets the pace and the deadlines." Fields: CON-09.

**Q9.** Ask: "Is there anything I should never do, however good the reason?"
*Why:* "These go in as hard rules." Fields: CON-10. Record each as a candidate `rule` row; D6 makes them rows.

**Q10.** Ask: "Where do your customers live? Any in the EU, UK, California, Canada or other places with strict privacy law? Do you sell to children?"
*Why:* "Privacy and consent rules depend on where customers are. I'll check the official rules." Fields: CON-11. Skip if CUS-07 already answers; confirm only.

**Q11.** Ask: "How comfortable are you editing your site, using ad tools, or running things on a computer? What do you prefer I do for you?"
*Why:* "So I explain things at the right level and do the record-keeping myself." Fields: CON-12.

## Adaptive rules
- Do not decide the main constraint here. Collect evidence for all five even if the founder is sure.
- From zero: demand evidence is unmeasurable; record "not measurable until 30 days of traffic" with a re-check date, and use inventory, cash and attention evidence.
- If the founder cites two limits, record both, ask "if you could fix only one this quarter, which?" and record the answer as the belief.
- Regulated fields (food, cosmetics, health, finance, children's products): add a backlog row for an official-source compliance check in M05.

## Read-back
> Here is what I have recorded about what limits you. Correct anything wrong.
> - You think growth is limited most by: [CON-01].
> - Demand: [CON-02]. Capacity: [CON-03]. Stock: [CON-04]. Cash: [CON-05]. Your hours: [CON-06].
> - Legal and platform limits: [CON-07, CON-08]. Time horizon: [CON-09]. Privacy: [CON-11].
> - Never do: [CON-10]. Your comfort with tools: [CON-12].
> - Still unknown: [list].
> I'll check these against numbers before we decide the main constraint. Is that right so far?

On confirmation: `decision` row quoting the founder and naming the SHA.
