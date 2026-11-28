# RI02 — Built-output guard tests

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026); no outcome measured. Defect observed in the original and fixed here: its guard tests were skipped silently when the build output folder was missing, so a missing build looked like a pass.
**Module:** [M06 Website and technical](../../modules/M06-website-technical/MODULE.md), [M02 Verification and quality](../../modules/M02-verification-quality/MODULE.md) (test integrity).
**Example:** `example/guard.mjs`, tests in `example/guard.test.mjs`.

## Capability
Check the files that will actually be served, not the source. The guard fails the run when the build output is missing or empty. It never skips.

## When to use
Any site with a build step. For hosted builders with no build output, run the same checks against a crawl or export of the live pages (point the guard at the exported HTML folder).

## Inputs
Path to the build output folder; options: `mode` (`production` or `preview`), title and description length ranges, `bannedWords`, `allowRatings`.

## Outputs
A list of problems (empty means pass). A missing or empty folder throws `BuildOutputMissingError`.

## Rules
1. Missing or empty build folder is a failure. Do not write `skip`, `todo`, or an early `return` for this case. Test integrity rules: [`verification/TEST-INTEGRITY.md`](../../verification/TEST-INTEGRITY.md).
2. Every indexable page has a unique title and description within the length ranges.
3. Canonical is present and an absolute https URL.
4. Exactly one `h1`.
5. Every JSON-LD block parses and each node has `@context` and `@type`.
6. No rating or review markup unless explicitly allowed (a verified source exists).
7. No banned word or phrase (from the claims file never-say list, M05) appears in visible text.
8. Pages marked noindex are skipped for content checks only.
9. Preview mode: every page has noindex, robots.txt disallows all, no sitemap is shipped.
10. Production mode: sitemap present.

## Edge cases
- The build runs in CI before tests: make the build a required step, not an optional one.
- Pages generated at request time: export them to a folder first or test the live URL list.
- An approved skip must be listed with a reason and founder approval (AGENTS.md rule 4); this guard has none.

## Acceptance tests (in words)
1. Pointing the guard at a folder that does not exist throws, it does not return an empty list.
2. An empty folder throws.
3. A clean build returns no problems.
4. A bad build reports: wrong h1 count, unparsable JSON-LD, non-absolute canonical, short title, duplicates, rating markup, a banned word.
5. Preview mode flags indexable pages, a permissive robots.txt and a shipped sitemap, and passes a correct preview.

## Implement on hosted platforms without code
1. Export or crawl the live site into a folder of HTML pages (the platform's export, or a crawler the AI can run).
2. Ask the AI to run the guard against that folder and paste the output into the evidence log.
3. If the export step fails, treat the check as failed, not as passed.
4. Schedule the check weekly and after every theme or app change.
