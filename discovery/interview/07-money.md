# Interview 07: Money

**Purpose.** Record revenue range, unit economics, costs, budget and how prices are set, so marketing, ad and tool decisions fit the money that exists. The founder sets every price; the AI never invents a figure. Figures are ranges the founder states; nothing is estimated by the AI. Recording rules: `discovery/PROTOCOL.md` section 1.

**Home files.** `knowledge/discovery/07-money.md` (MON-01 to MON-06, MON-08 to MON-13); `knowledge/pricing-method.md` (MON-07).

## Find first (read-only)
Read published prices and any public fee pages; read marketplace fee pages for the channels in CHN-05; read the payment provider's public fee page for the checkout provider in OPR-07; if the founder grants it, read an export of last-12-month orders or invoices (totals only). Do not open accounting or bank accounts. Say: "The payment provider publishes [fee] per order. Does that match what you see?"

## Required fields

| ID | Field | Why we ask | Stored in | AI can find first? |
|---|---|---|---|---|
| MON-01 | Revenue: last 12 months or per month, as a range; or "pre-launch" | Sizes the plan and the ad gate | `07-money.md` | Partly (export) |
| MON-02 | Gross margin per product or job, if known | Decides which items to promote | `07-money.md` | No |
| MON-03 | Unit costs: landed cost per unit (product, freight, duty, packaging) or cost per job (labour, materials, travel) | Margin truth; ad limits | `07-money.md` | No |
| MON-04 | Fixed monthly costs: tools, rent, subscriptions, insurance | Break-even and the cost watch | `07-money.md` | No |
| MON-05 | Monthly marketing budget and past spend | Sets spend limits | `07-money.md` | Partly (ad accounts) |
| MON-06 | Cash position and runway, as a range | Risk limit | `07-money.md` | No |
| MON-07 | How prices are set, who decides, floors | Method file | `pricing-method.md` | Partly |
| MON-08 | Payment methods and fees; payout schedule | Cost driver; checkout design | `07-money.md` | Yes (fee pages) |
| MON-09 | Tax and bookkeeping: who handles them; sales tax or VAT scope | Prices and messages must be right; not tax advice | `07-money.md` | No |
| MON-10 | Financing: loans, preorders, inventory financed, investors | Cash and risk | `07-money.md` | No |
| MON-11 | Paid tools and AI plans: name, monthly cost, who uses | Starts the tool value tests and cost watch | `07-money.md` | Partly (D2) |
| MON-12 | Break-even view: orders or jobs per month to cover costs | Sets the minimum viable volume | `07-money.md` | No |
| MON-13 | A good month: what revenue or volume would feel like a win | Aligns goals | `07-money.md` | No |

## Questions

**Q1.** Ask: "Roughly how much revenue did the business make over the last twelve months, or per month at the moment? A range is fine. If you haven't launched, just say so."
*Why:* "It sizes what's sensible to do, and I only use the range you give." Fields: MON-01. From zero: record "pre-launch" and ask "what do you hope the first three months bring?" as `planned`.

**Q2.** Ask: "Do you know what you earn per sale or per job after the direct costs? Which items or jobs pay best and which barely pay?"
*Why:* "Promoting a low-margin item is a quiet way to lose money." Fields: MON-02. Skip the detail if MON-03 will answer it.

**Q3.** Ask: "What does one unit or one job cost you? For product: the item, shipping to you, duty, packaging. For jobs: labour, materials, travel."
*Why:* "Ad budgets and discounts must stay under it. I will never compute your final prices; I'll use your figures." Fields: MON-03. Apparel follow-ups: "Cost per garment at your production quantity? Freight and duty per unit? Packaging? Return cost? Expected percentage of items returned?" From zero: use supplier quotes the founder states.

**Q4.** Ask: "What do you pay every month: tools, rent, subscriptions, insurance, a bookkeeper?"
*Why:* "That's the base the business has to cover, and subscriptions are where waste hides." Fields: MON-04.

**Q5.** Ask: "How much do you spend or could spend on marketing each month, and what have you spent before?"
*Why:* "It sets the spend limit I'll work within. I will not spend without your approval." Fields: MON-05. A budget of zero is valid.

**Q6.** Ask: "Roughly how many months of costs does the business have in cash? Any money you would not put at risk?"
*Why:* "It sets how risky the plan can be." Fields: MON-06.

**Q7.** Ask: "How do you set prices today, and who decides? Is there a minimum you won't go below?"
*Why:* "I'll write the method down so every price check uses it." Fields: MON-07. Branches: apparel "Do you price by cost multiple, competitor, or feel? Do you discount, and when?"; service "Hourly, per job, packages, call-out fee? Different price for emergencies?"

**Q8.** Ask: "How do customers pay, and what does each method cost? When do you get paid out?"
*Why:* "Fees and payout timing affect cash, and checkout should stay easy." Fields: MON-08. Skip when fee pages were found: confirm.

**Q9.** Ask: "Who handles taxes and bookkeeping? Do you charge sales tax or VAT, and where?"
*Why:* "Messages and prices must be right. I won't give tax advice; I just need to know who does." Fields: MON-09.

**Q10.** Ask: "Is any of the business funded by a loan, investor, or customer pre-payments?"
*Why:* "It affects cash risk and timing." Fields: MON-10. Skip if not relevant: `not applicable`.

**Q11.** Ask: "Which paid tools or AI plans do you use, and what does each cost?"
*Why:* "Each paid tool has to earn its keep, and I'll test that." Fields: MON-11.

**Q12.** Ask: "How many orders or jobs a month would you need just to cover your costs?"
*Why:* "That's the minimum we have to reach." Fields: MON-12. If unknown, record `unknown`, fix by D3; the AI computes it from MON-03 and MON-04 only after the founder confirms the inputs (never in free text; show the arithmetic).

**Q13.** Ask: "What would a really good month look like for you, in money or in volume?"
*Why:* "So we aim at something you care about." Fields: MON-13.

## Adaptive rules
- Never ask for bank details, account numbers or tax IDs. Never open financial accounts.
- If the founder prefers not to share revenue, record `not applicable`, reason "founder declined". The plan then uses volume figures instead.
- From zero: MON-01, MON-02, MON-06 are plans or `not applicable`.
- The AI never computes final customer prices or margins in free text. Arithmetic is shown step by step and confirmed.

## Read-back
> Here is what I have recorded about the money side. Correct anything wrong.
> - Revenue: [MON-01]. Margin and unit costs: [MON-02, MON-03]. Fixed costs: [MON-04].
> - Marketing budget: [MON-05]. Cash: [MON-06]. Financing: [MON-10].
> - How you set prices: [MON-07]. Payments and fees: [MON-08]. Taxes handled by: [MON-09].
> - Paid tools: [MON-11]. Break-even: [MON-12]. A good month: [MON-13].
> - Still unknown: [list].
> Is that right?

On confirmation: `decision` row quoting the founder and naming the SHA.
