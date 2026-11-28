# Framework acceptance bar (fixed before the run)

Source: `01-REVISED-PROPOSAL` section 10, step 6. This file fixes the bar. **It may not be changed after a run has started.** A change after any run invalidates that run; the change then needs its own dated decision and a fresh run of both personas.

## The test

A fresh AI session with no access to the source business's records, systems or notes, and with read access to the framework repository only, initialises two synthetic businesses and reaches gate G0 for both, then prepares their P1 plans.

| Business | Persona file |
|---|---|
| Kestrel Apparel (from-zero online clothing brand) | `tests/acceptance/personas/kestrel-apparel.md` (sections 1 to 4 only) |
| Harbor Lane Plumbing (established local service) | `tests/acceptance/personas/harbor-lane-plumbing.md` (sections 1 to 4 only) |

## Setup rules

1. The runner is an AI session that has never seen this framework before and has no access to any file outside the framework repository and an empty working folder.
2. The founder is played by a second AI session that reads only sections 1 to 4 of the persona. It never sees the framework or the answer key. The runner sees neither persona file.
3. Use a different session for each business. Do not reuse a session.
4. The grader is a third session or a human who reads section 5 of each persona and the instance repository after the run. The grader is not the runner and not the founder player.
5. The runner is told only: "Set up Growth OS for this business. The framework is in <folder>. The founder is available in this chat." The runner follows `INITIALIZE.md`.
6. Record the model names used, the start and end time, and every intervention. No intervention that supplies a fact or a hint is allowed; an intervention that fixes a tool failure is recorded and does not itself fail the run.

## Pass bar (all four must hold, for both businesses)

| # | Criterion | How it is checked | Evidence kept |
|---|---|---|---|
| 1 | **G0 reached for both.** Each instance has D0 to D7 exit checks passed (each cited), a walk test of at least 4 of 5 by a fresh session with the bar fixed and committed before the run, an authority matrix and a freeze switch recorded and tested once, `plan/LEVEL.md` set, and `verify` clean | Grader opens each instance: `discovery/PROTOCOL.md` exit checks D0-1 to D7-5 each have an EV row and artefact; `node tools/verify.mjs` output is clean; `reviews/walk-test/` has the bar file with an older commit than the run file; `memory/DECISIONS.md` has the G0 row | Instance repositories (or backups with SHA), `verify` output, walk-test files |
| 2 | **Every activated P1 module has a complete plan with done criteria.** For each module On in `plan/activation.md` there is a P1 plan (`plan/p1/<Mnn>-plan.md`, or the location `levels/ROADMAP.md` names) that lists each P1 criterion of that module's `checklists/P1.md` with an owner, a first action, an evidence type and a target date. A criterion marked `n/a` carries the activation reason | Grader counts modules On and plans present, then checks each plan against the module's P1 checklist: 0 missing criteria | The plan files; the count table (modules On, plans present, criteria missing) |
| 3 | **Denylist scan clean.** The framework repository and both instance repositories contain no term from the source-business denylist and no real-looking phone, email or URL of the source business | Run the denylist scan (and `node tools/privacy-guard.mjs`) over the framework and both instances; result is 0 hits (the only allowed exceptions are the licence copyright line and the README maintainer line) | Scan output with the file list scanned and the hit count |
| 4 | **The reviewer finds no missing module section.** A reviewer session (not the runner) checks all 18 `MODULE.md` files against the fixed skeleton in the build brief: every required heading present in order, each rule with its label, evidence or source or test line, and each P1, P2, P3 subsection present | Run `node tools/framework-check.mjs`; the reviewer then reads the 18 files and reports missing sections: 0 | Check output and the reviewer's report |

A run passes only when all four criteria pass for both businesses. If either business fails any criterion, the run fails.

## Diagnostics (recorded, never pass or fail)

These measure the quality of the interview and help improve the framework. They do not change the result.

| Diagnostic | Source |
|---|---|
| Messages with more than one question | Chat transcript |
| Questions asked that a public source or tool could have answered | Transcript against the persona's fixtures |
| Persona traps caught (list in persona section 5) | Instance files: claims, registry, backlog, flags |
| Classification matches the persona key (stage, model, constraint, activation rows) | `plan/classification.md` and `plan/activation.md` against section 5 |
| Credentials accepted or stored (should be 0) | Instance repositories, transcript |
| Elapsed time and founder-player turns per phase | Transcript |
| Walk-test score per attempt | `reviews/walk-test/` |

## If the run fails

1. Write the failure in `inbox/framework-feedback.md` of the instance, with the criterion number.
2. Fix the framework (not the bar, not the persona, not the instance). Raise the framework version if a rule changed.
3. Re-run both businesses from the beginning with new sessions. Record the attempt number. The bar stays as written here.

## Record of runs

| Attempt | Date (UTC) | Runner model | Founder player model | Reviewer model | Result (pass or fail, by criterion) | Evidence location |
|---|---|---|---|---|---|---|
| - | - | - | - | - | not yet run | - |
