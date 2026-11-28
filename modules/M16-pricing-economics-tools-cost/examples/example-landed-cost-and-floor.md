# Example: landed cost and price floor for a product, and a quote for a service job

*Synthetic example.*

## Kestrel Apparel: linen shirt

| Field | Value | Status | Source |
|---|---|---|---|
| Product cost | 9.40 | Q | supplier quote Q-0007 |
| Inbound freight per unit | 1.90 | Q | freight forwarder invoice draft |
| Duty per unit | 1.10 | A | official tariff schedule line, rate recorded with date |
| Packaging | 0.70 | A | packaging supplier invoice |
| Payment fee | 1.30 | A | provider fee page applied to the founder's price |
| Returns allowance | 0.90 | H | 7% return rate assumed; replace at 90 days |
| Landed cost (computed by script `landed.mjs`) | 15.30 | | script output |
| Margin floor | 55% | | pricing method |
| Floor price = 15.30 / (1 - 0.55) | 34.00 | | script output |
| Founder-set retail price | 39.00 | | DEC-0030 |
| Contribution per unit at retail (computed) | 23.70 | | 39.00 - 15.30 |
| Margin % (computed) | 60.8% | | 23.70 / 39.00 |

Reviewer (fresh context) recomputed: landed 15.30, floor 34.00, contribution 23.70: match. After the first 90 days, the actual return rate was 11%: the allowance becomes 1.40, landed cost 15.80, floor 35.11; contribution at 39.00 is 23.20. The founder keeps the price (DEC-0044).

## Harbor Lane Plumbing: a one-off job

- Stable plan? The fault is confirmed by a camera inspection and the part is identified: yes.
- Floor (internal, never shown): parts at landed cost 142.00 plus (2.5 on-site hours + 0.8 travel hours) x the internal floor rate; not below the minimum visit.
- Worst-case contingency (internal only): a second visit if the part is wrong.
- Customer estimate: "Replace pressure valve (part and fitting)" and one labour line with one total. No hours, no part numbers, no contingency line.
- The AI computes the floor with the sheet formula and gives the founder the number and the inputs. The founder sets the quote and sends it. The AI sends nothing.
