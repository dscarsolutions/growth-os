# Approval trail log (template)

Instance location: `knowledge/approval-trail.md`. One row per public change. Append-only. A public change with no row is an incident. A row is complete only when the live-check cell is filled.

| # | Date (UTC) | Surface and URL | What changed (one line) | Version approved (SHA, draft id or content hash) | Approved by (DEC id, quoting the founder) | Review evidence (EV ids, two rounds if claims) | Change brief (CHG id or "n/a: reason") | Published by (person or AUTO id) | Live-check (URL fetched, UTC timestamp, matches version: yes/no) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | |

## Audit method (monthly)
1. List every public URL changed in the period from the platform change history or repository log.
2. For each, find the row above. Missing row = incident; add a row marked "found without approval" and open an incident.
3. For each row, check that the approved version equals the live version (fetch the URL; compare hash or text).
4. Count rows with an empty live-check cell; each is a "published, not verified" gap.
