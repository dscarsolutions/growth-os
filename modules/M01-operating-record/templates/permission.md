# Ledger row — permission

Append under `## Permissions`. Default expiry is 14 days after the Date unless the founder said "standing" (then Expires is `standing` and the quote must contain it).

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
| DEC-<next number> | <YYYY-MM-DD> | permission | The AI may <exact action>. | Allowed: <list>. Not allowed: <list>. Surfaces: <list>. Version bound: <yes, approval names exact version, or no> | <YYYY-MM-DD or standing> | <path/to/log-with-quote.md> | current |

Checks:
- [ ] The action sits inside one of the six approval areas only if the founder named it (money, customer messages, public content, deploys, accounts, legal or business rules).
- [ ] Scope lists what is NOT allowed.
- [ ] Expires is a date within 14 days, or `standing` with the word in the quote.
- [ ] Run logs that use this permission will cite the DEC ID.
