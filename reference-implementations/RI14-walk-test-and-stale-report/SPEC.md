# RI14 — Walk-test runner and stale-status report

`[D-IMPLEMENTED]` Built and used in the source business; no outcome measured. Stack-neutral spec. Example: [`example/portfolio.mjs`](example/portfolio.mjs), built on [`tools/walk-test.mjs`](../../tools/walk-test.mjs) and [`tools/stale-report.mjs`](../../tools/stale-report.mjs).

## Capability
Two measures of whether the record can be trusted. The walk test asks a fresh AI session five questions that only the instance's own files can answer, and scores the answers against a key it never saw. The stale-status report lists every status that has outlived its limit. A generated portfolio page shows all projects at a glance.

## Inputs
- The instance files: `projects/*/PROJECT.md` and `GOAL.md`, `memory/DECISIONS.md`, `evidence/EVIDENCE.md`, `knowledge/automation-registry.md` and `claims.md`, `changes/*/BRIEF.md`, `plan/LEVEL.md` and `activation.md`.
- A seed (for repeatable question choice), the pass bar (default 4 of 5) and today's date.
- For the walk test: a tester (a fresh session with access to the instance files only) and its written answers.

## Outputs
- A walk-test sheet (5 numbered questions, no answers) and a separate answer key file.
- A dated score file `reviews/walk-test-YYYYMMDD.md` with tester, bar, score, result and a row per question with the source file.
- A stale-status report: for projects (older than `stale_after_days`), automations marked `on` (not reconciled in 7 days), live changes (window ended, no read-back) and permissions (expired, or expiring within 7 days).
- A portfolio table: project, title, state, stages done, updated, status.

## Rules
1. **Questions come from the files.** Each question is built from a fact in the record. If fewer than five questions can be built, the record is too thin: report it and do not run the test.
2. **The key is held apart.** The key is saved in a separate file the tester must not read. The bar is written into the key before the run.
3. **Fresh session.** The tester has no memory of earlier work and may use only the instance files. "Not in the record" is a valid answer and scores as wrong, so gaps become visible.
4. **Scoring.** Automatic scoring requires the answer to contain the key's required facts; a human may instead mark answers by hand. Below the bar means: fix the file named in the Source column, then run a new test with a fresh session.
5. **A dated file proves the run.** The score file is the evidence; a walk test with no file did not happen. Run it monthly and at the end of each level.
6. **Stale means over its own limit.** Limits come from the file (`stale_after_days`, default 14) or the fixed rules above. Closed projects are not stale. An invalid date is reported, not ignored.
7. **Generated pages are not edited by hand.** The portfolio is rebuilt from the project files.
8. **Exit codes.** 0 when the sheet is written or the score meets the bar or nothing is stale; 1 otherwise.

## Acceptance tests
1. The sheet has exactly five questions and contains no answer text.
2. The same seed gives the same sheet.
3. A thin record returns an error, not a sheet.
4. Perfect answers score 5/5 and pass; blank or "not in the record" answers score 0; manual marks override automatic scoring.
5. The score file holds tester, bar, score and a PASS or FAIL.
6. A project older than its limit, an `on` automation not reconciled in 7+ days, a live change past its window with no read-back and an expired permission are each flagged; fresh items are not.
7. A permission expiring within 7 days is shown as "expires soon" but does not fail the report.
8. The portfolio shows stage progress and flags stale projects.

## Adapting to other stacks
Question builders are small functions over parsed tables and frontmatter; replace them with ones that read your own record. Keep the separate key, the fixed bar and the dated score file.
