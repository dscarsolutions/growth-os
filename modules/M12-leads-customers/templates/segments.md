# Segments and triage rules (M12-R05, M12-R16)

Rules: segment by observable facts only; first match wins; show the reason on every record; let a human override and show what the rules would have said; never auto-reject; "VIP" or "high value" is only ever the owner's own tag.

## E-commerce segments (computed from orders and consent)
| Order | Segment | Rule | Reason text shown |
|---|---|---|---|
| 1 | at risk | Open complaint or refund request in the last 30 days | "Open complaint since {date}" |
| 2 | wholesale | Tagged wholesale | "Wholesale account" |
| 3 | new | Exactly 1 order, placed within 30 days | "First order on {date}" |
| 4 | repeat | 2 or more orders | "{n} orders, last on {date}" |
| 5 | lapsed | Last order older than [lapse days, founder sets] and no engagement | "No order since {date}" |
| 6 | prospect | Contact without an order | "No order yet" |

## Lead-based triage categories (open leads only)
| Order | Category | Rule | Reason text shown |
|---|---|---|---|
| 1 | reschedule now | A booked job needs a new date | "Reschedule requested {date}" |
| 2 | ready to book | Form completed, not booked | "Form completed {date}" |
| 3 | needs follow-up | Not contacted, or 48 hours since the business asked with no answer | "No answer since {date}" |
| 4 | waiting on customer | The business asked and the customer has not replied since | "Waiting since {date}" |
| fold | older | 30+ days with no signal and no form | "No signal for {n} days" |

## Override log
| Date | Record | Rules said | Human chose | Reason |
|---|---|---|---|---|

## Rules for use
- Messages by segment obey M10 caps and consent; a segment never overrides consent.
- Segments are not marketing claims; do not tell customers which segment they are in.
