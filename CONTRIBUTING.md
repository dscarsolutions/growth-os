# Changing the framework

The framework is maintained centrally and read-only for instances. Businesses send findings as framework feedback; the maintainer decides what enters a release.

## Rules
1. **No business data in the framework.** No names, customers, prices, revenue, towns, phone numbers, domains, account IDs or internal IDs of any business, including the source business. Evidence enters only as an anonymised aggregate ("Source business (a local mobile service business, 2026): 61 cold emails, 1 reply, 0 sales").
2. **Every rule keeps the exact format** in `modules/README.md`: one ID, one label, its required sub-lines.
3. **Local results from an instance** enter the framework only with the business's permission, anonymised, as a new rule or an evidence line labelled with its origin. They never overwrite a `D-` label.
4. **Before every release** run, and save the output as release evidence:
   ```
   node --test "**/*.test.mjs"
   node tools/framework-check.mjs
   node tools/privacy-guard.mjs .
   node tools/privacy-guard.mjs . --denylist <maintainer's private denylist>
   node tools/link-check.mjs --external
   ```
   All must pass with 0 failed and 0 skipped. The maintainer's denylist of source-business identifiers is kept outside this repository.
5. **Independent review** of every release by a fresh AI session or a different model, using `prompts/independent-reviewer.md` and `verification/SANITISATION.md`.
6. **Version** in `VERSION` (semantic: major = format change instances must migrate; minor = new rules or modules; patch = fixes), entry in `CHANGELOG.md`, tag `vX.Y.Z`.
