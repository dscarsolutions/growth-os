# Customer messaging

> Instance path: `knowledge/customer-messaging.md`. The one home for how the business talks to customers and leads in every channel: reply templates, response targets, escalation, send rules, caps and quiet hours. Claims and facts inside replies are copied from `claims.md` and `offer-and-catalog-truth.md`, never invented. Which messages may go out without approval is decided by the authority matrix.

**Rules.** One home per fact. Each row: Source, Date, `founder-stated` or `verified` (verified = tested live, or measured from platform history). Every automated sender is also in `automation-registry.md`. Never message a person who has opted out; never use purchased lists. Consent and marketing-message law varies by region and channel (email, SMS, WhatsApp, direct messages): record the official source per region before any send. `[EXT]` **Verify by:** 2027-05-31

## Channels in use
| Channel | Account | Who answers (human or AI) | Target response time | Hours | Source | Date |
|---|---|---|---|---|---|---|

## Message classes and authority
| Class | Examples | May the AI send alone? | Approval needed | Rule (DEC) |
|---|---|---|---|---|
| Transactional | order confirmation, shipping, booking reminder | | | |
| Lifecycle (approved templates) | welcome, abandoned cart, review request, win-back | | | |
| One-to-one reply | answer a question | | | |
| Marketing broadcast | promotion | no (default) | founder card | |
| Cold outreach | first contact to a stranger | no (default) | founder card | |

## Send rules
| Rule | Value | Marking | Source | Date |
|---|---|---|---|---|
| Daily send cap per channel | | | | |
| Quiet hours (customer's local time) | | | | |
| Opt-out words honoured (STOP, unsubscribe) and where recorded | | | | |
| Maximum follow-ups per lead | | | | |
| Review requests: when, how often, never gated by sentiment | | | | |

## Reply library
Each template: ID, when to use, text, variables, claims used (claim IDs), last tested.
| ID | Situation | Template text | Variables | Claims used | Last tested |
|---|---|---|---|---|---|

Starting situations to cover: first enquiry, price question, availability, order status, delivery delay, return or exchange, complaint, quote request, booking confirmation, no-show, review request, out-of-scope request, wrong-number or spam, legal or safety message.

## Escalation
| Trigger | Who | Within | Channel |
|---|---|---|---|
| Complaint, refund over limit, legal threat, safety, press, media, minors, anything the library cannot answer | founder | | |

## Handoff and logging
- Where each conversation is logged so the next person sees it: <system>. Personal data stays in that system, never in this repository.
- Every lead and order carries a first-touch source (see `measurement-plan.md`).
