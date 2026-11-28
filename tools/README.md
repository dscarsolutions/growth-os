# Growth OS tools

Eight small programs that check the record and the framework. They need Node.js 20 or newer and nothing else: no installs, no network (except `link-check --external`). Each has `--help`, prints plain-English findings, and exits **0** when clean, **1** when it found problems, **2** when it was run wrongly. A WARNING is reported but never fails a run.

Founders who do not run code use the manual twin of each tool in [`manual/`](manual/): the same checks, done by hand.

| Tool | Run it in | What it does | Manual twin |
|---|---|---|---|
| [`verify.mjs`](verify.mjs) | an instance | Fails on every unverified claim, stale file, privacy hit and ledger edit. Run before every checkpoint and release. `--framework` runs `framework-check`. | [`manual/verify.md`](manual/verify.md) |
| [`privacy-guard.mjs`](privacy-guard.mjs) | any repo | Secrets, personal data, look-alike characters, denylist terms. Can install a git pre-push hook. | [`manual/privacy-guard.md`](manual/privacy-guard.md) |
| [`ledger-lint.mjs`](ledger-lint.mjs) | an instance | Decision and evidence ledgers: format, IDs, permission expiry, append-only. | [`manual/ledger-lint.md`](manual/ledger-lint.md) |
| [`stale-report.mjs`](stale-report.mjs) | an instance | Lists stale projects, automations, overdue read-backs, expired permissions. | [`manual/stale-report.md`](manual/stale-report.md) |
| [`walk-test.mjs`](walk-test.mjs) | an instance | Makes a 5-question sheet from the record, keeps the key apart, scores the answers. | [`manual/walk-test.md`](manual/walk-test.md) |
| [`build-why.mjs`](build-why.mjs) | the framework | Writes `provenance/WHY.md` from every module rule. | [`manual/build-why.md`](manual/build-why.md) |
| [`framework-check.mjs`](framework-check.mjs) | the framework | Checks the framework is complete and well formed. | [`manual/framework-check.md`](manual/framework-check.md) |
| [`link-check.mjs`](link-check.mjs) | any folder of Markdown | Checks relative links (offline); `--external` also checks web links. | [`manual/link-check.md`](manual/link-check.md) |

## Quick start
```
node tools/verify.mjs                      # in an instance root
node tools/privacy-guard.mjs --git         # tracked files only
node tools/privacy-guard.mjs --install-hook
node tools/ledger-lint.mjs
node tools/stale-report.mjs --write
node tools/walk-test.mjs sheet             # then: score --key <file> --answers <file> --tester <who>
node tools/build-why.mjs                   # in the framework root; add --check to only test
node tools/framework-check.mjs
node tools/link-check.mjs --external --timeout 10
```
Every tool takes `--root <folder>` (default: the current folder). Tools that use dates take `--today YYYY-MM-DD` so a check can be repeated for a past day.

## How `verify` decides
`verify.mjs` implements [`verification/VERIFY-CHECKER.md`](../verification/VERIFY-CHECKER.md). Each finding carries a check name:

| Check name | Fails when |
|---|---|
| `state-evidence` | a state has the wrong evidence type, or a checked project stage cites no EV row or an EV row with another state |
| `artefact-missing` | an EV artefact file does not exist |
| `review-independence` | a reviewed or tested row has no independent verifier, or the same producer and verifier |
| `test-integrity` | a test report has failed, skipped, todo or cancelled above 0 without an approving DEC in the Notes, cannot be read, or has a lower count than the previous report for the same item without a "reason:" in the Notes |
| `brief` | a live, reading or closed brief has no approval (a current DEC or `n/a: reason`), missing fields, or no read-back when one is due |
| `readback-overdue` | a live brief's window ended and there is no `READBACK.md` |
| `brief-overlap` | two live briefs on one asset overlap in time |
| `published-no-brief` | a published row names no existing brief and is not in `changes/UNMEASURED.md` |
| `claim-check` (WARNING only) | a claim-like sentence (best, guarantee, certified, a percentage, made in, organic, a rating) in `evidence/live/` or `changes/*/copy*` does not contain an approved claim from `knowledge/claims.md` |
| `registry-stale` | an `on` automation was last reconciled more than 7 days ago |
| `privacy` | the privacy guard finds anything |
| `ledger-*` | a ledger format error, an expired permission still current, or a ledger edited instead of appended |
| `project-stale` | `updated` is older than `stale_after_days` |
| `never-say` | a never-say term is in `evidence/live/` or `changes/*/copy*` |
| `metrics` | a reading is blank, 0 where the note says not measured, or `not-measured` without a reason and fix date |
| `review-cadence` | the newest weekly review is over 8 days old, walk test over 35, business review over 100 (only when one exists) |
| `instance-structure` | a required instance file is missing |

The append-only check compares with `git show HEAD:<file>`. Outside git, or before the first commit, it prints a WARNING and is skipped; use `--base-dir <folder>` with a saved copy of the ledgers to run it anyway.

## Tests
The canonical command, from the repository root:

```
node --test "**/*.test.mjs"
```

Do not run plain `node --test`: Node's default patterns also pick up `tools/walk-test.mjs` (its name ends in `-test.mjs`) and run it as a test, which fails. Do not pass a bare directory either (`node --test tools`): on Node 24 for Windows that fails with a module error. To run only the tools, use `node --test "tools/**/*.test.mjs"`. A passing run shows 0 failed, 0 skipped, 0 todo. `framework-check` only passes on a complete framework, so its own tests build a small framework in a temporary folder.

Test fixtures are in [`fixtures/`](fixtures/README.md): one good instance and one bad case per failure class.

## Rules for changing a tool
1. Keep it zero-dependency (only `node:` imports and local files).
2. Add a test and, where the check is new, a bad fixture and a line in the manual twin.
3. Keep messages plain English: say what is wrong, where, and what to do.
