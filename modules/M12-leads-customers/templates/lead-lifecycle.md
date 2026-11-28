# Lead lifecycle, entry points and close reasons (M12-R01, M12-R07)

## States
| State | Meaning | Enters when | Leaves when |
|---|---|---|---|
| open | A person or company asked, or was found, and no booking, order or deal exists | A form, DM, call, checkout abandonment, wholesale inquiry or manual capture | Converted or closed |
| converted | A booking, paid order or signed deal exists | The first booking, paid order or signed deal; this is the only event that creates a customer | Terminal (the customer record carries on) |
| closed | The business will not pursue it | One close reason chosen | Reopened (restores the lead to the top with its forms) |

Sub-status on open leads (derived from facts, shown with the reason; see triage rules): `needs follow-up`, `form in`, `ready to book or quote`, `waiting on customer`, `older (30+ days, no signal)`, `snoozed`.

## Close reasons (fixed list) and coarse mapping for reports
| Detailed reason | Coarse reason |
|---|---|
| Not interested | lost |
| No response | no response |
| Outside scope or service area | not a fit |
| Duplicate | invalid |
| Entered in error | invalid |
For e-commerce add: price (lost), size or stock (lost), shipping cost or time (lost). Closing removes the lead from every count and queue and ends its reminders. Reopening restores it. Both write an audit row (who, when, reason).

## Rule: what creates a customer
Booking created, order paid, or deal signed. Not: a call, a DM, a form, an abandoned checkout, a newsletter signup.

## Entry points (fill; every row must have a monthly synthetic test, see form-test-log)
| Entry point | Where it lands | Source recorded as | Idempotent id from | Last test (UTC) | Result |
|---|---|---|---|---|---|
| Website contact form | | | | | |
| Wholesale or partner form | | | | | |
| Newsletter signup | | | | | |
| Returns or exchange form | | | | | |
| Checkout (paid order) | | | | | |
| Abandoned checkout | | | | | |
| Instagram or Facebook DM | | | | | |
| Marketplace message | | | | | |
| Phone call or missed call | | | | | |
| Manual capture (new lead button) | | | | | |

## Capture rules
- Same phone or email as an open lead: update that lead, do not create another.
- Save with an idempotency key; a double tap creates one record.
- No phone number or email in a URL.
- Suggestions from pasted notes quote the exact words used and are never pre-selected; no automatic prices, dates, names or diagnoses.
