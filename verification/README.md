# Verification system

The most frequent failure in the source business was a claim of progress without proof: a test suite reported as passing while a third of it was skipped, results credited to changes before any measurement window closed, a page released with no approval on record, and customer emails sent by an automation everyone thought was retired. This system makes each of those impossible to record as success. `[D-OBSERVED]`

The method is taught in depth in [M02 Verification and quality](../modules/M02-verification-quality/MODULE.md). This folder is the normative rulebook every instance follows.

| File | Rule it fixes |
|---|---|
| [STATES.md](STATES.md) | Evidence-gated states: each state can only be set with its required evidence |
| [EVIDENCE-LEDGER.md](EVIDENCE-LEDGER.md) | How evidence is recorded and why exports beat transcriptions |
| [TEST-INTEGRITY.md](TEST-INTEGRITY.md) | Tests run after the build; a skip is a failure; counts may not silently drop |
| [CHANGE-GATE.md](CHANGE-GATE.md) | No marketing or public change without a change brief and a read-back |
| [PUBLISH-GATE.md](PUBLISH-GATE.md) | No outward action without authority; version-bound approval; automation registry; freeze switch |
| [INDEPENDENT-REVIEW.md](INDEPENDENT-REVIEW.md) | A different model or fresh context reviews public work and code |
| [VERIFY-CHECKER.md](VERIFY-CHECKER.md) | What `tools/verify.mjs` checks and its manual twin |
| [SANITISATION.md](SANITISATION.md) | Keeping one business's data out of the framework and out of other instances |

The stage gates that use this evidence are in [`levels/`](../levels/).
