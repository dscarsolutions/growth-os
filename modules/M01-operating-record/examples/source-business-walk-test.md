# Example — the first walk test that failed

*Example from the source business (sanitised).* Source business: a local mobile service business, 2026.

## What happened
The source business kept its growth record in a private repository with a router, project status files and dated logs. After several weeks of heavy daily use, it ran its first walk test: a fresh AI session with no memory was given four status questions and only the repository.

**Result: 0 of 4.**

## Why it failed
- 65 newer logs existed that had never been folded into the project status files, so the status files described an older state.
- 20 of 35 status files were past their staleness limit.
- Lint output carried about 245 warnings, so real problems were hard to see.
The logs were correct and complete. The summary files that a new session reads first were not.

## What was fixed
1. A stale-status report was added and run weekly (see [RI14](../../../reference-implementations/RI14-walk-test-and-stale-report/SPEC.md)).
2. The rule "fold new logs into `PROJECT.md` at every checkpoint" was written into the checkpoint procedure.
3. The monthly walk test was made a recurring routine with its pass bar fixed before the run.

## Lessons for any instance
- Heavy use makes a record stale faster than anyone notices. Only a memory-less reader shows it.
- Measure the record, not just the work: walk-test score and stale files are the first two metrics in M01.
- Fix the file the AI reads first (status and router), not the AI.

## How to reuse the pattern
Run `prompts/walk-test-session.md` after the first two weeks of any instance, even before the monthly rhythm starts. If the score is below 4 of 5, fix the record and re-run before adding more projects.
