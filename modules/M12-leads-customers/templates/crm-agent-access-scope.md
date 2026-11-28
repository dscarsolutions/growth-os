# CRM agent access scope (M12-R12)

One scope per agent role. Record in `knowledge/systems-map.md` and in the automation registry if the agent can write or send.

| Role | Reads | Writes | Masking | Confirmation | Audit |
|---|---|---|---|---|---|
| Reporting agent | Counts, lists by state, conversion by source, revenue reports | None | Phone and email masked; no addresses | n/a | Every call logged |
| Inbox agent | Lead and order status for the thread's contact | Drafts only; note on record | Masked except the one contact being answered | Human sends | Every call logged |
| Obligations agent | Orders, payments, promises (no contact details) | Adds an escalation note | Masked | n/a | Every call logged |
| Record-check agent | Fields and counts for validation | None | Masked | n/a | Every call logged |

## Tool rules
- Read tools return masked values by default; a full value is returned only for one confirmed action that needs it (one preview, then one confirmed apply).
- Lookup by last digits or full number never picks among several matches; it returns the count and asks.
- Writes are two steps: preview of the change, then confirmed apply with an idempotency key; an audit row is written for both.
- A key is scoped to one role, rotated on a schedule and revocable (off switch).
- No agent receives card data, government ID or passwords (M12-R18).

## Audit row
`| Timestamp (UTC) | Agent | Tool | Record id | Action (read / preview / apply) | Fields touched | Result |`
