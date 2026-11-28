# Manual twin: verify

Same checks as [`tools/verify.mjs`](../verify.mjs), done by hand. Do it before every checkpoint and every release. Save the completed copy under `evidence/artefacts/verify-YYYY-MM-DD.md` as evidence when the script cannot run.

Date of check (UTC): ________  Checked by: ________  Instance version (short SHA): ________

Mark each line pass or fail. Any fail blocks the checkpoint or release.

## 1. States and evidence (`state-evidence`)
- [ ] Open `evidence/EVIDENCE.md`. For every row, the Evidence type matches the State claimed: proposed = brief; built = commit, draft-id or file; tested = test-report; reviewed = review; approved = approval; published = live-check; measured = read-back; outcome-accepted = acceptance.
- [ ] Open every `projects/*/PROJECT.md`. For every checked stage `- [x] <state> — EV-nnnn`, the cited EV row exists and its State claimed is that same state. A checked stage with no EV number fails.
- [ ] The project's `state` in the frontmatter has its stage checked.

## 2. Artefacts exist (`artefact-missing`)
- [ ] For every EV row, the Artefact is a file that opens (path under `evidence/artefacts/` or `evidence/live/`), a URL, or (for commit and draft-id rows) a SHA or ID.

## 3. Independent review (`review-independence`)
- [ ] Every `reviewed` row has a Verified by that is not empty and is not the same name as Produced by.
- [ ] Every `tested` row has a Verified by that is not the same name as Produced by.

## 4. Test integrity (`test-integrity`)
- [ ] Open each test report named in a `tested` row. Failed = 0, skipped = 0, todo = 0, cancelled = 0.
- [ ] If not 0: the Notes cite a DEC row that exists in `memory/DECISIONS.md` with Status current and approves the exception.
- [ ] The total test count is not lower than the previous report for the same Item. If lower, the Notes say `reason: ...`.
- [ ] The report is a saved file with counts, not a typed summary.

## 5. Change briefs (`brief`, `readback-overdue`, `brief-overlap`, `published-no-brief`)
- [ ] Every `changes/CHG-*/BRIEF.md` has id, asset, metric, baseline, expected_effect, window_start, window_end, pass_rule, fail_rule, rollback, approval, status.
- [ ] Every brief that is live, reading or closed has approval = a DEC row that is current, or `n/a: <reason>`.
- [ ] Every live brief whose window_end is before today has a `READBACK.md`. Every reading or closed brief has one with id, reading, source, read_on, result, label_result.
- [ ] No two live briefs share an asset with overlapping windows.
- [ ] Every `published` EV row names a CHG brief that exists, or is listed in `changes/UNMEASURED.md`.

## 6. Automation registry (`registry-stale`)
- [ ] Every row with Status `on` has a Last reconciled date within the last 7 days, checked against the platform's own list.

## 7. Privacy (`privacy`)
- [ ] Done: the manual twin [`privacy-guard.md`](privacy-guard.md) is complete and clean.

## 8. Ledgers (`ledger-*`)
- [ ] Done: the manual twin [`ledger-lint.md`](ledger-lint.md) is complete and clean (format, IDs, permissions, append-only).

## 9. Stale projects (`project-stale`)
- [ ] Every open project's `updated` is within its `stale_after_days` (default 14) of today.

## 10. Never-say terms (`never-say`)
- [ ] Read `knowledge/claims.md`, section Never say. Search every file in `evidence/live/` and every `changes/*/copy*` for each term (any capitals). No hits.

## 10b. Claims (`claim-check`, warning only)
- [ ] In every file in `evidence/live/` and every `changes/*/copy*`, find sentences that make a claim: best, number one, leading; guarantee; certified or accredited; a percentage; made in, organic, sustainable, handmade; a rating or review count. Each one must contain the exact text of an approved claim in `knowledge/claims.md`. If not, add the claim (with evidence and a decision row) or remove it. This is a warning: record what you decided.

## 11. Metrics (`metrics`)
- [ ] Open `metrics/readings.csv`. No blank value. No 0 where the note says not measured. Every `not-measured` row has a reason and a fix date (YYYY-MM-DD) in the note.

## 12. Review cadence (`review-cadence`)
- [ ] Newest `reviews/weekly-review-*` is 8 days old or less. Newest `reviews/walk-test-*` is 35 days or less. If a business review exists, the newest is 100 days or less.

## 13. Required files (`instance-structure`)
- [ ] These exist: `memory/DECISIONS.md`, `evidence/EVIDENCE.md`, `knowledge/automation-registry.md`, `knowledge/claims.md`, `metrics/readings.csv`.

Result: pass / fail. Failures and what was done about each: ____________________
