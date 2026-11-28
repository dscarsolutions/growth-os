# Send-authority matrix (M10-R13, M10-R16)

Record the founder's answers under `## Authority matrix` in `memory/DECISIONS.md` as rows with Type `authority`. One row per message type. Source = path to the log quoting the founder. Version-bound: if wording or caps change, add a new row and mark the old one superseded.

Columns: AUTO = the AI or a flow sends with no human step; APPROVE = a human approves the exact text or batch first; NEVER = not allowed.

## Defaults for e-commerce and businesses taking orders online
| Message type | Authority | Conditions |
|---|---|---|
| Order confirmation, shipping, delivery, delay, refund-processed | AUTO | Approved wording by exact version; one per event |
| Pre-order status | AUTO | Dated ship window only |
| Abandoned cart (max 2) | AUTO | Consent present; caps and quiet hours; stop on purchase |
| Post-purchase care tips | AUTO | Approved care text only |
| Review ask (once per order) | AUTO | M11-R02; no incentives; delayed (not skipped) until any open complaint is resolved |
| Winback (max 2) | AUTO | Consent present; sunset after the second |
| Back-in-stock | AUTO | Only for people who asked |
| First send of a broadcast campaign | APPROVE | Exact text and audience |
| Discount, coupon or price exception | APPROVE | Per case or per flow |
| Replies from the library (DM and comment) | AUTO inside native tools / APPROVE if drafted by an AI outside them | Library replies only |
| Complaint, refund outside policy, legal, safety, press | APPROVE | Founder reviews recommendation |
| Wholesale and creator messages | APPROVE | |
| Cold outreach (M13) | APPROVE | Exact batch |
| Messages to numbers or addresses without consent; messages in quiet hours; promises of unapproved dates or discounts; replies to a regulator or lawyer | NEVER | |

## Defaults for lead-based and capacity-limited service businesses
| Message type | Authority | Conditions |
|---|---|---|
| Platform-native first-message auto-reply | AUTO | Approved text |
| Booking or appointment confirmation | APPROVE at first; AUTO after the founder approves the template and the first 10 sends were checked | |
| On the way, running late | APPROVE (one-tap by the person) | Time-critical |
| Lead follow-up and intake link | APPROVE (one-tap) | Cap 2 unanswered |
| Quote or invoice sends | APPROVE | Issued documents only (M12-R11) |
| Review request | APPROVE (one-tap) | Consent and hours |
| Complaint, dispute, legal, safety | APPROVE | |
| Everything else | NEVER until added to this matrix | |

## Widening rule
Widen authority one message type at a time. Before changing APPROVE to AUTO: 10 consecutive sends checked with no error, the flow in the automation registry with an off switch, and a decision row quoting the founder.

## Row format
`| DEC-0031 | YYYY-MM-DD | authority | Order confirmation, shipping, delay: AUTO; wording version h-4f2a | e-commerce flows | standing | logs/YYYYMMDD-founder-card.md | current |`
