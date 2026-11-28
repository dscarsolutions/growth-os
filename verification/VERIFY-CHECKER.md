# The `verify` checker

Run in the instance root before every checkpoint and every release:

```
node tools/verify.mjs
```

It exits 1 and lists each finding in plain English when any of these holds:

1. A state is claimed without its required evidence type (`STATES.md`), or an artefact path does not exist.
2. A `reviewed` or `tested` row has the same Produced by and Verified by.
3. A test report shows failed, skipped, todo or cancelled > 0 without an approved skip, or its test count dropped from the previous report for the same item without a reason.
4. A public change brief has no approval where the authority matrix needs one, or its read-back is overdue.
5. Two `live` change briefs on one asset have overlapping windows.
6. An `on` automation registry row was last reconciled more than 7 days ago.
7. The privacy guard finds a secret, credential, personal data pattern or banned identifier.
8. The ledger (`memory/DECISIONS.md`) was edited instead of appended (checked against the last commit).
9. A `PROJECT.md` is older than its `stale_after_days`, or a checked stage cites a missing or mismatched `EV` row.
10. A never-say term appears in saved live snapshots or change copy.
11. A metrics reading is blank, or 0 where the source says not measured.
12. A weekly review is older than 8 days, a walk test older than 35 days, or (once one exists) a business review older than 100 days.

**Warnings** (reported, exit code unchanged): a claim-like sentence (superlative, guarantee, certification, percentage, origin or material claim, rating) in saved live snapshots or change copy that does not match an approved claim in `knowledge/claims.md`. A person checks each warning.

**Manual twin:** `tools/manual/verify.md` lists the same checks to do by hand. Its completed copy, saved under `evidence/artefacts/`, is the evidence when the script cannot run.

The weekly review, the monthly walk test and the business review each produce a dated file under `reviews/`; `verify` reports when the latest is older than its cadence.
