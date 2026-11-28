# Path-test record

Save as `evidence/artefacts/pathtest-<route>-<date>.md` and cite it in an EV row. One record per route per test.

- **Route:** <checkout | form | call | text | message or DM | email | marketplace order>
- **Date and time started (UTC):** <timestamp>
- **Tester (not the builder if possible):** <session or person>
- **Environment:** live site (required)
- **Tagged link used:** `<url with utm_source=path-test&utm_medium=path-test&utm_campaign=<date>>`
- **Device and browser:** <value>
- **Consent choice made during the test:** <accepted | declined | n/a>

## Hops (record a timestamp UTC for each)
| # | Hop | Expected | Observed | Timestamp | Pass |
|---|---|---|---|---|---|
| 1 | Link opens the right page | Page loads, tags kept | | | |
| 2 | Event for the action appears in the platform's debug view | One event, correct name, no personal data | | | |
| 3 | Visitor completes the action (order placed, form sent, call connected, message sent) | Success shown to the visitor | | | |
| 4 | Record created (order, lead, call log, thread) | Exactly one record | | | |
| 5 | Source captured automatically on the record (verified_source, channel) | `path-test` source present, first touch stored on the customer or lead | | | |
| 6 | Visitor receives confirmation | Email, text or on-screen | | | |
| 7 | Business is notified | Notification received by the owner role | | | |
| 8 | Conversion event or purchase event deduplicated | Same ID counted once | | | |

- **Source captured automatically:** <yes | no>
- **Overall result:** <PASS (all hops) | FAIL (hop #)>
- **Failure detail and fix:** <text>
- **Test record cleaned up (order cancelled, lead flagged `test`, excluded from reports):** <yes | no>
- **Next test due (within 30 days or after any change to this route):** <date>
