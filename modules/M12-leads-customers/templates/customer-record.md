# Customer record (M12-R16)

Fields kept in the system of record (not in the Git repository). The repository holds only this field list and counts, never customers' data.

| Field | Notes |
|---|---|
| Customer id | Stable, system-generated |
| Name, email, phone | Mask in agent tool results (M12-R12) |
| Shipping and billing addresses | Not shown to reporting agents |
| Consent: email marketing | yes / no / unknown, source page, timestamp, wording version |
| Consent: SMS marketing | same |
| Consent: SMS transactional | same |
| No-texts flag, opted-out flag | Set by STOP or request; applies to every flow |
| First order date, last order date | From orders |
| Order count, total spent (integer cents, currency) | From orders; imported history kept apart (M12-R15) |
| First-touch source and class | verified / entered / customer-said, never merged; Unknown is not zero (RI07) |
| Segment and reason | Computed from behaviour; shows why (templates/segments.md) |
| Support history | Counts and links to threads, not copies of messages |
| Open obligations | Link to obligations queue rows |
| Tags | Wholesale, creator, VIP (owner's choice only), at risk |
| Notes | No health, financial or identity data; no card data (M12-R18) |
| Record source and import date | For migrated records |

## Rules
- One record per person. Merge only on stable id, email or phone; never on name alone.
- Deletion and export follow the data-rights process (M12-R17).
- A record is created by a paid order, booking or signed deal; a lead stays a lead until then.
