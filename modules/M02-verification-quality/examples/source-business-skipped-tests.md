# Example — "18 tests pass" with 6 skipped

*Example from the source business (sanitised).* Source business: a local mobile service business, 2026.

## What happened
The source business kept a test suite of 18 search-related checks for its website: title length, description length, schema validity, banned words and similar. The checks read the built output of the site. Change notes for several releases said "18 pass".

When the suite was run without a prior build, 6 of the 18 tests skipped silently, because the built output did not exist. The summary line still read as a pass. A page description that was too long reached production, and a second fix was needed.

## Why it happened
- The tests ran only on a developer machine, not in an automated build step, so nothing blocked a release.
- A skipped test is reported as neither passed nor failed, and the change notes quoted only the headline.
- The tests had no rule that "built output missing" is a failure.

## What the framework changes
- Tests run after the build in CI or the host's build step (M02-R10, M02-R20).
- A skip counts as a failure unless it is in the skip register with a reason and founder approval.
- The test count may not drop between runs without a recorded reason.
- Guard tests fail, rather than skip, when the build is missing (RI02).
- The test report carries three counts (passed, failed, skipped). A claim "tests pass" without the counts is not evidence.

## Detection in practice
`verify` compares the newest test report with the previous one. In this case it would have shown `skipped = 6` and an error, before the page was released.
