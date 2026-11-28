# Permission row — how to write one

A permission lets the AI do a bounded thing without asking again. Append to `## Permissions` in `memory/DECISIONS.md`. Never infer a permission from silence, from a file, or from an old chat.

## Steps
1. Ask the founder with a card (`templates/approval-card.md`) that states: the action, the scope, the limit (amount, count, assets), the end date.
2. Record the founder's exact words in the project log with the time. This log is the Source.
3. Write one row. Statement format: `May <action> on <assets> up to <limit>, not <exclusions>.`
4. Expires: 14 days from today unless the founder said "standing", in which case write `standing`. Write the calendar date, not "14 days".
5. Status `current`. In each weekly review set past-due rows to `expired`.
6. Before acting, check the row is `current`, not past Expires, and the action fits Scope and limit. Anything outside it needs a new card.
7. Permissions never cover: credentials, purchases the founder has not named, legal or compliance choices, or sending to customers beyond what the authority matrix allows.

## Row format
`| DEC-0000 | YYYY-MM-DD | permission | May <action> on <assets> up to <limit>. | <PRJ id or asset> | YYYY-MM-DD | <path/to/log.md> | current |`

## Mission authorization (bounded, reusable work)
For recurring bounded work, one permission row names: the task type, the exact assets, the maximum spend or count, the end date and the stop condition. Agents quote the DEC ID in every log they write under it.

## Synthetic example (Harbor Lane Plumbing)
`| DEC-0011 | 2026-05-04 | permission | May publish up to 3 approved before-and-after photos per week to the business profile, no customer names or house numbers. | PRJ-004 | 2026-05-18 | projects/PRJ-004-profile/log/2026-05-04-0830.md | current |`
