# Obligations queue (M12-R06)

The queue sits above leads. Sweep every business day. Counts are counts of the underlying query.

## Priority order
1. **Paid but unfulfilled** (service: paid diagnostic, deposit or invoice with no estimate, appointment or follow-up; e-commerce: paid order past its promise window, pre-order with no update, return received with no refund, replacement not sent).
2. **Promised and overdue** (a callback, quote, reply or refund the business promised).
3. **Customer waiting on a reply or decision** (open complaint, return approval, wholesale answer).
4. **High-intent leads** (form in, checkout help, buying question).
5. **Other leads.**

## Thresholds (founder confirms)
| Type | Escalate when | Escalate to |
|---|---|---|
| Paid but unfulfilled | Older than 3 days, or sooner if the promise window ends earlier | Founder: top of the next card |
| Promised and overdue | Past the promised date | Founder |
| Customer waiting | Past the response target | Inbox owner, then founder after 1 more day |

## Queue table (one row per item; no names or contact details in the repository copy)
| Item id | Type | Customer id | Paid / promised on | Promise window ends | Age (days) | Missing fact(s) | Facts found in record | Next action | Owner | Escalated (date, card) |
|---|---|---|---|---|---|---|---|---|---|---|

## Sweep log (append per business day)
| Date (UTC) | Items total | Over threshold | New | Resolved | Oldest age (days) | Escalated card | Swept by |
|---|---|---|---|---|---|---|---|

## Rules
- Gather missing facts from existing data before asking the founder.
- An item is resolved only when the customer has the fulfilment or an update they accepted, recorded in the system.
- Capacity: if over-threshold items rise two weeks in a row, bring a capacity decision (M10-R12).
