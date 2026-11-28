# Evidence ledger

File: `evidence/EVIDENCE.md` in the instance (template: `core/templates/EVIDENCE.md`). Append-only.

```
| EV | Date (UTC) | Item | State claimed | Evidence type | Artefact | Produced by | Verified by | Notes |
|---|---|---|---|---|---|---|---|---|
| EV-0001 | 2027-01-04T15:20Z | CHG-0003 product page title | built | commit | a1b2c3d | AI (session 12) | - | |
| EV-0002 | 2027-01-04T15:40Z | CHG-0003 product page title | tested | test-report | evidence/artefacts/EV-0002-tests.txt | AI (session 12) | AI (fresh session 13) | 41 pass, 0 fail, 0 skipped |
```

## Rules
1. **One row per claimed state.** The row names the item, the state, the evidence type and the artefact.
2. **Artefacts are files or URLs.** Command output, test reports, live-fetch records and exports go under `evidence/artefacts/`, named `EV-nnnn-<short>.<ext>`. A row whose artefact path does not exist fails `verify`.
3. **Exports beat transcriptions.** Where a platform offers an export or API, save that output. Numbers typed from a screen cannot be re-verified later. `[D-OBSERVED]` Source business (a local mobile service business, 2026): most performance numbers were typed from dashboards and could not be re-checked during the audit.
4. **Produced by and Verified by are different** for `reviewed` and `tested` states (a fresh session counts as different).
5. **Never edit a row.** A correction is a new row whose Notes say `corrects EV-nnnn`.
6. **No personal data in artefacts.** Redact customer names, contacts and payment details before saving. The privacy guard checks artefacts too.
