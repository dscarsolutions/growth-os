# Order states and fulfilment promises (M12-R06, M12-R16, M12-R19)

## States
| State | Meaning | Customer message (M10 transactional) |
|---|---|---|
| placed | Order created, payment pending | none (or abandoned checkout flow) |
| paid | Payment captured | T1 order confirmation |
| pre-order | Paid, ships in a stated window | T6 pre-order status |
| back-order | Paid, an item is out of stock | T4 delay notice with new date or "update by" date |
| picking | Being prepared | none |
| shipped | Label created, carrier has it | T2 shipping confirmation |
| delivered | Carrier reports delivery | T3 delivered |
| return requested | Customer asked | return instructions |
| return received | Parcel arrived | none |
| refunded | Refund issued | T5 refund processed |
| cancelled | Cancelled before shipping | T5 if paid |

## Promise windows (set by the founder; the rules in M12-R19 apply in the US)
| Promise | Window | Obligations queue trigger |
|---|---|---|
| Ship within | [stated at point of sale; 30 days if none] | Paid and not shipped at 3 days before the window ends, and every day after |
| Pre-order ship window | [dated window] | Paid and no update promised or sent within [update promise, e.g. 14 days] |
| Refund after return received | [e.g. 5 business days] | Return received and refund not issued after the window |
| Replacement promised | [date] | Not shipped by the date |
| Reply to customer | [response target from M10] | Waiting longer than target |

## Rules
- Every paid order not shipped past its window is an obligation (top of the queue).
- A delay notice goes before the deadline, with the new date and the option to cancel for a full refund (M12-R19).
- Do not mark shipped before a carrier scan or label purchase; do not mark delivered without carrier confirmation.
- Late shipments: record the cause (stock, carrier, payment review) for the weekly read.
