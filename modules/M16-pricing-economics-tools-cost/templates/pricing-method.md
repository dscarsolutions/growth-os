# Pricing method (`knowledge/pricing-method.md`)

```
Approved by: DEC-xxxx (content hash ___)     Last reviewed (UTC):

1. PRICE AUTHORITY
   Only the founder sets prices, discounts, offers and fees. The AI never quotes, publishes or changes one.
   Exceptions the founder has approved (each with DEC id and expiry): none | list

2. SCARCE RESOURCE (M15-R02)
   inventory capital | hours including travel | engineering and support hours | other: ___

3. COST COMPONENTS (landed basis) - tick those that apply and name the source for each
   [ ] product or part cost        [ ] non-recoverable tax        [ ] inbound freight
   [ ] duty                        [ ] packaging                  [ ] payment fee (percent + fixed)
   [ ] returns allowance (rate and resale share)       [ ] marketplace or platform fee
   [ ] labour hours and travel hours at the internal rate       [ ] other: ___

4. FORMULAS (a script or sheet formula the founder can inspect; file path: ___ )
   Landed cost = ...
   Floor price = landed cost / (1 - margin floor)        (products)
   Floor price = parts at landed cost + (on-site hours + travel hours) x internal rate, never below the minimum visit    (services)
   Contribution per unit of scarce resource = ...

5. FLOORS
   Margin floor for products: ___ %      Internal hourly floor (never shown to customers): ___      Minimum visit or order: ___

6. DISCOUNT AND PROMOTION RULES
   Maximum discount without a decision row: ___    "Was" prices allowed only if the item was really sold at that price (M16-R10)

7. QUOTING RULES
   - No quote until the plan is stable (work or product defined, costs known).
   - Any worst-case contingency stays internal; customer documents carry no speculative contingency line.
   - Customer documents: plain item names, one clear total (one labour line for services, no hours, no part numbers).

8. DATA RULES
   - Every input is marked actual | supplier quote | hypothesis, with its source and date.
   - Missing input: write not-measured with a fix date. No silent estimates.
   - Totals are computed by script or formula, then recomputed by a reviewer in a fresh context.

9. CHANGE RULE
   A price change goes through a change brief (M04) with a baseline, window, pass rule and rollback.
```
