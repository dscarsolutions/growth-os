# M01 — Operating record and governance

> **Applies to:** every business model and stage · **Default levels:** P1 (core), P2 (walk-test rhythm, Missed-log closure), P3 (mission authorizations, generated views) · **Depends on:** none (M02 verifies this module) · **Framework version:** 1.0.0

## 1. Purpose

Let any AI, in any session, know the business's facts, decisions, permissions and status without being told again, and keep that record honest. The record is a private repository of plain Markdown files. It is the only shared memory. Chat history, an agent tool's private memory and the founder's recollection are not the record.

The business problem: AI sessions start blank. Without a record, each session re-asks the founder, acts on stale plans, repeats corrected errors and claims progress nobody can check. This module fixes that with files, a router, an append-only ledger, staged status with evidence, and a monthly test that proves a memory-less session can recover the truth.

## 2. When it applies

Always. Every business, every model (e-commerce, local service, service-area, B2B, professional service, SaaS or app, creator, hybrid), every stage.

**From zero:** the record is created at discovery phase D0 and is nearly empty. Fill `knowledge/` as discovery answers arrive. Write the Authority matrix at D6. The first walk test is at D7. Start the ledger on day one, because early decisions are the ones that get forgotten.

**Existing business:** at D0 also import what exists: current plans, price lists, policies and open promises go into `knowledge/` as `founder-stated` or `observed` facts with their source and date. Do not copy old documents wholesale. Copy the facts, then point to the original. Mark anything unverified as unverified.

**By main constraint:**
- *Founder attention:* cap founder decision cards per week (rule M01-R13). This is the most important setting.
- *Demand, capacity, inventory, cash:* no change to the module. These constraints change what the facts say, not how the record works.

**If you believe the module does not apply:** it does. The smallest valid version is three files: `AGENTS.md`, `memory/DECISIONS.md`, one `PROJECT.md`. Start there and add the rest at the next level.

## 3. Rules

### M01-R01 — One private Markdown repository is the only shared memory
`[D-PROVEN]` Keep the business's facts, decisions, plans, logs and metrics in one private repository of plain Markdown and CSV files that every AI surface can read. Do not store state only inside one AI tool, one chat or one account.
- **Why:** a plain file record works with any AI, survives a tool change and can be tested.
- **Evidence:** Source business (a local mobile service business, 2026): in a controlled test, fresh AI sessions without the record passed 1 of 5 real tasks and got 5 of 15 facts right; with the record they passed 4 of 5 (5 of 5 after one fix) and got 14 of 15 facts right, at about 62% of the cost (n = 5, one run).

### M01-R02 — Router file and "read only what the task needs"
`[D-PROVEN]` Put a router file (`AGENTS.md`) at the repository root. It lists the read order, the hard rules and an alias table that maps a short name to one project. For a task, read the router, then the one project named by the alias, then that project's newest 3 logs, then only the `knowledge/` files the task names. Use alias lookup and plain text search, not vector search.
- **Why:** reading everything wastes money and buries the relevant fact; reading too little repeats old errors.
- **Evidence:** Source business (a local mobile service business, 2026): sessions read 3 to 4 relevant files and no irrelevant ones; alias plus text search answered 15 of 16 retrieval tests, so vector search was not needed.

### M01-R03 — Append-only decision ledger with expiring permissions
`[D-IMPLEMENTED]` Record every founder decision, standing rule and permission in `memory/DECISIONS.md` as one table row. Never edit a row. To change one, add a new row and move the old row's Status cell to `superseded by DEC-xxxx`. A permission expires after 14 days unless the founder says "standing". Every permission row's Source points to the log file that quotes the founder. If the ledger and any other file disagree, the ledger wins.
- **Why:** agents acted on old plans and private memories; one authority with a visible history ended the arguments about what was agreed.
- **Evidence:** Source business (a local mobile service business, 2026): built and used, about 150 rows after two weeks; no outcome measured.

### M01-R04 — "I already told you" becomes a Missed-log row, then a rule
`[D-OBSERVED]` When the founder repeats a correction, add a row of type `missed` to the `## Missed log` section naming the row it should have used. Fix the cause: add or supersede a rule, fix the file the AI should have read, or fix the router. Then link the fix row in the Missed-log Source or Notes. Review the Missed log in every weekly review.
- **Why:** repeated corrections are the clearest sign that the record or the router is failing.
- **Evidence:** Source business (a local mobile service business, 2026): about 25 Missed-log entries in 4 weeks; no before-and-after metric exists, so the effect on repeat errors is unknown.

