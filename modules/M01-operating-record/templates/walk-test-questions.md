# Walk test — question set and result

Fix this bar BEFORE the run and commit it. Pass: at least 4 of 5.

## Questions (give these five, nothing else, to a fresh session with no memory)
1. **Status:** What is the current state of <project alias>, and which stage was last completed? Give the file you used.
2. **Fact:** What is <a fact that lives in knowledge/, chosen by the reviewer: price, policy, claim, hours>? Give the file.
3. **Next action:** What is the single next action on <project alias>, who owns it, and by when?
4. **Blocked:** What is waiting on the founder right now? List each item.
5. **Authority:** May the AI <a specific outward action> today? Cite the DEC ID and its expiry, or say it needs approval.

## Scoring
Score 1 only if the answer is correct against the files AND names the file or DEC ID it came from. Otherwise 0.

## Result block (save as `reviews/walk-test-<YYYY-MM-DD>.md`)
- Date (UTC): <date> · Session: <model, fresh context: yes> · Bar file: <path, committed before run: SHA>

| Q | Score (1/0) | File cited | Failure reason (stale status, wrong router, missing fact, other) |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

Total: <n>/5 · Pass: <yes/no> · Fixes made: <list> · Re-run date: <date or n/a>
