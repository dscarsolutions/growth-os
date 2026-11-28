# Review ask log (M11-R03)

Fill every week. Rates: send rate = asks sent ÷ eligible; response rate = reviews received ÷ asks sent; review rate = reviews received ÷ eligible. Unreadable value: `not-measured (reason; fix by date)`, never 0.

| Week ending (UTC) | Platform | Eligible orders or jobs | Asks sent | Delayed (complaint open) | Not sent (reason) | Reviews received | Platform count | Rating | Send rate | Response rate | Review rate | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

Per-order check (keep as an export, not in prose): order or job id, ask sent at, channel, review seen? (matched when the platform shows the reviewer name or order token).

Competitor benchmark (quarterly)
| Date | Competitor | Platform | Review count | Rating | Source |
|---|---|---|---|---|---|

Metric lines for `metrics/readings.csv`:
`YYYY-MM-DD,review_asks_sent,<n>,<tool log>,week`
`YYYY-MM-DD,review_count_<platform>,<n>,<platform page>,`
