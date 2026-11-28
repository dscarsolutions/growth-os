# Example: marketplace readiness and listing queue

*Synthetic example.* Kestrel Apparel opens one marketplace after its own store has 8 weeks of sales.

Readiness (M13-R10), day 0:

| Check | State |
|---|---|
| Seller policy read, version date recorded | done |
| Payout method set and verified | NOT DONE: bank verification pending |
| Analytics readable | done: sample export saved |
| Standing permission and registry row | done: AUTO-004, publish and revise only |

Gate result: the payout row is not done, so publishing is blocked. The AI records `payout: not-ready` in `metrics/readings.csv` and tells the founder in one line: "Marketplace is blocked until the payout account is verified. Nothing is listed."

Day 6: payout verified. The AI publishes listing 1 only after the truth gate:

| Claim | Source | Result |
|---|---|---|
| 100% linen | supplier spec sheet line 4 | supported |
| Runs one size large | own fit test record FT-02 | supported |
| Machine wash cold | care label photo CL-11 | supported |
| "Made in Portugal" | supplier spec: "assembled in Portugal, fabric woven elsewhere" | UNSUPPORTED: replaced with "Assembled in Portugal" |

Photo check: the colour in photo 3 is "sand"; the SKU is "stone". Photo replaced. Verdict after fixes: PASS. The founder sets the price. One listing per variant family: "Linen shirt, stone, sizes S–XL" is one listing; "Linen shirt, sand" is a separate queued row.

Week 4 read: 5 listings live, 410 views, 3 orders, 1 payout received. Scale rule met: cadence raised from 1 a day to 2 a day. Listings with views but no orders after 4 weeks go to review, not to duplication.