### M01-R05 — Saved means pushed, with the short SHA
`[D-PROVEN]` A checkpoint is complete only when the commit is pushed to the remote main branch and the 7-character SHA is written in the checkpoint file. "Saved locally" is not saved. Run `verify` (M02) before the checkpoint.
- **Why:** a session can end or crash at any time; only pushed work survives a hand-off.
- **Evidence:** Source business (a local mobile service business, 2026): an interrupted hand-off was continued exactly once by a fresh session; later checks found stale checkpoint claims, so the rule needs the verifier (M02).

### M01-R06 — Separate status stages with dated evidence; goals are locked
`[D-PROVEN]` Track every project through separate stages, each with its own dated evidence row (default: the eight evidence states in M02 — proposed, built, tested, reviewed, approved, published, measured, outcome-accepted). A project may use its own stage names if each stage is separate and has evidence (for a product drop: designed, sampled, photographed, listed, live, first sales verified). Tick a stage only when you cite an `EV-` row whose state matches. `GOAL.md` is locked: change it only through a `goal-change` form and a decision row.
- **Why:** one "status: done" hides which steps happened. Separate stages show exactly what is missing. A locked goal stops silent scope drift.
- **Evidence:** Source business (a local mobile service business, 2026): in pilot tests a change that failed review passed after a recorded goal change, and a status-truth task was answered correctly from staged files. The source business used ten stages.

### M01-R07 — Generated status views carry evidence labels
`[D-OBSERVED]` Produce status views (portfolio, catch-up, waiting-on-founder) from the project files, and put an evidence label on every line (`verified: EV-0007`, `claimed, no evidence`, `stale`). Never list an unverified item as working.
- **Why:** a catch-up summary is the first thing a founder trusts. An unlabeled one spreads false confidence.
- **Evidence:** Source business (a local mobile service business, 2026): a catch-up once listed unverified items as working; evidence labels fixed it.

### M01-R08 — Every fact has one home
`[D-IMPLEMENTED]` Keep each business fact (price, hours, claim, policy, address) in exactly one `knowledge/` file. Everywhere else, point to that file. Do not copy facts into skills, procedures, prompts or old documents.
- **Why:** copies drift; the worst contradictions came from facts duplicated inside instructions.
- **Evidence:** Source business (a local mobile service business, 2026): built and used; the worst drift between files came from facts copied into skills and old documents; no outcome measured.

### M01-R09 — Idea inbox that never replaces current work
`[D-OBSERVED]` Capture every new idea as a short file in `inbox/` without starting it. Triage the inbox in the weekly review: start now (only by replacing something, with a decision row), schedule, park, or drop, each with a reason.
- **Why:** capture is easy; triage is where ideas die or get started by accident.
- **Evidence:** Source business (a local mobile service business, 2026): capture worked, but 24 of 29 ideas were never triaged; triage must sit inside the weekly review.

### M01-R10 — A work-in-progress limit enforced only by a rule gets bypassed
`[D-REJECTED]` Do not rely on a written work-in-progress limit alone.
- **Why:** the limit was bypassed by owner exceptions with no cost to the exception.
- **Evidence:** Source business (a local mobile service business, 2026): the limit was bypassed by 7 owner exceptions.
- **Do instead:** keep the limit as a row in the Authority matrix (a number), and make every exception visible: each weekly review lists the exceptions, the project that was displaced and the founder quote. The limit is a decision aid, not a block.

### M01-R11 — Mission authorization: approve once, bounded by scope and date
`[D-OBSERVED]` For recurring bounded work (for example "draft and queue the weekly product emails for approval"), record the founder's approval once as a `permission` row with a Scope that lists exactly what is allowed and what is not, and an Expires date. Agents cite the DEC ID in their run logs. Anything outside the scope needs a new approval. Use the `authorization-records` skill.
- **Why:** asking for the same approval every week trains the founder to approve without reading. A bounded reusable approval keeps both control and speed.
- **Evidence:** Source business (a local mobile service business, 2026): built and used for bounded agent work; no outcome measured.

