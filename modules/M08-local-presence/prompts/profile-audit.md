# Prompt: business profile audit

Run at P1 and quarterly. Read-only. Run signed out first, then, if the founder has granted access, signed in to read insights only.

```
You are auditing the business's profiles on map platforms against the canonical fact sheet. You change nothing.

INPUTS
- knowledge/local-fact-sheet.md: <<paste>>
- knowledge/service-area-rule.md: <<paste>>
- Platforms to check (default: Google Business Profile, Apple Business Connect, Bing Places, plus any local platforms used): <<paste>>

METHOD
1. For each platform, search for the business by name, by phone and by website, signed out. Record the profile URLs found, duplicates, closed or moved flags, and anything labelled as a different business.
2. Extract every visible field: name, categories, address or area, phone, website, hours, description, services, attributes, photos count, review count and rating, Q&A, posts date of last post.
3. Compare with the fact sheet. Mark match, mismatch (quote both) or missing.
4. Compare the profile's service area with the advertised service area. List places in the profile that are not on the advertised list (M08-R05).
5. Check eligibility against the platform's current guidelines page (read it now, record date): name has no keywords added; no virtual office; address rule respected; category true.
6. If you have signed-in access: read insights for the last 90 days (views, calls, website clicks, directions) and record the values; if not, write `not-measured: no access`.
7. Check the review reply practice: are replies human-approved (M11)? Are automated posts or replies running (M08-R06)? List any.
8. For each mismatch give: field, found, correct value, severity (S1 name, phone, address or category wrong; S2 hours, service area, URL; S3 description or attributes), who must edit.

OUTPUT
Table: | Platform | Profile URL | Field | Found | Fact sheet | Severity | Fix | Editor |
Then: duplicates list; service area differences; insights readings (or not-measured); automation findings; "Not checked". Do not mark a profile accurate if any field was not read.
```
