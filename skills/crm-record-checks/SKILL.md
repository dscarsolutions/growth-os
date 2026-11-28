---
name: crm-record-checks
description: Use whenever a lead, customer or order record is created or updated. Checks identity, source, consent, status and next action so no record is duplicated, orphaned or sent a wrong message.
module: M12
label: D-IMPLEMENTED
---
# CRM record checks

## When to use
- A new lead, order, enquiry or customer record is created, merged or changed; before a follow-up message is sent from a record.

## Inputs
- The new information and its channel (form, DM, email, phone, marketplace, store order).
- The customer and lead tables (`adapters/crm/README.md` describes the capability).
- Consent and unsubscribe status.

## Steps
1. Search for an existing record by email, phone, order id or handle before creating one. **Why:** duplicates split history and cause double messages.
2. If found, update it; if two records are the same person, merge them and keep the older id. **Why:** one person, one record.
3. Fill required fields: name or handle, contact method, source (the captured source, not a guess), first-touch date, status, next action and its date. **Why:** an empty source or next action is how leads rot.
4. Capture consent: what the person agreed to, when, and where. Record unsubscribes and honour them first. **Why:** messaging without consent breaks law and platform rules.
5. Set status from the fixed list in `knowledge/customer-messaging.md` (new, contacted, engaged, quoted, won, lost, do-not-contact) and give lost a reason. **Why:** free-text statuses cannot be counted.
6. Store only what is needed; never store card data, government IDs or passwords. **Why:** the record is not a vault.
7. Before any message, check do-not-contact, last contact date and message caps. **Why:** wrong messages are worse than late ones.
8. Re-read the record for contradictions and write what changed in the history line. **Why:** an audit trail explains decisions.

## Pitfalls
- Overwriting source with the latest touch; keep first touch and last touch separately.
- Free-form status fields.
- Importing lists without proof of consent.
- Test records left in the live table; mark and exclude them.

## Checks before done or sending
- [ ] Duplicate search done.
- [ ] Source, status, next action and date filled.
- [ ] Consent recorded; do-not-contact honoured.
- [ ] No sensitive data stored.
- [ ] History line written.

## Scope limits
- Does not send messages. Sending follows `skills/link-first-messages/SKILL.md` and the authority matrix.

## Output
The updated record, plus a line: `created | updated | merged {ids}`, with any check that failed.
