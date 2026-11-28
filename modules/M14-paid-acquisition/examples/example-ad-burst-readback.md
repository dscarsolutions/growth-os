# Example: ad burst read-back for a service business

*Synthetic example.* Harbor Lane Plumbing (established local service) tests one search-ads burst after fixing call and form tracking.

Gate (capacity model): open leads 6 (limit 10), oldest lead 3 days (limit 7), free capacity days in the next 7 business days: 4 (minimum 3), nothing uninvoiced, no invoice overdue more than 14 days. Measurement: a test form lead and a test call each traced from ad click to the CRM record with source "paid search" (EV-0112, EV-0113); the conversion shows as recording in the platform.

Brief: 7 days, objective "booked paid job" imported from the CRM as an offline conversion, daily cap and total cap approved by the founder (DEC-0058). Keep rule: at least 3 booked paid jobs and contribution after ad cost above zero. Kill rule: 60% of the total cap spent with 0 booked jobs, or the conversion stops recording.

Read-back:

| Measure | Platform-reported | Own records |
|---|---|---|
| Clicks (context) | 212 | n/a |
| Calls over 60 seconds (context) | 19 | 17 |
| Booked paid jobs (deepest outcome) | 5 | 3 |
| Contribution after ad cost | n/a | above zero by a small margin |

Gap: platform 5, own 3. Likely reasons: the platform counted two leads that booked from an earlier non-ad contact (attribution window). Sample size is 3 jobs, so the result is `inconclusive` on profit but the keep rule (3 jobs, contribution above zero) is met.

Decision: keep: one more burst of the same cap, same rule. Label `LOCAL-OBSERVED`. No cap increase until an incrementality check (pause ads for one week in one service area and compare booked jobs) is briefed and read back. Own-records numbers decide, not the platform's.
