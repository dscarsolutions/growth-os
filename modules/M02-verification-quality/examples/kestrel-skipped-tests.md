# Example — Kestrel Apparel: a release with skipped tests

*Synthetic example.* Kestrel Apparel is a from-zero online clothing brand on a hosted store with a custom theme in a repository.

## Situation
The AI changes the size-guide section of the product page template. It writes in the change note: "tests pass". The founder asks for release approval.

## What `verify` found
Before the checkpoint the AI runs `verify`. It fails with two errors:
1. `test-report: skipped = 4, no skip-register rows`
2. `test-report: total 37, previous report total 41`

The AI opens the report `evidence/artefacts/test-20270412.txt`: `passed 33, failed 0, skipped 4, total 37`. The previous report: `passed 41, failed 0, skipped 0, total 41`.

## Diagnosis (steps taken)
1. Skipped tests: all four are "built output" guard tests (no fake ratings in markup, structured data valid, banned words absent, preview not indexable). They skip when `dist/` does not exist. The AI had run the tests before building.
2. Dropped total: 4 tests are not counted when they are skipped at collection time. The real cause is the same missing build.

## Fix
1. The AI changes the test command to build first, then test: `build && test`. The guard tests are changed to fail, not skip, when the build is missing (RI02).
2. New run: `passed 41, failed 0, skipped 0, total 41`. The AI saves it and writes EV-0021 (state `tested`, test-report). Verified by: a second session re-runs the command and gets the same counts.
3. `verify` now reports 0 errors.

## Review, approval, release
- Reviewer session B, lenses named: correctness, claims and compliance (the size guide says "true to size" — checked against `knowledge/claims.md`: the claim is not approved; finding, severity high), tests that could pass while wrong, rollback.
- Fix round 1: the claim is removed. Round 1 re-review: approve. EV-0022.
- Approval package sent (before and after, instruction-to-change checklist). The founder replies "yes, release that" for draft ID `drf-7713`. The ledger row names `drf-7713`. EV-0023 (approval).
- Before release, the AI compares: the draft to release is `drf-7713`. It matches.
- Release. Live check: the live URL was fetched 6 minutes after release; the fields matched; EV-0024 (published). The live HTML diff found a theme app injecting a script that is not in the build; the AI records it in the live-check note and asks the founder whether to remove the app.

## What this shows
- "Tests pass" was not true: the skip count and the total were the evidence.
- A skipped test fails the gate; the fix was in the test design, not an approval of the skip.
- Version identifiers ran through every record: draft ID in review, approval, release and live check.
