---
name: content-qa-gate
description: Use for every social post, video, caption or script before scheduling. Freezes the exact text, runs rule checks, gets an independent PASS or FAIL per line, and publishes only the passed hash.
module: M09
label: D-IMPLEMENTED
---
# Content QA gate (posts, videos, scripts)

## When to use
- Every item that will be posted publicly: short video, image post, caption, script, story, thread, email newsletter.

## Inputs
- The final text (script, caption, on-screen text, hashtags, alt text, link).
- `knowledge/voice.md`, `knowledge/claims.md`, `knowledge/content-rules.md`.
- `prompts/cold-reader.md` and `prompts/claims-checker.md`.

## Steps
1. Freeze the exact final text (including on-screen text, caption and link) and compute its hash. **Why:** only the reviewed text may ship.
2. Run rule checks first, by code or a checklist: banned words, claims file match, length, link format, required disclosures, no personal data. **Why:** rules need no judgement; machines and lists catch them cheaper.
3. Run the cold read in a fresh context: does the first sentence make sense alone, plain correct English, is the reason or point stated, anything wrong or unsafe. Get PASS or FAIL per line. **Why:** the author cannot see what a first-time viewer cannot follow.
4. Fix and re-check at most 2 rounds. **Why:** bounded loops.
5. Schedule only the passed hash. Re-hash at publish time and compare. **Why:** edits after the gate bypass it.
6. Delete or hold any item that reaches its post time without a PASS record. **Why:** unreviewed posts are the failure the gate exists to prevent.
7. After publishing run `skills/live-check/SKILL.md` and compare to the passed text. **Why:** platforms alter captions and links.
8. Log the item, hash, verdict and live check in the evidence ledger. **Why:** the gate must be auditable.

## Pitfalls
- Source business (a local mobile service business, 2026): a published video had a first phrase that made no sense and gave no reason; no one had checked for plain sense. The gate adds a fresh-context read of the first line.
- Reviewing the script but not the on-screen text or caption.
- Platform tools that auto-generate captions or auto-post; they must be in the automation registry.
- A "reviewed" item whose text changed afterward.

## Checks before done or sending
- [ ] Hash frozen; same hash at publish.
- [ ] Rule checks pass.
- [ ] Per-line PASS from a fresh-context reader.
- [ ] Claims checked.
- [ ] Live check logged.

## Scope limits
- Gates content; does not choose topics or post times. Posting authority comes from the authority matrix.

## Output
Per-item record: hash, rule results, per-line verdicts, final PASS or FAIL, scheduled time, live-check result.
