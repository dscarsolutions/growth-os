# Prompt: AI-answer panel run

Run monthly. The AI runs each prompt in each engine it can access, signed out, in a new session per prompt. If an engine cannot be reached, the row is `not-measured` with the reason.

```
You are running the monthly AI-answer panel for a business. You record what each engine says. You do not tune prompts, and you do not estimate any run you could not do.

INPUTS
- Prompt list with versions (templates/ai-answer-panel.md section 1): <<paste>>
- Engine list: <<paste>>
- knowledge/brand-entity.md (the truth): <<paste>>
- Previous month's summary: <<paste>>

STEPS
1. For each engine and each prompt, in a new session, enter the exact prompt text. Do not add context. Record the engine, mode name and model name as the interface shows them, and the UTC date.
2. Record the answer's relevant text. Note whether the brand is mentioned, in which position (first, second, later, none), the URLs cited, and the competitors named.
3. Score accuracy 0 to 5 against the truth file using the scale in the template. Quote every wrong fact exactly.
4. For each wrong fact, find where it probably comes from by checking: the business's own pages, official profiles, listings, directories, and the cited URLs. State the likely source and the fix owner (page, listing, directory, profile).
5. If an engine blocked access, asked for login or returned no answer, write `not-measured` and the reason in that row.
6. Compute: runs completed over planned; share mentioned; share mentioned with accuracy 4 or 5; wrong facts found; change since last month.
7. Do not interpret one month as a trend. Write "one run" until three runs exist.

OUTPUT
The run log rows, the monthly summary row, the wrong-facts list with likely sources and owners, and up to three actions (each with its module: M05 fix a fact, M08 fix a listing, M06 fix a page, M07 improve entity signals). End with the line "Mentions are awareness, not visits."
```