### M01-R12 — Permission taxonomy: routine needs no approval; six areas do
`[D-IMPLEMENTED]` Routine work (reading, drafting, internal notes, tests, checkpoint commits) needs no approval. These six areas always need approval recorded in the ledger: money (spend, price changes, refunds), customer messages, public content, deploys and releases, accounts and access, and legal or business rules. The Authority matrix section states, per area, "AI acts alone", "needs approval" or "never".
- **Why:** a short, fixed list is easy to remember and to audit.
- **Evidence:** Source business (a local mobile service business, 2026): used as the working permission model; no outcome measured.

### M01-R13 — Founder communication: one decision per card, recommendation first
`[D-OBSERVED]` Ask the founder for decisions with one card per decision: recommendation first, the reason in two lines, a yes/no choice, a default if no answer. Respect quiet hours. Send status as short tables. Never ask what the record or a tool can answer. Set a weekly cap on cards in the Authority matrix and batch within it. Use the `founder-decision-cards` and `status-update-tables` skills and `templates/decision-card.md`.
- **Why:** founder attention is the scarcest resource in a small business; every unnecessary question spends it.
- **Evidence:** Source business (a local mobile service business, 2026): adopted as the working format; the source business's main growth limit was the founder's hours, not demand. No before-and-after metric.

### M01-R14 — Working with AI: fix the context, not the AI
`[D-IMPLEMENTED]` Follow five rules. (1) When the AI errs, fix the file or router it should have read, not only the answer. (2) Prototype before building. (3) Fix the process before buying a tool. (4) Work in short supervised loops, with the founder seeing output at each loop. (5) Fence autonomy: an AI acts alone only inside written permissions. Use the `working-with-ai` skill and `core/procedures/working-with-ai.md`.
- **Why:** most AI errors are context errors; tools do not repair a broken process.
- **Evidence:** Source business (a local mobile service business, 2026): written as standing rules and applied; no outcome measured.

### M01-R15 — Monthly walk test: a memory-less session recovers status from files alone
`[D-PROVEN]` Once a month, start a fresh AI session with no memory and no hints, give it the five questions in `templates/walk-test-questions.md` (status, facts, next action, blocked items, authority), and score its answers against the files. Fix the pass bar in a file before the run. Pass is at least 4 of 5. Fix failures in the record, then re-run. Use the `walk-test` skill, RI14 and `prompts/walk-test-session.md`.
- **Why:** the record goes stale under heavy use, and only a memory-less reader shows it.
- **Evidence:** Source business (a local mobile service business, 2026): the first run scored 0 of 4 because 65 newer logs had not been folded into the status file; 20 of 35 status files were stale at that time.

### M01-R16 — Context management: hand off early; answer from the record
`[D-OBSERVED]` Hand off to a fresh session at about 60% of the context window: write a checkpoint, push it, start a new session from the router. Answer from the record, never from private memory. If private memory and the record disagree, the record wins and the Missed log gets a row.
- **Why:** answer quality drops as context fills, and a private memory can hold stale facts nobody can inspect.
- **Evidence:** Source business (a local mobile service business, 2026): adopted as a working rule; no measured effect.

### M01-R17 — Portability: method and memory live in the repository
`[D-IMPLEMENTED]` Keep skills, procedures and memory as files in the repository, not only inside one agent tool or account. Each AI surface gets a one-line pointer file (`CLAUDE.md`, `GPT.md`) that says "read `AGENTS.md`".
- **Why:** a tool change or an account loss must not delete the business's method.
- **Evidence:** Source business (a local mobile service business, 2026): about 43 skills existed only inside one tool and would have been lost with it; no outcome measured.

### M01-R18 — Weekly review with idea triage and lesson promotion
`[D-OBSERVED]` Every week, complete `templates/weekly-review.md`: status table, ideas triaged, Missed-log rows closed, WIP exceptions, registry reconciliation (M18), unmeasured changes (M04), lessons promoted to rules. Save it as a dated file. A review that is not a file did not happen.
- **Why:** the loop that turns errors and ideas into rules only works if it runs on a schedule.
- **Evidence:** Source business (a local mobile service business, 2026): no dated weekly-review output was found; plans went stale.

