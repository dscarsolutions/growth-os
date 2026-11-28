# core/ — the operating record, copied into each instance at D0

`core/` holds the files every business instance starts from. At discovery phase D0 the business's own AI creates the private instance repository (`<business>-growth`) and copies these files into it as shown below. Nothing here contains business data; the instance fills it in during discovery (D1 to D7) and daily work.

Three folders:
- `templates/` — blank formats for the record (ledger, evidence, projects, goals, checkpoints, change briefs, reviews, and so on).
- `procedures/` — twelve step-by-step procedures. Each has purpose, when, numbered steps with the reason for each, checks and the evidence it produces.
- `knowledge-templates/` — twelve fill-in knowledge files. Each is the single home for its facts.

Formats marked "fixed" below are parsed by the framework's tools (`tools/verify.mjs`, `ledger-lint.mjs`, `stale-report.mjs`). Do not rename columns, headings or frontmatter keys.

## What gets copied at D0 and where it lands
The instance tree is the one `INITIALIZE.md` creates (`AGENTS.md`, `FRAMEWORK.lock`, `memory/`, `knowledge/`, `plan/`, `projects/`, `changes/`, `evidence/`, `metrics/`, `inbox/`, `reviews/`). "Copy" means copy the file; "Create" means start from the template content.

| Source in `core/` | Lands in the instance as | Notes |
|---|---|---|
| `templates/AGENTS.instance.md` | `AGENTS.md` | Router. Replace `{{BUSINESS_NAME}}`. Add a one-line `CLAUDE.md` and `GPT.md` that say "Read `AGENTS.md` first and follow it." |
| (generated) | `FRAMEWORK.lock` | One line: `growth-os 1.0.0` |
| `templates/DECISIONS.md` | `memory/DECISIONS.md` | Fixed format: five sections, eight-column tables |
| `templates/EVIDENCE.md` | `evidence/EVIDENCE.md` | Fixed format; also create `evidence/artefacts/` |
| `templates/PROJECT.md` | `templates/PROJECT.md` (blank) and, per project, `projects/<id>-<slug>/PROJECT.md` | Fixed frontmatter and stages |
| `templates/GOAL.md` | `templates/GOAL.md` and, per project, `projects/<id>-<slug>/GOAL.md` | Locked after approval |
| `templates/checkpoint.md` | `templates/checkpoint.md`; each use becomes `projects/<id>-<slug>/log/YYYY-MM-DD-HHMM.md` | |
| `templates/decision.md`, `permission.md`, `goal-change.md`, `approval-card.md` | `templates/` | Working templates |
| `templates/change-brief.md`, `read-back.md` | `templates/`; each use becomes `changes/CHG-0001-<slug>/BRIEF.md` and `READBACK.md` | Fixed frontmatter |
| `templates/unmeasured.md` | `changes/UNMEASURED.md` | Fixed table |
| `templates/tool-value-test.md` | `templates/`; each use becomes `knowledge/tool-tests/<tool>-YYYY-MM-DD.md` | |
| `templates/experiment.md`, `incident.md`, `offer-brief.md`, `competitor-teardown.md`, `weekly-review.md` | `templates/`; uses go to `changes/`, `reviews/incidents/`, `projects/<id>-<slug>/OFFER.md`, `reviews/competitors/`, `reviews/weekly/` | |
| `templates/activation.md` | `plan/activation.md` | Fixed table, 18 modules; completed at D7 |
| `templates/LEVEL.md` | `plan/LEVEL.md` | Fixed frontmatter |
| `templates/readings.csv` | `metrics/readings.csv` | Fixed header `date,metric,value,source,note` |
| `templates/privacy-allow.txt` | `.growth-os/privacy-allow.txt` | The business's own public contact details only |
| `procedures/*.md` (12 files) | `procedures/` | Read-only copies; `procedures/upgrade-framework.md` refreshes them |
| `knowledge-templates/brand-entity.md` | `knowledge/brand-entity.md` | Filled in D1 and D2 |
| `knowledge-templates/offer-and-catalog-truth.md` | `knowledge/offer-and-catalog-truth.md` | Filled in D2 |
| `knowledge-templates/claims.md` | `knowledge/claims.md` | Fixed headings and table; approved in D6 |
| `knowledge-templates/voice.md` | `knowledge/voice.md` | |
| `knowledge-templates/positioning.md` | `knowledge/positioning.md` | |
| `knowledge-templates/pricing-method.md` | `knowledge/pricing-method.md` | |
| `knowledge-templates/customer-messaging.md` | `knowledge/customer-messaging.md` | |
| `knowledge-templates/content-rules.md` | `knowledge/content-rules.md` | |
| `knowledge-templates/measurement-plan.md` | `knowledge/measurement-plan.md` | |
| `knowledge-templates/systems-map.md` | `knowledge/systems-map.md` | |
| `knowledge-templates/automation-registry.md` | `knowledge/automation-registry.md` | Fixed table |
| `knowledge-templates/authority-matrix.md` | `knowledge/authority-matrix.md` | Readable view of the `## Authority matrix` section in `memory/DECISIONS.md` |

Empty folders to create with a `.gitkeep`: `inbox/`, `projects/`, `changes/`, `reviews/weekly/`, `reviews/walk-tests/`, `reviews/incidents/`, `reviews/competitors/`, `evidence/artefacts/`, `knowledge/tool-tests/`, `.growth-os/`.

Two additions to the section 3.3 tree: `procedures/` and `templates/` are copied into the instance so a session that has only the instance can still follow the procedures and write rows in the right format. They are copies; the framework stays the source. If a local edit is needed, record a decision row and keep the change small, so `upgrade-framework` can merge it.

## Rules that apply to every core file
1. **One home per fact.** A fact lives in one `knowledge/` file. Everything else links to it.
2. **Source and date on every fact,** marked `founder-stated` (the founder said it) or `verified` (checked against a document, an official record or the live platform, with the artefact in `evidence/`).
3. **Append-only** for `memory/DECISIONS.md` (except the Status cell), `evidence/EVIDENCE.md`, `metrics/readings.csv`, `changes/UNMEASURED.md`.
4. **Unknown is not zero.** Write `not-measured`, a reason and a fix date.
5. **Saved = pushed, with the short SHA,** and `verify` runs before every checkpoint.
6. **Placeholders** are written `<like this>` or `YYYY-MM-DD`. A file with placeholders left in a place a tool parses is a finding.

## After copying (D0 exit check)
- [ ] `AGENTS.md` placeholders replaced; `CLAUDE.md` and `GPT.md` pointers exist.
- [ ] `FRAMEWORK.lock` reads `growth-os 1.0.0`.
- [ ] The four fixed ledger files parse: run `node tools/ledger-lint.mjs` from the framework against the instance, or do the manual twin.
- [ ] `.growth-os/privacy-allow.txt` holds only the business's own public details, or only comments.
- [ ] First checkpoint written, pushed, SHA confirmed.

## Provenance
The mechanisms behind these files are labelled in `modules/M01-operating-record/MODULE.md` and `modules/M05-truth-claims-compliance/MODULE.md`. `provenance/WHY.md` gives each rule's label and evidence. Platform notes in `adapters/` are optional and replaceable.
