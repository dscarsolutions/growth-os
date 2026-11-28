# RI13 — Verification blocks runner

`[D-IMPLEMENTED]` Built and used in the source business; no outcome measured. Stack-neutral spec. Example: [`example/runner.mjs`](example/runner.mjs).

## Capability
Work is split into small blocks. Each block's output is trusted only after code checks pass and a separate reviewer with a fresh context agrees. A failing block gets at most two fix rounds, then goes to the founder. Output that has not been verified is never passed to the next block.

## Inputs
- An ordered list of blocks. Each block has: an ID, written criteria for the reviewer, an author step that produces the work, one or more named code checks, and an optional size limit.
- A judge function (the fresh-context reviewer). In tests it is a stub.
- Fix-round limit (never more than 2).

## Outputs
- A report: overall status (`verified` or `escalated`), and for each block its status (`verified`, `escalated` or `not-run`), attempts, fix rounds and the history of code problems and judge findings.
- A map of verified outputs.
- An escalation message when a block is not verified within the limit. A plain-text version of the report can be saved as evidence (type `test-report` or `review`).

## Rules
1. **Small blocks.** A block's work may not exceed its size limit (default 4000 characters). Oversized work fails and must be split.
2. **Code before judge.** Every block needs at least one code check (parsing, counts, forbidden words, links, schema). A block with none is rejected before anything runs. If any code check fails, the judge is not asked; the problems go back to the author. A check that throws counts as a failure.
3. **Fresh-context judge.** The judge receives exactly three things: the block ID, the criteria, and a frozen copy of the work. It never receives the author's notes, conclusion, history or earlier attempts. A judge that throws or returns anything other than `pass` counts as a fail.
4. **Max 2 fix rounds.** Attempt 1 plus at most two fix rounds (three attempts). Feedback to the author is the list of problems from the last attempt. An author step that throws is treated as a failed attempt.
5. **Escalate, do not loop.** After the limit the block is `escalated`, the run stops, later blocks are `not-run`, and the report says to ask the founder.
6. **Only verified outputs flow on.** Later blocks see the outputs of blocks that passed, never an unverified or failed one.
7. **Unique IDs and validation up front.** Bad block definitions throw before any author step runs.
8. **The reviewer is not the author.** In a real deployment the judge is a different model or a fresh session (see [`skills/independent-review/SKILL.md`](../../skills/independent-review/SKILL.md)).

## Acceptance tests
1. A block that passes its checks and the judge is verified on the first attempt.
2. A failing code check never reaches the judge.
3. Success on the second fix round is verified; the author sees the feedback.
4. Three failures escalate; exactly three attempts ran; the next block did not run.
5. Asking for ten fix rounds still stops at two.
6. The judge input has exactly `blockId`, `criteria`, `work`, is frozen, and holds no author notes.
7. A throwing judge, author step or check is a failure, not a pass.
8. Later blocks see only verified outputs.
9. An oversized block fails; a block without checks, without criteria or with a duplicate ID is rejected up front.

## Adapting to other stacks
The runner is plain control flow, so it ports to any language or to a workflow tool. Keep the order: author, code checks, judge, fix round, escalate. Save the report with the work as evidence for the `tested` or `reviewed` state.
