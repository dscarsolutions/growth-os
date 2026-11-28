# Test fixtures

*Synthetic example.* Kestrel Apparel, an invented online clothing brand. No real business data.

- [`good-instance/`](good-instance/): a minimal, complete instance that passes `verify` with today set to `2026-11-28` (use `--today 2026-11-28`). It contains one project with four checked stages, seven evidence rows, two change briefs (one live, one closed with a read-back), an automation registry, claims with a never-say list, readings and the activation table.
- [`bad/<case>/meta.json`](bad/): one bad instance per failure class, stored as a patch over the good instance. Each file holds `check` (the verify check that must fire, or `null` for a variant that must still pass), `description`, optional `git: true` (the test commits the good instance first, so the append-only check has something to compare with) and `patches`: a list of `{file, find, replace}`, `{file, append}`, `{file, write}`, `{file, create}` or `{file, delete}` steps.

The tests ([`../verify.test.mjs`](../verify.test.mjs) and others) copy the good instance to a temporary folder, apply a case, run the tool and assert that exactly the intended check fails. Nothing in this folder is run as part of the framework itself, and the link checker skips it. Sensitive-looking samples (VIN-like strings, phone numbers, cards, social security patterns) are built inside the test code, not stored here.
