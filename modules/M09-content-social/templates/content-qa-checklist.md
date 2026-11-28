# Content QA checklist and gate log (M09-R06)

Use for every script, on-screen text, title and caption before it is scheduled. The reviewer must be a different model or vendor than the writer, in a fresh context.

## The five criteria
1. **Plain, correct language.** No jargon the viewer would not know. No grammar or spelling errors. Reads aloud naturally.
2. **Common sense.** The hook makes sense read alone. Each sentence follows from the one before. No circular lines (a closing line that repeats the hook as if it were a reason).
3. **A clearly stated WHY.** The viewer learns why this matters (what goes wrong, what they gain) within the first seconds or first line.
4. **Hedged accuracy.** No universal claims ("always", "every", "finds the cause"). "Some", "may", "often" where the evidence is partial. No single cause assumed. No outcome promised.
5. **Business rules.** Matches `knowledge/claims.md` and its Never say list; no price, discount, delivery date or availability that is not approved; no personal data; music, likeness and AI-label rules met (M09-R20 to R23); the disclosure line present where a material connection exists.

## Verdict layout (the reviewer returns exactly this)
```
VERDICT: PASS | FAIL
ITEM: <asset id>
TEXT REVIEWED (exact): <final text>
FAILED CRITERIA: <numbers, or "none">
FAILING LINE(S): <quote each>
EXACT REWRITE: <replacement text for each failing line, or "none">
```

## Rules of the gate
- Only a PASS on the exact final text counts. Any later edit (even shortening a title for a platform limit) needs a new PASS.
- Maximum 2 fix rounds per item; then drop the item or escalate to the founder.
- Items scheduled without a PASS are fixed or deleted before the cutoff time on their posting day. Default cutoff: 4 hours before the slot (set in `knowledge/content-rules.md`).
- The first time the gate is switched on, run it over everything already scheduled.

## Gate log (append-only; one row per verdict)
| Date (UTC) | Asset | Platform(s) | Writer | Reviewer (model) | Round | Verdict | Failed criteria | Text hash | Scheduled? |
|---|---|---|---|---|---|---|---|---|---|
| YYYY-MM-DD | KA-0001 | IG, TT | model A | model B | 1 | FAIL | 3, 4 | a1b2c3d4 | no |

Text hash: the first 8 characters of a hash of the exact final text, so a later edit is detectable.
