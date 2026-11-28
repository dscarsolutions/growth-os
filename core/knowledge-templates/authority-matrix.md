# Authority matrix

> Instance path: `knowledge/authority-matrix.md`. The readable view of what the AI may do alone, what needs the founder's approval and what is never allowed. The binding rows are in the `## Authority matrix` section of `memory/DECISIONS.md` (type `authority`, each citing the log that quotes the founder). This file explains and organises them; if the two disagree, the ledger rows win. Set at discovery phase D6 and tested once before G0. `[D-IMPLEMENTED]` permission taxonomy: routine work needs no approval; money, customer messages, public content, deploys, accounts, legal and business rules do.

**Rules.** One home per fact. Each row cites its DEC ID, source and date, and is `founder-stated` or `verified`. When unsure, the action needs approval. Approval is version-bound (exact SHA, draft ID or hash). Ecommerce default: transactional and approved lifecycle messages run automatically; new public content, prices, claims, ads and spend need approval. Service default: replies from approved templates inside hours may run; quotes, prices and anything binding need approval.

## Action classes
| Action class | AI alone | Approval needed | Never | DEC | Notes |
|---|---|---|---|---|---|
| Read, draft, analyse, internal notes, tests | yes | | | | |
| Edit this repository (record, knowledge draft) | yes | knowledge changes cite a DEC | | | |
| Publish new public content (pages, posts, listings) | | yes | | | |
| Edit live prices, offers, claims, policies | | yes | | | |
| Send transactional messages | per registry | | | | |
| Send approved lifecycle templates | per registry | new templates | | | |
| Reply to a customer one-to-one | per customer-messaging rules | outside templates | | | |
| Cold outreach or broadcast | | yes | | | |
| Start, change or stop ads and any spend | | yes | | | |
| Purchase, subscribe, install a tool | | yes (tool value test) | | | |
| Connect an account or add scopes | | yes | | | |
| Change account roles, passwords, security | | founder only | AI never holds credentials | | |
| Respond to legal, tax, compliance, press | | founder only | | | |
| Delete data or accounts | | yes | bulk delete without export | | |
| Deploy or release the site | | yes | | | |
| Use customer personal data outside its system | | | yes | | |
| Fabricate reviews, ratings, testimonials, scarcity | | | yes | | |

## Limits
| Limit | Value | DEC |
|---|---|---|
| Founder cards per week (cap) | | |
| Quiet hours for founder cards | | |
| Active project limit (work in progress) | | |
| Spend the AI may commit alone | none by default | |
| Message caps | see `customer-messaging.md` | |

## Freeze
- Freeze switch: `procedures/freeze.md`. Drill done on: <date> · EV-____ (G0 gate).
- Who may call a freeze: the founder, and the AI on its own when a trigger in that procedure applies.

## Review
Reviewed every quarter and after any incident; changes append new authority rows and supersede old ones.