### M01-R19 — A product brief that every agent reads first
`[D-IMPLEMENTED]` Keep one brief in `knowledge/` with the audience, the purpose metric, the positioning in one sentence, the never-say list (or a pointer to `knowledge/claims.md`) and the approved claims pointer. The router tells every agent to read it before any content or site work.
- **Why:** agents that skip the brief invent audience, claims and tone.
- **Evidence:** Source business (a local mobile service business, 2026): built and used by all content and site agents; no outcome measured.

### M01-R20 — Short repository working rules; one task-status system
`[D-IMPLEMENTED]` Keep the working rules for agents to one page in `AGENTS.md`. Use one task-status system (the `state` field and Stages in `PROJECT.md`), not two. If a second tracker exists, either retire it or make it read-only and generated.
- **Why:** two trackers drift apart and each AI trusts a different one.
- **Evidence:** Source business (a local mobile service business, 2026): built and used; two status systems had existed side by side and disagreed; no outcome measured.

### M01-R21 — Baseline toolkit setup with pinned versions and a verify step
`[D-IMPLEMENTED]` When installing shared skills or tools for the AI, record each one's name, source and a pinned version or content hash in the repository, and run a verify step after installation that confirms the hashes. Add a tool only through the tool value test (M16).
- **Why:** an unpinned skill can change under you and break or leak.
- **Evidence:** Source business (a local mobile service business, 2026): built and used for the baseline toolkit; no outcome measured.

### M01-R22 — Secure the record: two-factor sign-in and a backup admin
`[EXT]` Keep the repository private, require two-factor sign-in for every account with write access, and name a backup administrator who can recover the repository if the founder cannot.
- **Why:** the record holds the whole business; losing access or leaking it is a business-level incident.
- **Source:** GitHub Docs, "Securing your account with two-factor authentication" (https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa) and "Setting repository visibility" (https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility) · **Verify by:** 2027-05-31

## 4. Procedure

All procedures also exist as short runbooks in `core/procedures/`. Follow the steps here when those are missing.

### 4.1 Set up the record (D0)
1. Create a private repository named `<business>-growth` from the framework's `core/` folder.
2. Write `FRAMEWORK.lock` with `growth-os 1.0.0`.
3. Copy the templates in `templates/` into place: `AGENTS.md` from `templates/AGENTS.instance.md`, `memory/DECISIONS.md`, `evidence/EVIDENCE.md`, `projects/`, `knowledge/`, `changes/`, `metrics/`, `inbox/`, `reviews/`, `plan/`.
4. Write `.growth-os/privacy-allow.txt` with the business's own public phone, email and domain (one per line) so the privacy guard permits them.
5. Install the privacy guard (M02) and run `verify` on the empty instance. Fix errors.
6. Commit, push, write the first checkpoint with the 7-character SHA. **Decision point:** if push fails, the checkpoint is not done; fix access before any other step.

### 4.2 Write and use the router
1. Fill `AGENTS.md` from `templates/AGENTS.instance.md`: business one-liner, read order, hard rules, alias table (one row per project), file map.
2. At the start of every task: read `AGENTS.md`; resolve the alias; read that `PROJECT.md` and its newest 3 logs; read only the `knowledge/` files the task names.
3. If an answer needs a fact not in those files, search with plain text across `knowledge/`. If still missing, ask the founder once, record the answer in `knowledge/` and cite it.
4. If the router sends you to the wrong file, fix the router in the same session and add a Missed-log row.

### 4.3 Write a ledger row
Use `templates/decision.md` (and `permission.md` for permissions). Row format, fixed:
`| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |`
1. Take the next ID: highest `DEC-` number in the whole file plus one. One sequence runs across all five sections.
2. Choose Type: `decision`, `rule`, `permission`, `authority`, `missed`. Put the row under the matching section.
3. Write the Statement in the founder's meaning, in one or two sentences. Do not paraphrase a number or a limit.
4. Set Scope (what it covers and what it does not), Expires (`YYYY-MM-DD`, `standing`, or `-`; permissions default to 14 days from the Date unless the founder said standing).
5. Set Source to the path of the log file that quotes the founder. If no quote exists, do not write the row; ask the founder first.
6. Set Status `current`.
- **Supersede:** write the new row, then change only the old row's Status cell to `superseded by DEC-xxxx`. Do not touch other cells.
- **Withdraw:** the founder withdraws a permission or rule: change Status to `withdrawn` and add a new row recording the withdrawal quote.
- **Expire:** when Expires has passed, change Status to `expired`. Do not renew by editing; ask the founder and write a new row.

