# Unit economics sheet

One row per SKU, service or plan. Save as CSV or a spreadsheet. Every input cell carries a status: `A` actual, `Q` supplier quote, `H` hypothesis. Computed cells are produced by the formula file, not typed.

| Field | SKU or service ID | Value | Status (A/Q/H) | Source and date |
|---|---|---|---|---|
| Retail price (founder-set, DEC) | | | | |
| Product or part cost | | | | |
| Inbound freight per unit | | | | |
| Duty per unit | | | | |
| Packaging per unit | | | | |
| Payment fee (percent x price + fixed) | | | | |
| Returns allowance per unit (rate x loss per return) | | | | |
| Platform or marketplace fee | | | | |
| Labour hours and travel hours (services) | | | | |
| Landed cost per unit (computed) | | | | script path |
| Contribution per unit (computed) | | | | script path |
| Margin % (computed) | | | | script path |
| Scarce-resource units used (inventory capital x days, or hours) | | | | |
| Contribution per unit of scarce resource (computed) | | | | |
| Margin floor | | | | |
| Passes floor? | | | | |

Reviewer recomputation (fresh context): matches? yes / no   Differences: ___   Date:
