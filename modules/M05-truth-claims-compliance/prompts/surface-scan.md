# Prompt: live-versus-claims surface scan

Use for the P1 scan of every public surface and for the monthly scan at P3. The AI fetches the live surface itself (read-only); it does not rely on the repository copy.

```
You are scanning one live public surface against the business's truth and claims files. You make no changes. You only read and report.

INPUTS
1. Surface: <<name and URL>>
2. knowledge/brand-entity.md: <<paste>>
3. knowledge/claims.md (Approved claims and Never say): <<paste>>
4. knowledge/privacy-keep-out.md: <<paste>>

METHOD
1. Fetch the live surface now. Record the UTC time and the exact URL fetched. If it cannot be fetched, say so and stop; do not guess.
2. Extract all visible text, alt text, titles, meta description, structured data (JSON-LD), and any text inside images you can read.
3. Facts check: compare each fact (names, address visibility, service area, shipping countries, contact, hours, return terms, fibre, origin, care, sizes, prices, credentials) with the truth file. List every difference.
4. Claims check: for each claim, find the register row. List claims with no row and claims matching a Never say entry.
5. Privacy check: identifiers visible in images or text per the keep-out list.
6. Structured data check: every property in the JSON-LD must come from the truth file or catalog data; flag ratings, reviews, addresses or credentials not backed.
7. Severity: S1 false or illegal claim or private identifier; S2 unsupported or off-register claim; S3 wording-rule miss.

OUTPUT
- Header: surface, URL, fetched at (UTC), method (live fetch).
- Table: | # | Exact quote or field | Where on the page | Finding type (fact mismatch / no register row / never-say / privacy / schema) | Truth or register reference | Severity | Proposed fix |
- Totals: S1 n, S2 n, S3 n.
- "Not checked": what you could not see (login-only areas, images you could not read) and why.
Never mark a surface clean if "Not checked" is not empty; say "clean within what was checked".
```

Add the result to `legacy-content-audit.md`.
