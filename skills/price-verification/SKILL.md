---
name: price-verification
description: Use before showing or changing a price, running a promotion or comparing with competitors. Verifies the price from the source of record, checks margin, and never lets the AI compute money by hand.
module: M16
label: D-IMPLEMENTED
---
# Price verification

## When to use
- Publishing, changing or quoting a price, discount, bundle, shipping fee or competitor comparison; checking a marketplace price box.

## Inputs
- Unit economics file: cost, fees, shipping, tax, target margin.
- The price source of record (store admin export, price list).
- Competitor price evidence with date and URL.

## Steps
1. Take the current price from the system of record by export or API, not from memory or a page cache. **Why:** two surfaces often disagree.
2. Compute amounts with a tool (spreadsheet, script or calculator that prints its inputs), in integer cents, and save the output. The AI never does money arithmetic in its head. **Why:** language models make arithmetic errors and nobody can audit a mental sum.
3. Calculate margin after all costs and fees at the proposed price; compare with the floor in the pricing method. **Why:** a price below the floor loses money on every sale.
4. For competitor comparison, record who, when, URL, product match (same item and condition) and shipping. **Why:** a match on a different product is not a comparison.
5. For marketplace price boxes or lowest-price badges, verify that the winning offer is the same item, condition, seller type and shipping before reacting. **Why:** reacting to a false match cuts margin for nothing.
6. Check consistency across site, marketplace, ads and email. **Why:** a mismatch breaks trust and platform rules.
7. Send price changes through a change brief and approval. **Why:** price is an authority-matrix item.
8. Log the verified price with its source and timestamp in the evidence ledger. **Why:** a later dispute needs the proof.

## Pitfalls
- Rounding in a different place than the platform.
- Forgetting tax, returns allowance or payment fees.
- Comparison to a promotional price that ended.
- Quoting a price the founder has not approved.

## Checks before done or sending
- [ ] Price read from the system of record.
- [ ] Arithmetic done by a tool, output saved.
- [ ] Margin at or above the floor.
- [ ] Competitor entries have URL, date, matched product.
- [ ] Approval row exists.

## Scope limits
- Verifies and computes. Does not set strategy; the pricing method does.

## Output
A price sheet: item, current price, proposed price, cost stack, margin, source and timestamp, verdict.
