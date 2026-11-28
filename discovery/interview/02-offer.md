# Interview 02: Offer

**Purpose.** Record what is sold, at what price points, how it is delivered, what is promised, and what makes it different. Feeds the catalog truth file, claims, positioning and voice. Recording rules: `discovery/PROTOCOL.md` section 1.

**Home files.** `knowledge/offer-and-catalog-truth.md` (OFR-01 to OFR-10, OFR-14, OFR-16); `knowledge/positioning.md` (OFR-11, OFR-12); `knowledge/claims.md` (OFR-13, as candidates until M05 approves them); `knowledge/voice.md` (OFR-15).

## Find first (read-only)
Open the store or site catalog and count products or services; note categories, price range, shipping and returns pages, size charts, guarantees. Open marketplace listings, the map profile's services list and any price list. For SaaS: pricing page. Look up the three nearest competitors the founder will name (optional, after Q11). Present: "I counted [n] products between [low] and [high] and a returns page saying [x]. Right?"

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| OFR-01 | What you sell (list of products, services, plans) | The catalog truth file is the base of every public claim | `offer-and-catalog-truth.md` | Yes (site) |
| OFR-02 | Hero offer: what sells most, or is expected to | Decides where effort and proof go first | `offer-and-catalog-truth.md` | Partly (best-sellers page, orders) |
| OFR-03 | Catalog size and structure (count of products or services, variants) | Sets the size of the feed, listing and page-to-query work | `offer-and-catalog-truth.md` | Yes |
| OFR-04 | Price points (min, typical, max) and currency | Needed for margin, ad gates and claims; the founder sets prices | `offer-and-catalog-truth.md` | Yes (site) |
| OFR-05 | Who makes or delivers it (own, supplier, print-on-demand, dropship, own staff) | Delivery model decides inventory, claims (such as "made in") and risks | `offer-and-catalog-truth.md` | No |
| OFR-06 | Delivery terms: shipping zones, costs, times; or service hours, response, turnaround | Customers and messages must state the same terms | `offer-and-catalog-truth.md` | Yes (policy pages) |
| OFR-07 | Guarantee, returns, refunds, warranty | A claim risk and a main objection | `offer-and-catalog-truth.md` | Yes |
| OFR-08 | Sizing and fit (apparel): size range, size chart, fit notes, fit model measurements, grading | Fit is the main driver of apparel returns and objections | `offer-and-catalog-truth.md` | Partly (size chart) |
| OFR-09 | Materials, specifications and care (apparel: fabric, weight, origin, care label); for others: specs and inclusions | Truthful product claims and labelling | `offer-and-catalog-truth.md` | Partly |
| OFR-10 | Release cadence: always available, drops, seasonal collections; next release date | Drops need a different calendar, inventory and content plan | `offer-and-catalog-truth.md` | Partly |
| OFR-11 | Differentiators and proof for each | Positioning must rest on things that can be shown | `positioning.md` | Partly (site) |
| OFR-12 | Three competitors or alternatives the customer might choose | Seeds the competitor teardown (M17) | `positioning.md` | Partly (search) |
| OFR-13 | Claims the founder wants to make, and the evidence for each | Candidates for the claims file; unproven ones go to Never say until proven | `claims.md` | Partly (site) |
| OFR-14 | What you do not offer (services declined, products out of range, areas) | Prevents promising or promoting what is not offered | `offer-and-catalog-truth.md` | No |
| OFR-15 | Voice: three words for the tone, and words to avoid | Content and replies need one consistent voice | `voice.md` | Partly (site, posts) |
| OFR-16 | Seasonality and peak periods | Planning for stock, capacity and campaigns | `offer-and-catalog-truth.md` | Partly (search trends, order dates) |

## Questions

**Q1.** Ask: "What do you sell? List the main products, services or plans." (Show the found catalog first.)
*Why:* "I'll write one catalog truth file and everything public gets checked against it." Fields: OFR-01, OFR-03. Skip if found and confirmed.

**Q2.** Ask: "Which one do you expect to sell the most, or sells most today?"
*Why:* "That's where proof and effort go first." Fields: OFR-02.

**Q3.** Ask: "What are the lowest, usual and highest prices, and in which currency?"
*Why:* "Margins and ad limits depend on it. I won't change prices; you set them." Fields: OFR-04. Skip if the prices are on the site and the founder confirms.
- *Branch service and professional:* "Do you quote per job, per hour, or fixed packages? What is the usual job size?"
- *Branch SaaS:* "Which plans, monthly or annual, and is there a free tier or trial?"
- *Branch B2B:* "Is pricing public, quoted, or tiered by volume?"