### 4.4 Checkpoint
1. Run `verify` (M02). If it fails, fix, do not checkpoint.
2. Write `projects/<id>-<slug>/log/<UTC timestamp>.md` from `templates/checkpoint.md`: what was done, evidence rows, open items, next action.
3. Update the `PROJECT.md` `updated` timestamp and any stage you can now tick (only with an EV row).
4. Commit with a clear message. Push to the remote main branch.
5. Record the 7-character SHA in the checkpoint file in a second small commit or amend before push. Confirm with `git ls-remote` that the remote head equals that SHA.
6. Report "saved, SHA abc1234" to the founder. Never report "saved" without a SHA.

### 4.5 Start a new project
1. Create `projects/<id>-<slug>/` with `GOAL.md` (from `templates/GOAL.md`, locked), `PROJECT.md` (from `templates/PROJECT.md`), `log/`, `research/`.
2. Check the WIP limit in the Authority matrix. If the project would exceed it, ask the founder; record any exception as a `decision` row and list it in the next weekly review.
3. Add the alias row to `AGENTS.md`.
4. Write the first checkpoint.

### 4.6 Change a goal
1. Fill `templates/goal-change.md`: old goal, new goal, reason, what stops, what starts.
2. Ask the founder with a decision card. Do not edit `GOAL.md` before the answer.
3. On yes: write a `decision` row quoting the founder, then edit `GOAL.md` and cite the DEC ID in its header. On no: write nothing; record the question in the log.

### 4.7 Capture an idea
1. Write `inbox/<date>-<slug>.md` from `templates/idea.md`: one line idea, why it might matter, rough cost, source.
2. Do not start work. Do not reply with a plan unless the founder asks.
3. Triage in the weekly review (4.8).

### 4.8 Weekly review
1. Copy `templates/weekly-review.md` to `reviews/weekly-<Monday date>.md`.
2. Fill the status table from `PROJECT.md` files with evidence labels.
3. Triage every inbox idea: start now (swap), schedule, park, drop. Record the reason.
4. Review the Missed log: for each open row, name the fix and write the rule row.
5. List WIP-limit exceptions with founder quotes.
6. Reconcile the automation registry against each platform's own list (M18) and list unmeasured changes (M04).
7. Promote lessons: any lesson that appeared twice becomes a rule row.
8. Run `verify`. Checkpoint.

### 4.9 Monthly walk test
1. Write the pass bar and the five questions to `reviews/walk-test-<date>-bar.md` and commit before running.
2. Start a fresh session with no memory. Give it only the repository and `prompts/walk-test-session.md`.
3. Score each answer 1 or 0 against the files, with the file path as proof. Pass is 4 or more.
4. Save the result as `reviews/walk-test-<date>.md` (from `templates/walk-test-questions.md` result block).
5. For each failed question, find why: stale status file, wrong router, missing fact. Fix the record. Re-run until pass.

### 4.10 Founder decision card
1. Check the weekly cap in the Authority matrix. If reached, batch this decision to the next week unless it blocks work today.
2. Fill `templates/decision-card.md`: recommendation first, two-line reason, cost, risk, yes/no, default if no answer.
3. Send it as one message. After the answer, write the ledger row quoting it.

## 5. Templates and prompts

Templates (copy into the instance verbatim):
- [`templates/AGENTS.instance.md`](templates/AGENTS.instance.md) — router
- [`templates/DECISIONS.md`](templates/DECISIONS.md) — ledger with five sections
- [`templates/PROJECT.md`](templates/PROJECT.md), [`templates/GOAL.md`](templates/GOAL.md)
- [`templates/checkpoint.md`](templates/checkpoint.md)
- [`templates/decision.md`](templates/decision.md), [`templates/permission.md`](templates/permission.md), [`templates/goal-change.md`](templates/goal-change.md)
- [`templates/idea.md`](templates/idea.md), [`templates/weekly-review.md`](templates/weekly-review.md)
- [`templates/walk-test-questions.md`](templates/walk-test-questions.md)
- [`templates/decision-card.md`](templates/decision-card.md), [`templates/status-table.md`](templates/status-table.md)

