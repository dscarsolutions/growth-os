# Known issues and future improvements (v1.0.0)

V1 was released once every critical security, privacy and functional check passed. The items below are known, non-blocking, and planned for later versions.

## Release checks that passed
| Check | Result |
|---|---|
| `node --test "**/*.test.mjs"` | 249 tests: 249 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo |
| `node tools/framework-check.mjs` | Clean: 18 modules with all 13 sections, 334 labelled rules, done criteria, 42 skills, 12 prompts, 14 reference implementations, all relative links resolve, `provenance/WHY.md` up to date |
| `node tools/privacy-guard.mjs .` | Clean |
| Private denylist scan of source-business identifiers | Clean except the allowed copyright line and repository URL |
| Independent privacy and security review | Findings fixed: pre-push scan bypass on unusual file names, hook argument quoting, link-check private-host requests, and several identifying details in evidence statements |
| External source URLs | 130 of 140 load. 2 broken links fixed. 4 sites block automated checks (403), 2 timed out, 1 is this private repository |

## Not done in v1 (planned)
1. **Framework acceptance test not run.** Proposal step: a fresh AI with no access to the source business initialises two synthetic businesses to G0. The personas and the fixed pass bar are ready in `tests/acceptance/`. The first real instance serves as the first field test; record its problems in the instance's `inbox/framework-feedback.md`.
2. **Manual module-by-module review against the specification was stopped at the v1 cut.** The automated completeness check passes, and each module builder reported full coverage of its specification, but no second reader confirmed every mechanism by hand.
3. **`[EXT]` sources are not individually re-read.** Every `[EXT]` rule carries "Verify by: 2027-05-31". Some cite a document and publisher instead of a URL. Re-check before relying on legal or platform rules.
4. **RI07–RI10** (attribution classes, message caps, review ask, lead lifecycle) were written from their specifications rather than from original source code.
5. **Starting thresholds** in `discovery/classify.md` and numeric defaults in modules (caps, runway, timing) are starting rules, changeable by a decision row. They are not evidence.

## Minor issues
- `changes/UNMEASURED.md` column layout differs slightly between `core/templates/unmeasured.md` and the M04 template. `verify` reads it as text, so either works. Use the core template.
- CI runs the privacy guard without the maintainer's private denylist. The maintainer runs the denylist scan locally before each release (`CONTRIBUTING.md`).
- GitHub Actions are pinned to major tags, not commit SHAs.
- The hook-injection test executes the generated hook only where `sh` is available; elsewhere it checks the script text.
- On Windows, `node --test <folder>` fails with directory arguments. Use the glob form `node --test "**/*.test.mjs"`; plain `node --test` also picks up `tools/walk-test.mjs` as a test.
