# Message flow spec: caps, quiet hours, sunset (M10-R09, M10-R10, M10-R11, M10-R16)

Fill one block per flow. Reference implementation capability: [RI08](../../../reference-implementations/RI08-message-caps-quiet-hours/SPEC.md). All numbers marked (start) are starting values for the founder to confirm, not evidence; change them only through a change brief.

## Global rules (apply to every flow and every sender)
| Rule | Value |
|---|---|
| Quiet hours for marketing email and all SMS | Recipient-local 21:00 to 08:00; queue until 08:00 (start) |
| Quiet hours for transactional email | None |
| Quiet hours for transactional SMS | Same as above, except a delivery-today or time-critical notice |
| Time zone source | Shipping address, then phone area code, then account setting; if unknown, use the business time zone and send between 10:00 and 17:00 |
| Max unanswered nudges per contact per sequence | 2 (M10-R10) |
| Same-kind repeat quiet period | 3 days (M10-R09) |
| Marketing frequency cap per contact, all flows combined | 3 marketing emails per week and 1 marketing SMS per week (start) |
| Priority when caps collide | transactional > post-purchase > cart > back-in-stock > winback > broadcast; the lower-priority message is dropped, not delayed past its stop condition |
| Sunset | 30 days with no signal (open, click, reply, purchase) moves the contact to "Older"; never deleted (M10-R11) |
| Opt-out | STOP, unsubscribe or any clear opt-out wording suppresses the contact from all marketing flows at once |
| Contacts marked no-texts | Refused by the send function |
| Provider status | Record "sent" or "delivered" only from provider reports (M10-R09) |
| Retry | Retries are claim-based and never blind-resend |

## Flow block (copy per flow)
| Field | Value |
|---|---|
| Flow name | |
| Registry id (AUTO-xxx) | |
| Trigger | |
| Audience and consent required | |
| Channel(s) | |
| Delay(s) | |
| Max messages | |
| Quiet hours override (if any, with reason) | |
| Suppress when | purchase, open complaint, reply, unsubscribe, opted out, no-texts flag, cap reached |
| Stop conditions | |
| Sunset rule | |
| Copy file and approved version (hash) | |
| Metric, window, pass rule (change brief id) | |
| Off switch | |
| Owner | |

## Test cases to run before launch (record as a test report)
1. Contact in a time zone where it is 22:00: message is queued, not sent.
2. Contact with 2 unanswered nudges: no third message.
3. Contact who replied after nudge 1: sequence stops.
4. Contact who sent STOP: absent from every flow, including other flows.
5. Contact marked no-texts: SMS refused, email unaffected.
6. Contact already at the weekly marketing cap: lower-priority message dropped.
7. Message with an unfilled placeholder: not sent.
8. Purchase after message 1 of the cart flow: message 2 not sent.