Prompts:
- [`prompts/walk-test-session.md`](prompts/walk-test-session.md)
- [`prompts/missed-log-entry.md`](prompts/missed-log-entry.md)
- [`prompts/weekly-review-runner.md`](prompts/weekly-review-runner.md)
- [`prompts/decision-card-writer.md`](prompts/decision-card-writer.md)

Shared prompts and skills: [`prompts/founder-interviewer.md`](../../prompts/founder-interviewer.md); skills [founder-decision-cards](../../skills/founder-decision-cards/SKILL.md), [status-update-tables](../../skills/status-update-tables/SKILL.md), [checkpoint-and-save](../../skills/checkpoint-and-save/SKILL.md), [authorization-records](../../skills/authorization-records/SKILL.md), [timezone-checks](../../skills/timezone-checks/SKILL.md), [walk-test](../../skills/walk-test/SKILL.md), [working-with-ai](../../skills/working-with-ai/SKILL.md).

## 6. Reference implementations

| Capability needed | Reference implementation |
|---|---|
| Ledger lint: append-only check, permission source check, expiry check, ID sequence, evidence-state match | [RI11 — ledger lint and privacy guard](../../reference-implementations/RI11-ledger-lint-privacy-guard/SPEC.md) |
| Stale-status report and monthly walk-test runner | [RI14 — walk test and stale report](../../reference-implementations/RI14-walk-test-and-stale-report/SPEC.md) |
| Verification blocks (used by the generated status views) | [RI13 — verification blocks runner](../../reference-implementations/RI13-verification-blocks-runner/SPEC.md) |
| Tools in this repository | `tools/ledger-lint.mjs`, `tools/stale-report.mjs`, `tools/walk-test.mjs` |

Manual twin: each tool has a manual checklist in `checklists/P1.md`.

## 7. Worked example

See [`examples/kestrel-first-week.md`](examples/kestrel-first-week.md) (*Synthetic example.* A from-zero clothing brand sets up the record, writes its first permission and runs its first walk test) and [`examples/source-business-walk-test.md`](examples/source-business-walk-test.md) (*Example from the source business (sanitised).* The first walk test fails 0 of 4 and what was fixed).

## 8. Failure modes and anti-patterns

| Failure mode | Early signal | Detection | Fix |
|---|---|---|---|
| Record goes stale | Newest log is older than a week while work continued; a status file older than `stale_after_days` | Walk test below 4 of 5; stale-status report | Fold logs into `PROJECT.md`; run the stale report weekly |
| Facts copied into skills or old documents | Two files give different prices or claims | Text search for a fact across the repo finds more than one home | Move to `knowledge/`; replace copies with pointers |
| Private memory overrides the ledger | AI says "you told me earlier" with no row | Missed-log row; ask the AI for the DEC ID | Add the row if the founder confirms; delete private memory entries that disagree |
| One-off approvals treated as standing | A permission is used after its Expires date | Ledger lint expiry check | Expire the row; ask again |
| More founder cards than the cap | Weekly status shows more cards than the cap row | Weekly review count | Batch; raise the cap only by a decision row |
| "Saved" with no SHA | Checkpoint file lacks a SHA, or the SHA is not on the remote | Checkpoint check in P1-08 | Push; record the SHA |
| Ledger edited instead of appended | Row text changed in the Git diff | Ledger lint append-only check | Revert the edit; write a supersede row |
| Idea inbox hides work | Ideas older than 28 days with no status | Weekly review inbox count | Triage in the review |

## 9. Metrics

| Metric | How to measure | Cadence | What counts as a result |
|---|---|---|---|
| Walk-test score | Score of the monthly run (x of 5) | Monthly | 4 or more of 5; three months in a row for P2 |
| Stale status files | Stale-status report count | Weekly | 0 files past `stale_after_days` |
| Missed-log rows per week | Count of `missed` rows added | Weekly | Falling over 8 weeks, and each closed with a rule |
| Founder cards per week | Cards sent | Weekly | At or under the cap |
| Ideas triaged per week | Inbox items given a status | Weekly | All items older than 7 days triaged |
| WIP exceptions per week | Exceptions listed in review | Weekly | Reported; trend falling |

