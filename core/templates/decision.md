# Decision row — how to write one

Use for a founder decision, a standing rule or a correction. Append the row to the right section of `memory/DECISIONS.md` (`## Decisions` or `## Rules`). Do not use this for permissions (see `templates/permission.md`) or the authority matrix.

## Steps
1. Find the founder's words in a log. If they are only in chat, copy them into today's project log first (quote, with time). The Source cell points to that log.
2. Write one sentence in Statement that a stranger could act on. No "as discussed".
3. Take the next DEC number from the highest in the file.
4. Set Scope (project ID, module, asset or `all`) and Expires (`YYYY-MM-DD`, `standing` or `-`).
5. Status `current`. If this replaces an older row, set the older row's Status to `superseded by DEC-<new>` (the only allowed edit).
6. Check whether the decision belongs in `knowledge/` as a fact. If so, write the fact there (one home), with source and date, and keep only the decision here.

## Row format
`| DEC-0000 | YYYY-MM-DD | decision | <Statement> | <Scope> | standing | <path/to/log.md> | current |`

## Fields to collect before writing
- What exactly did the founder decide? (quote)
- What does it change or forbid, and for which assets?
- Until when?
- Which row or file does it replace, if any?

## Synthetic example (Kestrel Apparel)
`| DEC-0004 | 2026-03-02 | decision | Launch the first collection with three colourways only; no pre-orders. | PRJ-002 | standing | projects/PRJ-002-launch/log/2026-03-02-0915.md | current |`

## Correction (Missed log) — row format
When the founder says "I already told you", write a `missed` row in `## Missed log`, then fix the cause (a rule, a knowledge file or the router).
`| DEC-0000 | YYYY-MM-DD | missed | Used price band from an old plan; DEC-0004 says otherwise. Fix: pricing-method.md now links DEC-0004. | all | - | <path/to/log.md> | current |`
Close a missed row by setting Status to `withdrawn` only after the cause is fixed and the fix is cited in the next checkpoint.
