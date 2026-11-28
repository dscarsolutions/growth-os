# Offer and catalog truth

> Instance path: `knowledge/offer-and-catalog-truth.md`. The one home for what the business sells: items, variants, prices shown, availability, policies. Product pages, listings, schema, ads and replies are generated from or checked against this file. A product page, a feed and a reply must never state something this file does not.

**Rules for every row.** One home per fact. Each fact carries Source and Date and is marked `founder-stated` or `verified` (verified = checked against the live platform, a supplier document or an export; artefact in `evidence/`). Prices are never retyped elsewhere: link to the row. Unknown stays blank with `unknown, ask by YYYY-MM-DD`. Changes append a dated row; old rows become `superseded`.

Approved by the founder: DEC-xxxx (version: <SHA or hash>)

## What we sell (one line per offer)
| Offer ID | Name | Type (product, service, subscription, package, digital) | Who it is for | Status (live, planned, retired) | Marking | Source | Date |
|---|---|---|---|---|---|---|---|

## Catalog (products with variants) or service list (services with scope)
| SKU or service ID | Name | Variants (size, colour, tier) | Price shown | Currency | Tax shown (incl./excl.) | Cost (private, for M16 only) | Marking | Source | Date |
|---|---|---|---|---|---|---|---|---|---|

## Availability
| SKU or service ID | Stock or capacity | Lead time | Made to order? | Source (system, export) | Checked on |
|---|---|---|---|---|---|
Rule: never advertise what is not available. When stock or capacity is `0`, the page and ads say so or are paused.

## Sizing, specs and materials (as needed by the model)
| SKU | Spec field (size chart, fabric, care, dimensions, ingredients, features) | Value | Marking | Source | Date |
|---|---|---|---|---|---|

## Policies (words must match the live policy pages)
| Policy | Exact terms | URL where published | Marking | Source | Date |
|---|---|---|---|---|---|
| Shipping (zones, cost, times, carriers) | | | | | |
| Returns and exchanges (window, condition, who pays) | | | | | |
| Refunds | | | | | |
| Cancellations (services, subscriptions) | | | | | |
| Warranty or guarantee | | | | | |
| Payment methods | | | | | |
| Privacy and data use | | | | | |

## Quote and booking rules (service models)
| Item | Rule | Marking | Source | Date |
|---|---|---|---|---|
| How a price is quoted | | | | |
| Minimum job or order | | | | |
| Booking lead time and cancellation terms | | | | |
| What is excluded | | | | |

## Not offered (the AI must decline or redirect)
-

## Open questions
| Question | Ask by | Answer |
|---|---|---|
