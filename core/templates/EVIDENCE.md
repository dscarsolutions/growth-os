# Evidence ledger

Append-only. One row per claim of progress. A project stage, a change status or a checkpoint statement may cite only an EV row whose "State claimed" matches. Never edit or delete a row; if a row was wrong, add a new row that says so in Notes and cite the new row.

**How to write a row**
- ID: `EV-0001`, next number.
- Date (UTC): `YYYY-MM-DD`.
- Item: what the claim is about (project ID, change ID, asset).
- State claimed: one of `proposed`, `built`, `tested`, `reviewed`, `approved`, `published`, `measured`, `outcome-accepted`.
- Evidence type, required per state:
  - proposed: `brief`
  - built: `commit`, `draft-id` or `file`
  - tested: `test-report` (0 failed, 0 skipped unless a skip is approved and listed)
  - reviewed: `review` (different model or fresh context; reviewer is not the author)
  - approved: `approval` (quotes the founder, names the exact version: SHA, draft ID or content hash)
  - published: `live-check` (URL fetched after release, timestamp, matches the approved version)
  - measured: `read-back` (after the window, from the source named in the brief)
  - outcome-accepted: `acceptance` (a ledger row in `memory/DECISIONS.md`)
  - other: `export` (preferred for numbers), `screenshot` (weakest; use only when nothing else exists)
- Artefact: a path under `evidence/artefacts/` or a URL. Prefer an export or API response over a typed transcription.
- Produced by / Verified by: who made the artefact; who checked it independently. Verified by is empty until someone other than the producer checks it.
- Notes: counts, limits, caveats.

| EV | Date (UTC) | Item | State claimed | Evidence type | Artefact | Produced by | Verified by | Notes |
|---|---|---|---|---|---|---|---|---|
