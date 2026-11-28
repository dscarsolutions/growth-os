# Test integrity

`[D-OBSERVED]` Source business (a local mobile service business, 2026): a website guard-test suite was reported as "18 tests pass" while 6 of them skipped silently, because the tests skipped themselves when the built site was missing, and no CI ran them. The rules below close that gap.

## Rules
1. **Tests run after the build**, in CI or in the host's build step, so a failing test blocks the release. A test run before the build proves nothing about what ships.
2. **A skipped, todo or cancelled test counts as a failure** unless the skip is listed in the evidence row's Notes with a reason and a `DEC` row in which the founder approved it.
3. **A test must fail, not skip, when its input is missing** (for example, the built site folder). See `reference-implementations/RI02-built-output-guard-tests/`.
4. **The test count may not drop** between runs for the same item without a recorded reason. `verify` compares the latest report with the previous one.
5. **Where no CI is possible** (for example a hosted store with no build step), the run output is saved as evidence, and an independent session re-runs it before `tested` is set. For no-code sites, the manual guard checklist in `tools/manual/` replaces the automated tests and its completed copy is the artefact.
6. **Tests encode business rules**, not only code: the claims file, the never-say list, schema validity, no fake ratings, previews not indexable, forms deliver, prices match the catalogue.

## Reading a Node test report
`node --test --test-reporter=tap "**/*.test.mjs"` ends with summary lines:
```
# tests 41
# pass 41
# fail 0
# cancelled 0
# skipped 0
# todo 0
```
Every line except `tests` and `pass` must be 0. Other test runners: record the same six numbers.
