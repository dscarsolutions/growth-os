# Evidence ledger

Append-only. One row per piece of evidence. Never edit a row. Artefacts live under `evidence/artefacts/` (or a URL). A project stage may be ticked only if it cites an EV row whose "State claimed" equals the stage name.

States: proposed, built, tested, reviewed, approved, published, measured, outcome-accepted.
Evidence types: brief, commit, draft-id, file, test-report, review, approval, live-check, read-back, acceptance, export, screenshot (weakest; prefer export or API).

| EV | Date (UTC) | Item | State claimed | Evidence type | Artefact | Produced by | Verified by | Notes |
|---|---|---|---|---|---|---|---|---|

<!-- Example row (delete in the instance):
| EV-0001 | 2027-03-10 | Size-guide page, theme change | tested | test-report | evidence/artefacts/test-20270310.txt | builder-session-A | session-B | passed 41, failed 0, skipped 0 |
-->

## Row guide
- **Item:** what is claimed, in one line, naming the project or change.
- **State claimed:** one state name from the list above.
- **Artefact:** a path or URL a stranger can open. A chat message is not an artefact.
- **Produced by / Verified by:** model name plus session, or a person. "Verified by" must be a different session or person than "Produced by". Leave blank if nobody has verified; then the state cannot count as `reviewed` or above.
- **Notes:** counts, hashes, version identifiers (SHA, draft ID, content hash).
