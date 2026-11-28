# Response-time target and weekly reading (M10-R12)

## Targets (founder approves; the values below are starting suggestions, not evidence)
| Channel | Business hours covered | First-reply target | High-intent target (form, checkout help, buying question) | Owner |
|---|---|---|---|---|
| Instagram DMs | | 24 hours | 4 business hours | |
| Email / contact form | | 1 business day | 4 business hours | |
| Facebook Messenger | | 24 hours | 4 business hours | |
| Chat / SMS | | 4 business hours | 1 business hour | |

Rule: a target that cannot be met with the available capacity is changed in writing, not ignored (M10-R12).

## Measurement
- Time to first reply = timestamp of the first human or approved-library reply minus timestamp of the first message in the thread. Automatic first-message replies do not count.
- Count only business hours when the target says so.
- Source: inbox export. If no export exists, record `not-measured` and the fix date.

## Weekly reading (append to `metrics/readings.csv`)
`date,metric,value,source,note`
`YYYY-MM-DD,median_first_reply_hours_instagram,3.5,inbox export,n=42`
`YYYY-MM-DD,share_within_target_email,0.88,inbox export,n=60`
`YYYY-MM-DD,oldest_unanswered_hours,not-measured,no export from platform,fix by YYYY-MM-DD`

## Backlog rule
If the count of high-intent contacts waiting beyond target rises two weeks in a row, write a capacity decision card: add hours, narrow the offer, pause acquisition of that kind, or change the target. Do not write another priority list.