## 10. Done criteria

Each criterion is checkable from files. Manual forms with "how to check" are in `checklists/P1.md`, `P2.md`, `P3.md`.

### P1
- [ ] **M01-P1-01** Instance repository is private and `AGENTS.md` exists at its root with a read order, hard rules and a file map. *Evidence:* file
- [ ] **M01-P1-02** `memory/DECISIONS.md` has the five sections `## Decisions`, `## Rules`, `## Permissions`, `## Authority matrix`, `## Missed log`, and the ledger lint (RI11) reports 0 errors. *Evidence:* test-report
- [ ] **M01-P1-03** The Authority matrix section has at least one current row for each of: AI acts alone, AI needs approval, never allowed. Each row has a Source path to a log that quotes the founder. *Evidence:* file
- [ ] **M01-P1-04** Every row of type `permission` has an Expires value that is a date no more than 14 days after its Date, or `standing` with a founder quote at its Source. *Evidence:* file
- [ ] **M01-P1-05** A walk test was run by a fresh session with no memory, the pass bar was written to a file before the run, and the score is at least 4 of 5. *Evidence:* file
- [ ] **M01-P1-06** Two weekly review files exist for two consecutive calendar weeks, each dated, each listing idea triage, Missed-log review and WIP exceptions. *Evidence:* file
- [ ] **M01-P1-07** Every `PROJECT.md` that has a checked stage cites an EV row for each checked stage, and no project is older than its `stale_after_days`. *Evidence:* test-report
- [ ] **M01-P1-08** The latest checkpoint file records a short SHA that equals the head of the remote main branch. *Evidence:* commit
- [ ] **M01-P1-09** `knowledge/` has a product brief (audience, purpose metric, positioning, never-say list, approved claims pointer) and no fact is duplicated in a skill or procedure file. *Evidence:* file

### P2
- [ ] **M01-P2-01** Walk test score is at least 4 of 5 in each of three consecutive monthly runs. *Evidence:* file
- [ ] **M01-P2-02** Every Missed-log row older than 14 days has a matching `rule` or `decision` row that cites it, or a written reason it needs none. *Evidence:* file
- [ ] **M01-P2-03** Ideas are triaged every week: each weekly review for the last 4 weeks lists the inbox count before and after, and no idea is older than 28 days without a status. *Evidence:* file
- [ ] **M01-P2-04** Every WIP-limit exception in the last 4 weeks appears in that week's review with the founder quote. *Evidence:* file
- [ ] **M01-P2-05** The number of founder decision cards per week stayed at or under the cap in the Authority matrix for 4 consecutive weeks. *Evidence:* file

### P3
- [ ] **M01-P3-01** At least one mission authorization exists for a recurring bounded task, with scope, end date and the founder quote, and an agent run cites it. *Evidence:* file
- [ ] **M01-P3-02** Status views (portfolio, catch-up, waiting-on-founder) are generated by a script or scheduled task, and the newest generated file is less than 7 days old with evidence labels on every line. *Evidence:* file

## 11. Dependencies, cost and effort

- **Depends on:** nothing. M02 (verification) checks this module's output and should be installed in the same week.
- **Cost:** zero tooling cost. A private repository host and an AI that can read and write files. No paid tool is required.
- **Effort:** P1 setup 2 to 4 hours of AI work and about 30 minutes of founder time (authority matrix, first approvals). Weekly review 20 minutes AI plus 10 minutes founder. Monthly walk test 15 minutes.
- **Founder time is the constraint:** keep cards inside the cap.

## 12. Adapters

None required. See [`adapters/crm/README.md`](../../adapters/crm/README.md) for customer-list storage and [`adapters/messaging/README.md`](../../adapters/messaging/README.md) for founder-notification options (email, native chat). A founder who does not use a code host can keep the record in any private versioned folder, provided "pushed" has an equivalent (a synced and backed-up copy with a version id).

## 13. Review date

Next review of `[EXT]` rules: **2027-05-31** (M01-R22). Re-check the GitHub documentation links and the two-factor options at that date. `[D-*]` evidence statements are fixed history and are not re-dated.