**Q4.** Ask: "Who makes or delivers it? For example you, a supplier, a print-on-demand partner, or your team?"
*Why:* "It decides stock, quality control and what you can truthfully say about origin." Fields: OFR-05.
- *Branch e-commerce:* "Do you hold stock, take pre-orders, make to order, or does a partner ship for you?"
- *Branch apparel:* "Who cuts and sews, in which country, and what is the minimum order per style and size?"

**Q5.** Ask: "How does delivery work: where do you ship or serve, how long does it take, what does it cost?"
*Why:* "Customers and messages must say the same thing." Fields: OFR-06. Skip when policy pages were found and confirmed.
- *Branch local and service-area:* "What hours do you work, how fast do you respond, and do you take emergencies?"

**Q6.** Ask: "What happens if a customer isn't happy? Returns, refunds, warranty, re-work?"
*Why:* "It is one of the biggest claims and a main buying objection." Fields: OFR-07.
- *Branch e-commerce and apparel:* "Who pays return shipping? Within how many days? Do you accept exchanges, and what condition must items be in?"

**Q7.** (Apparel only.) Ask: "What sizes do you make, and do you have a size chart with measurements? How does a size run: true to size, relaxed, snug?"
*Why:* "Fit is the largest cause of returns and questions in clothing, so I'll record it exactly and never describe fit loosely." Fields: OFR-08. Follow-ups: "Which size and height is the fit model?" "Do you publish garment measurements or body measurements?" "Are sizes unisex, women's, men's?" Skip for other models: `not applicable`, reason "not apparel".

**Q8.** Ask: "What are the products made of, and how should they be cared for?" (For non-apparel: "What exactly is included, and what are the specifications?")
*Why:* "Material and origin claims are checked by regulators and by marketplaces, so they must be exact." Fields: OFR-09. Follow-up (apparel): "Do you have fibre content, country-of-origin and care labels on the garment?"

**Q9.** Ask: "Is everything always available, or do you release in drops or seasons? When is the next one?"
*Why:* "Drops need a calendar for stock, content and customer waiting lists." Fields: OFR-10. Follow-ups (drops): "How many units per size per drop? What happens to unsold stock? Do you do pre-orders or waitlists?"

**Q10.** Ask: "What makes people choose you over other options, and what could you show to prove it?"
*Why:* "I only use differences that can be backed with something real." Fields: OFR-11. Follow-up: "For each, what proof exists today: photos, reviews, certificates, numbers?"

**Q11.** Ask: "Who else might a customer consider instead of you? Name up to three."
*Why:* "I'll study them later, read-only." Fields: OFR-12.

**Q12.** Ask: "Which claims do you want to make in your marketing, for example 'sustainable', 'handmade', 'fastest', 'licensed'? What proves each?"
*Why:* "I'll only publish claims you approve and that have evidence. Others wait until there is proof." Fields: OFR-13. For each claim without proof: record under claims candidates with status "no evidence yet" and add the term to `## Never say` until proven.

**Q13.** Ask: "Is there anything you do not offer that people sometimes ask for?"
*Why:* "So we never promise or promote it." Fields: OFR-14.

**Q14.** Ask: "If your brand were a person talking to a customer, how would they sound, in three words? Any words you hate?"
*Why:* "It keeps every reply and post in one voice." Fields: OFR-15. Skip if three brand words (IDN-11) already answer it; confirm them.

**Q15.** Ask: "When is your busy time of year, and your quiet time?"
*Why:* "I'll plan stock, capacity and campaigns around it." Fields: OFR-16. Branch apparel: "Which seasons or holidays drive sales?"

## Adaptive rules
- From zero: Q3 asks "planned prices"; Q2 asks "what do you expect to sell most, and why?"; Q6 and Q9 are plans.
- If the founder has no policies written, record `unknown` with fix date, and add a backlog row (policies must exist before launch).
- If a marketplace restricts a claim, note it in the claims candidate row (M05, M13).

## Read-back
> Here is what I have recorded about what you sell. Correct anything wrong.
> - Catalog: [OFR-01, OFR-03]; best seller: [OFR-02]; prices [OFR-04].
> - Made or delivered by: [OFR-05]; delivery: [OFR-06]; returns and guarantee: [OFR-07].
> - (Apparel) Sizes and fit: [OFR-08]; materials and care: [OFR-09]; releases: [OFR-10].
> - What sets you apart, with proof: [OFR-11]; alternatives: [OFR-12].
> - Claims you want, and which are proven: [OFR-13]. Not offered: [OFR-14].
> - Voice: [OFR-15]. Busy times: [OFR-16].
> - Still unknown: [list].
> Is that right?

On confirmation: `decision` row quoting the founder and naming the SHA.
