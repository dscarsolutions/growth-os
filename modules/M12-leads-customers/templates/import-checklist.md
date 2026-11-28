# Import checklist (M12-R15)

For migrating a store, an email list or a CRM, or loading invoice and order history.

## Before
- [ ] Back up the current system of record (export saved outside the repository).
- [ ] Source file saved with its source name and date.
- [ ] Expected header row written down. Compare with the file; stop on any mismatch, extra or missing column.
- [ ] Merge key chosen: stable id, then email, then phone. Never name alone.
- [ ] Consent: do you have consent records for marketing? If not, import as "no marketing consent" and do not message.
- [ ] Money fields: currency and integer cents confirmed.
- [ ] Dry run on 20 rows.

## Run
- [ ] Import in a staging view if the tool allows.
- [ ] Label each created or merged record: source, import date, import batch id.
- [ ] List ambiguous matches (same name, different email or phone) for a human; do not merge them.

## After (reconciliation, keep as a file)
| Item | Count |
|---|---|
| Rows in the file | |
| Records created | |
| Records merged (by key) | |
| Rows skipped (reason) | |
| Rows rejected (reason) | |
| Ambiguous, left for human | |
Check: created + merged + skipped + rejected + ambiguous = rows in.

- [ ] Report imported history separately from native records (revenue, counts).
- [ ] Spot check 10 records against the source file.
- [ ] Record the import as a change (change brief or unmeasured list) and in the checkpoint.
