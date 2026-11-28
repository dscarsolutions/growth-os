# Discovery: map of the phases

Discovery is run by the business's own AI, in conversation with its founder. No questionnaire is sent. It ends at gate G0. Full rules, steps and exit checks: [PROTOCOL.md](PROTOCOL.md).

| Phase | What happens | Reads | Writes (in the instance) | Exit check in one line |
|---|---|---|---|---|
| **D0 Install** | Create `<business>-growth` (private) from `core/`; write `FRAMEWORK.lock`; install the privacy guard hook; run `verify` on the empty instance; push the first checkpoint | `core/`, `tools/` | The whole instance tree; EV rows; checkpoint | Private repository, lock file, guard tested, `verify` clean, remote SHA equals local SHA |
| **D1 Interview** | Ten short interview modules, one question at a time, find first, read-back each | [interview/01-identity.md](interview/01-identity.md) to [10-ambitions.md](interview/10-ambitions.md) | `knowledge/` files, `knowledge/discovery/`, interview logs, ledger rows | Every field answered, unknown or not applicable; 11 founder confirmations |
| **D2 Audit** | Read-only inventory of systems, access and every automation, reconciled against each platform's own list | [asset-audit.md](asset-audit.md) | `knowledge/systems-map.md`, `knowledge/automation-registry.md`, `plan/p1-backlog.md` | Registry reconciled, nothing changed, login holders recorded |
| **D3 Baseline** | First reading of every core metric; `not-measured` with reason and fix date, never zero | [baseline.md](baseline.md) | `metrics/readings.csv`, backlog | Every metric has a value or a dated `not-measured` row |
| **D4 Classify** | Stage, model, main constraint, each with evidence | [classify.md](classify.md) | `plan/classification.md` | Evidence cited; founder agreed |
| **D5 Activate** | Switch the 18 modules on or off with a starting level and a reason | [activation-matrix.md](activation-matrix.md) | `plan/activation.md` | 18 rows, every Off has a trigger, founder confirmed |
| **D6 Authority and safety** | Founder sets the authority matrix, spend limit, quiet hours; the freeze switch is written and tested once | `procedures/freeze.md`, `templates/permission.md` | `memory/DECISIONS.md` authority rows, `knowledge/authority-matrix.md` | Matrix approved with a version; freeze test recorded |
| **D7 Walk test** | A fresh AI with no memory answers 5 questions from the repository alone; bar fixed before the run | `prompts/walk-test-questioner.md` | `reviews/walk-test/` | 4 of 5 or better; G0 passed |

**Paths.** From zero: D2 and D3 are short and P1 builds foundations. Existing business: D2 and D3 are thorough and P1 starts with an honesty pass.

**Fixed rules.** One short question at a time, with the reason. Never ask what a tool or public source can answer. Record answers as `founder-stated`. Nothing is changed during the audit. Unknown is never zero. Never take credentials.

**Test material.** `tests/acceptance/PASS-BAR.md` (the fixed bar) and two synthetic founders in `tests/acceptance/personas/`.
