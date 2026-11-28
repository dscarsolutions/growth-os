# Ledger row — decision / rule / authority

Append one row under the matching section of `memory/DECISIONS.md`. Do not write the row without a founder quote in the Source log.

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
| DEC-<next number> | <YYYY-MM-DD> | <decision, rule, authority or missed> | <one or two sentences, in the founder's meaning> | <what it covers; what it does not> | <YYYY-MM-DD, standing or -> | <path/to/log-with-quote.md> | current |

Founder quote (paste in the Source log, not here): "<exact words>"

Checks before saving:
- [ ] ID is the highest DEC number in the file plus one.
- [ ] Row is under the section that matches its Type.
- [ ] Source file exists and contains the quote.
- [ ] If it replaces an older row: the old row's Status cell now reads `superseded by DEC-<this id>`. No other cell changed.
