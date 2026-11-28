# RI03 — Environment-gated indexing and tags

**Provenance:** `[D-IMPLEMENTED]` Built and used in the source business (a local mobile service business, 2026); no outcome measured.
**Module:** [M06 Website and technical](../../modules/M06-website-technical/MODULE.md), [M03 Measurement and attribution](../../modules/M03-measurement-attribution/MODULE.md).
**Example:** `example/gate.mjs`, tests in `example/gate.test.mjs`.

## Capability
One function decides whether the running site is production or preview. Everything environment-dependent reads that result: robots meta, robots.txt, sitemap, analytics and ad tags, and where forms send data. Previews are never indexed, never send tags, and never deliver real form data to the real inbox or CRM.

## When to use
Any site that has a staging, preview or draft URL, which includes most hosted platforms (password-less preview links, theme previews, branch deploys).

## Inputs
`deployEnv` (flag set by the deploy), `host`, `productionHosts` (allow list of real hostnames).

## Outputs
`env`, `indexable`, `robotsMeta`, `robotsTxt`, `emitSitemap`, `tagsEnabled`, `formMode` (`real` or `sandbox`), `canonicalHost`.

## Rules
1. Production requires both the flag and an allow-listed host. Anything else is preview (fail closed).
2. Preview: `noindex, nofollow`, `Disallow: /`, no sitemap, no tags, sandbox form sink.
3. Production: indexable, sitemap listed in robots.txt, tags on, real form target.
4. The decision is made in one place; no page decides for itself.
5. RI02 verifies the built output of both modes.

## Edge cases
- New domain or domain change: update `productionHosts` first, in the same change, or the live site goes noindex.
- `www` and non-`www`: list both; redirect one to the other.
- A preview shared with a customer: stays noindex; password-protect it if content is sensitive.

## Acceptance tests (in words)
1. Production only with flag plus allow-listed host (case-insensitive).
2. Missing flag, missing host, empty allow list, or a preview host each give preview.
3. Preview: noindex, disallow-all robots, no sitemap, no tags, sandbox form target.
4. Production: indexable, robots with sitemap line, tags rendered, real form target.

## Implement on hosted platforms without code
1. Find the platform's "hide from search engines" or password/preview setting and confirm it is on for every non-live theme, draft or staging copy.
2. Install analytics and ad tags only on the live site; disable or remove them on duplicates.
3. Point test forms and checkout on previews to a test inbox or the platform's test mode.
4. After going live, fetch the live robots.txt and homepage and confirm index is allowed; record in the evidence log (live-check).
