# Pricing method

> Instance path: `knowledge/pricing-method.md`. The one home for how prices are set, checked and changed. It holds the method and the verification routine; the actual price list for the catalog lives in `offer-and-catalog-truth.md` (one home per fact). A price shown anywhere must equal the price there, verified against the live checkout or quote.

**Rules.** Each row: Source, Date, `founder-stated` or `verified` (verified = invoice, supplier quote, platform fee page, or export in `evidence/`). Unknown costs stay blank with `unknown, ask by YYYY-MM-DD`. A price change is a public change: it needs a change brief and an approval (`procedures/publish-approval.md`).

Approved by the founder: DEC-xxxx

## Costs that set the floor
| Cost | Amount or formula | Per unit / per job / per month | Marking | Source | Date |
|---|---|---|---|---|---|
| Product cost or direct labour | | | | | |
| Packaging and shipping to customer | | | | | |
| Platform and payment fees (percent plus fixed) | | | | | |
| Returns and refunds allowance | | | | | |
| Tools and software per unit | | | | | |
| Customer acquisition cost target | | | | | |
| Overhead share | | | | | |

## Price-setting method (choose one and write the steps)
- Method: <cost-plus with target margin | value-based | market-anchored | tiered | hourly | per-job quote | subscription tiers>
- Target gross margin (floor): <percent> · Minimum price formula: <formula using the rows above>
- How to quote or price a new item, in numbered steps: <steps>
- Discount rules (who may discount, how much, how it is shown, legal limits on "was" prices): <rules>. Reference-price and discount-claim rules vary by region; record the official source. `[EXT]` **Verify by:** 2027-05-31

## Verification routine
- Check every shown price against the live source (checkout, quote tool, marketplace listing) after each release and in the weekly review.
- Tolerance: none. A mismatch is a finding; fix the page, then log the cause.
- Record each check in `evidence/` (`live-check`).

## Price change log (append only)
| Date | Item | Old | New | Reason | Brief (CHG) | Approval (DEC) |
|---|---|---|---|---|---|---|

## Unit economics snapshot (update monthly)
| Month | Orders or jobs | Average order or job value | Gross margin | Acquisition cost per customer | Source |
|---|---|---|---|---|---|
