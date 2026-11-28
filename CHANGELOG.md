# Changelog

## 1.0.1 — 2026-11-28
- Test fix: the ledger-lint "outside git" test now copies its fixture out of the repository, so it passes in CI. No change to method content.

## 1.0.0 — 2026-11-28
First release.
- Discovery protocol D0–D7 with ten interview modules, classification, asset audit, baseline and activation matrix.
- 18 modules to the full content standard, every rule labelled with its provenance.
- Skills library, agent definitions, shared prompts, external catalogue.
- 14 reference implementations, each with a stack-neutral spec and a tested zero-dependency example.
- Verification system, G0/P1/P2/P3 gates, roadmap.
- Tools: verify, privacy guard, ledger lint, stale report, walk test, build-why, framework check, link check, each with a manual twin.
- Acceptance-test personas and pass bar for two synthetic businesses (`tests/acceptance/`); the run itself is planned (see `KNOWN-ISSUES.md`).
