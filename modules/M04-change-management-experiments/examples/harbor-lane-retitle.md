# Example — Harbor Lane Plumbing: retitle with a kept-query list

*Synthetic example.* Harbor Lane Plumbing (`harborlane.example.com`, phone 555-0142) is an established local service business. Search traffic is low: about 120 clicks a month site-wide.

## Reason
The water-heater page title is "Services | Harbor Lane Plumbing". The search export shows the page already gets impressions for "water heater repair" (340 in 90 days, 14 clicks) and "tankless water heater install" (95 impressions, 3 clicks). A new title with those terms might lift clicks.

## Retitle checklist (excerpt)
| Query | Impressions (90 d) | Clicks | Avg position | Keep? |
|---|---|---|---|---|
| water heater repair | 340 | 14 | 8.2 | yes |
| tankless water heater install | 95 | 3 | 11.6 | yes |
| water heater replacement cost | 60 | 0 | 14.0 | yes (top 5 by impressions) |
| emergency plumber | 41 | 2 | 19.3 | no: belongs to another page; reason written |

The proposed title keeps "water heater repair" and "tankless water heater install".

## Cannibalisation check
"water heater repair" also gets impressions on the blog post "Signs your water heater is failing" (88 impressions, position 15). One owner page: the service page. Internal links from the blog post point to the service page with the anchor "water heater repair". This is a separate brief (CHG-0007) that starts after CHG-0006 closes (one change per page per window; the blog page and the service page feed the same query, so they are staggered).

## Brief (excerpt)
```
id: CHG-0006
asset: https://harborlane.example.com/services/water-heaters
metric: clicks on the kept queries from the search export (28-day window)
baseline: 17 clicks · search export evidence/artefacts/20270501-search-pages.csv · 2027-02-01 to 2027-04-30 (90 days, about 5.3 clicks per 28 days)
expected_effect: estimate: 7 to 12 clicks per 28 days on the kept queries
window_start: 2027-05-06
window_end: 2027-06-17
pass_rule: kept queries get at least 9 clicks in 28 days and no kept query loses more than 3 positions
fail_rule: fewer than 5 clicks in 28 days or any kept query loses more than 5 positions
```
The window runs 6 weeks: indexing request on 2027-05-06, 2 weeks to recrawl and data lag, then 28 days. At this traffic level a result is likely to be `inconclusive`; the brief says so.

## Read-back
28 days after recrawl: 11 clicks on the kept queries; "water heater repair" moved from 8.2 to 7.1; "tankless water heater install" from 11.6 to 12.4 (down 0.8, within the noise floor). Pass rule met (11 is at least 9; no loss over 3 positions). The outcome count is low (11 clicks), so the AI sets `LOCAL-OBSERVED`, not `LOCAL-PROVEN`. The `[HYP]` retitle precaution rule gets `[LOCAL-OBSERVED]` beside it.

## What this shows
- The kept-query list is written before the change, from an export.
- Two changes on queries shared by two pages were staggered.
- Low traffic leads to a cautious label.
