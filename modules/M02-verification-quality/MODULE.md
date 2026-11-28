# M02 — Verification and quality system

> **Applies to:** every business model and stage · **Default levels:** P1 (gates), P2 (health check, lenses), P3 (blocks, safety gate) · **Depends on:** M01 · **Framework version:** 1.0.0

## 1. Purpose

Make false completion claims, silent test skips and unreviewed public work impossible to record as success. The module defines the evidence needed for each state of any task, the rules that keep tests honest, the independent review that checks public work, the release path, and the `verify` checker that enforces all of it.

The business problem: an AI reports "done", "tests pass" or "published", and nobody can check. At the source business, "18 tests pass" was written while 6 were skipped; a page went live with no approval on record; an automation everyone thought retired kept sending. This module makes each of those fail a check instead of passing as progress.

## 2. When it applies

Always. The depth scales with what the business builds and publishes.

| Situation | What to do |
|---|---|
| Business has a website, store theme or app with code | Full module: tests run after build, CI or host build step, release path, live check. |
| No-code store or site builder (no tests possible) | Use the manual twins: the release checklist, live check and a human or fresh-context review of the draft. "Tested" is a walk through the page list in `templates/release-checklist.md`, saved as an export or screenshot. |
| No website at all (marketplace, social, phone) | Apply the gates to listings, posts, messages and ads: brief, review, approval, live check. There are no code tests; the review record and live check are the evidence. |
| Founder attention is the constraint | Keep review and approval packages short (before and after, one screen). Do not skip the gate; shorten the package. |
| From zero | Install `verify`, the privacy guard and the evidence ledger first, while there is nothing to fix. |
| Existing business | First run `verify` read-only and list what fails. Fix the secret and privacy findings and the unreviewed public items before adding new work. |

**If it seems not to apply:** a business that publishes anything or spends anything is in scope.

## 3. Rules

### M02-R01 — Privacy and secret guards in a lint and a pre-push hook
`[D-PROVEN]` Run a privacy and secret guard over the repository before every push (hook) and in CI. It must catch secrets and tokens, phone numbers and emails not in the allow list, government-style IDs, vehicle-style or other long identifiers, and look-alike (homoglyph) characters in names and URLs. Prove it works by planting fakes and checking each is caught. Use RI11.
- **Why:** a leaked secret or customer detail cannot be un-published from Git history.
- **Evidence:** Source business (a local mobile service business, 2026): planted fake secrets, phone numbers, IDs and look-alike characters were all caught.

### M02-R02 — Risk-tiered merge policy with a read-only merge gate
`[D-PROVEN]` Classify every change by risk. Low-risk documents merge by rule. Product code needs passing tests and an independent review. Owner-only paths (secrets, billing, release configuration, authority matrix) need the founder. A read-only merge gate checks the tier and the required evidence and does not itself change anything.
- **Why:** the same review for everything wastes effort on low-risk changes and under-checks dangerous ones.
- **Evidence:** Source business (a local mobile service business, 2026): an independent review found 4 gaps in the policy itself, all fixed; documentation merges spent no CI time.

### M02-R03 — Agentic engineering blocks: small, briefed, checked by code first
`[D-IMPLEMENTED]` Split AI work into small tasks. Give each a labelled brief: task, scope, inputs, expected result, measurable acceptance criteria. Check results with code (tests, linters, schema checks) before trusting them. Allow at most 2 automatic fix rounds. Where code cannot check (tone, claims, layout), use a fresh-context judge. See `prompts/dispatch-brief.md` and the skills `task-intake` and `dispatch-quality`.
- **Why:** large vague tasks produce confident wrong output; small checked tasks fail visibly and cheaply.
- **Evidence:** Source business (a local mobile service business, 2026): built with 267 deterministic tests and 4 end-to-end scenarios, including 2 deliberate failures that were correctly rejected; outcome on business results not measured.

### M02-R04 — Hand-off checks: brief, result, re-check
`[D-OBSERVED]` When one AI or agent hands work to another, write the brief, take the result, and re-check the result against the brief's acceptance criteria before using it. The re-check is done by code or by a different session than the one that produced the result.
- **Why:** a tool or agent can report success incorrectly; the second check is the only place the error shows.
- **Evidence:** Source business (a local mobile service business, 2026): a tool bug that reported "1/1 verified" falsely was found and fixed through this re-check.

### M02-R05 — Daily read-only health check
`[D-OBSERVED]` Run a daily read-only check and save its report as a dated file under `reviews/health/`. Check: scheduled jobs that missed or ran late, quality of drafts waiting, the dispatch queue, checkpoint honesty (every claimed SHA exists on the remote), and the auto-post gate (nothing is set to publish without approval). The check changes nothing.
- **Why:** problems that nobody looks for are found by customers.
- **Evidence:** Source business (a local mobile service business, 2026): the check found real items, for example one routine that ran 6.6 hours late.

### M02-R06 — Independent cold-read or QA gate before anything reaches the founder or the public
`[D-IMPLEMENTED]` A reviewer from a different model, or a fresh context that has not seen the author's reasoning, reads each public item and each founder-facing deliverable cold, using `prompts/cold-read.md`, before it goes out. The reviewer reports defects; the author fixes; max 2 rounds. Use the skill `cold-read`.
- **Why:** authors miss their own errors, and the founder's attention is too scarce to be the first line of review.
- **Evidence:** Source business (a local mobile service business, 2026): built and used on content and site changes; catches are recorded in M09 and M02-R12.

### M02-R07 — Safety gate hook for irreversible actions
`[D-IMPLEMENTED]` Install a hook on every AI tool that can run commands or outward actions. It refuses destructive or outward actions (deleting data, force-pushing, sending, posting, paying, changing accounts) unless a matching authorization row exists in the ledger and has not expired. Test it with one action that must be refused and one that must be allowed. Use RI12.
- **Why:** rules in a prompt are not enforced; a hook is.
- **Evidence:** Source business (a local mobile service business, 2026): 33 test groups passed; a destructive Git command was refused live.

### M02-R08 — Review lenses for independent review
`[D-PROVEN]` Give the reviewer a list of lenses (named angles), not a general request to "review this". Use the lenses in `prompts/independent-reviewer.md`: correctness, security and privacy, data loss and irreversible actions, claims and compliance, tests that could pass while wrong, and rollback. Never tell the reviewer the expected answer or the author's conclusion.
- **Why:** an open-ended "review" request makes reviewers skim; lenses force specific checks.
- **Evidence:** Source business (a local mobile service business, 2026): on code with 3 known defects, a plain review request found 0, a lens request found 2, and used fewer tokens (small sample).

### M02-R09 — Preview per change, pinned-version merge, owner-only publish, documented rollback
`[D-IMPLEMENTED]` Every change gets a preview (a draft or preview URL, not the live site). Merge or publish a pinned version: the exact SHA, draft ID or content hash that was reviewed and approved. If a later commit lands on the same branch, the approval does not cover it. Publishing is done only by the founder or by an action the founder authorized. Write the rollback note before release (`templates/rollback-note.md`). Use the skills `pinned-merge-release` and `approval-preview`.
- **Why:** merging a branch that gained an unreviewed commit publishes unreviewed work.
- **Evidence:** Source business (a local mobile service business, 2026): built and used for site releases; no outcome measured.

### M02-R10 — Local-only tests drift; tests that skip silently are not a gate
`[D-OBSERVED]` Run tests after the build, in CI or in the host's build step, so a failing test blocks the release. A test that did not run counts as failed. A guard test that depends on built output must fail, not skip, when the build is missing (RI02).
- **Why:** local runs differ from production, and a skip looks like a pass in a summary.
- **Evidence:** Source business (a local mobile service business, 2026): 6 of 18 SEO tests skipped silently when run without a prior build while change notes said "18 pass"; a too-long page description reached production and needed a second fix.

### M02-R11 — Tests that encode business and search rules
`[D-IMPLEMENTED]` Write tests for the business's own rules: approved claims only, banned words absent, no fake ratings or reviews in markup, structured data valid, preview environments not indexable, forms deliver. Source the rules from `knowledge/claims.md` and M05.
- **Why:** rules that only live in a document are broken without notice; rules in tests break the release.
- **Evidence:** Source business (a local mobile service business, 2026): built and used on the site test suite; no outcome measured.

### M02-R12 — Independent fresh-context reviewer, max 2 fix rounds, approval package
`[D-OBSERVED]` For forms, consent, payment or data changes, use a fresh-context reviewer, allow at most 2 fix rounds, then escalate to the founder. The approval package shows before and after and a checklist that maps each founder instruction to the change that fulfils it (`templates/approval-package.md`).
- **Why:** sensitive changes carry the highest cost of a miss, and a before and after view is quick for the founder to judge.
- **Evidence:** Source business (a local mobile service business, 2026): the reviewer caught real defects in two form and consent changes: reused submission IDs, an unbounded request read, and a privacy policy that claimed a tool that was not running.

### M02-R13 — Diff the live page against the build
`[D-PROVEN]` After release, and periodically, fetch the live HTML and compare it with the source build. Differences mean a CDN feature, plugin, theme app or injected script changed what customers and crawlers see.
- **Why:** the approved version is not always the served version.
- **Evidence:** Source business (a local mobile service business, 2026): a CDN feature silently changed what crawlers saw; the diff found it (narrow technical result).

### M02-R14 — Tool and plugin vetting; verify tool errors against the live page
`[D-IMPLEMENTED]` Before installing any tool, plugin or app, list its permission scopes, what data it sends out, its token or cost use and its removal path (then run the tool value test in M16). When a third-party tool reports an error on a page, verify it against the live page before acting. Keep a tiny own crawler or fetch script as the second opinion.
- **Why:** tool reports are sometimes wrong, and every installed tool widens the attack and privacy surface.
- **Evidence:** Source business (a local mobile service business, 2026): built and used; no outcome measured.

### M02-R15 — "Published" means seen on the platform
`[D-IMPLEMENTED]` Set `published` only after fetching or viewing the live post, page or listing on the platform, with a timestamp, and matching it to the approved version. "Scheduled", "queued", "sent to the platform" and "sent to an agent" are not published. Use `templates/live-check.md` and the skill `live-check`.
- **Why:** scheduling tools fail silently, and platforms reject or alter posts.
- **Evidence:** Source business (a local mobile service business, 2026): built as the rule for all social posts; no outcome measured.

### M02-R16 — Independent second-agent content QA gate
`[D-IMPLEMENTED]` A second agent, not the author, runs the content QA gate on every post, script and caption: claims against `knowledge/claims.md`, banned words, brand voice, platform rules and a sample read-aloud. The detailed gate is in M09.
- **Why:** content volume makes founder review of every item impossible; a second agent keeps a gate without founder time.
- **Evidence:** Source business (a local mobile service business, 2026): built and used on video and post workflows; catches are recorded in M09.

### M02-R17 — Product-code standards: no AI-computed money, no fake automation
`[D-IMPLEMENTED]` In any software the business builds: the AI never computes money (code does, with tests); no "sent", "paid" or "done" state exists unless the action happened; CI runs in tiers by risk so cheap checks run always and costly ones run only for risky paths (`ci-cost-control`).
- **Why:** a state that is displayed but false is a customer-facing lie; arithmetic by a language model is unreliable.
- **Evidence:** Source business (a local mobile service business, 2026): adopted as product-code standards for its own application; no outcome measured.

### M02-R18 — A state is set only with its required evidence
`[D-OBSERVED]` Use the evidence-gated states in section 4.1. Set a state only when the required evidence exists as a file or ledger row. Never set a state from an agent's word, a chat message or a summary.
- **Why:** a state without evidence is a claim, and the record becomes unreliable if claims are mixed with facts.
- **Evidence:** Source business (a local mobile service business, 2026): checkpoint claims later found stale, "18 tests pass" with 6 skipped, results attributed to changes before any window closed, and a page merged with no approval on record.

### M02-R19 — Evidence ledger; exports beat transcriptions
`[D-OBSERVED]` Record each piece of evidence as a row in `evidence/EVIDENCE.md` (append-only) with an artefact file or URL. Where a platform offers an export or API, use it. Typed numbers and screenshots are the weakest evidence.
- **Why:** a number typed from a screen cannot be re-verified.
- **Evidence:** Source business (a local mobile service business, 2026): its numbers were typed from screens and could not be re-verified later.

### M02-R20 — Test integrity: skip is failure; the count may not drop
`[D-OBSERVED]` Apply four rules. (1) Tests run after the build. (2) A skipped test counts as failed unless the skip is listed in the skip register with a reason and the founder's approval. (3) The test count may not fall between runs without a recorded reason. (4) Where CI is not possible, save the run output as evidence and have an independent session re-run it before "tested" is set.
- **Why:** these are the four ways a green summary hides a broken release.
- **Evidence:** Source business (a local mobile service business, 2026): 6 of 18 tests skipped silently while notes said "18 pass" (see M02-R10).

### M02-R21 — Approval is version-bound and quotes the founder
`[D-OBSERVED]` An approval record quotes the founder's words and names the exact version (SHA, draft ID or content hash). Any later edit needs a new approval. A "yes" to a described idea is not approval of a built version.
- **Why:** content changes between the idea and the release.
- **Evidence:** Source business (a local mobile service business, 2026): a page was merged with no approval on record; a form and consent change was approved in principle and then changed in review.

### M02-R22 — Automation registry reconciled weekly against each platform
`[D-OBSERVED]` Every automation that can send, post, publish or spend is a row in `knowledge/automation-registry.md` with an owner, schedule, scope and off switch. The weekly review reconciles the registry against each platform's own list and the sent and posted history against the records. A row marked `on` that was reconciled more than 7 days ago is an error. M18 holds the full method.
- **Why:** automations outlive the memory of them.
- **Evidence:** Source business (a local mobile service business, 2026): emails were sent by an automation that everyone believed was retired.

### M02-R23 — Freeze switch
`[D-IMPLEMENTED]` Maintain one command or checklist that pauses every registered automation and blocks publishing, preserves evidence (current registry, logs, queue state) and writes a reversible restore list. Test it once at D6 and after every new automation platform is added. Use `core/procedures/freeze.md` and the skill `freeze-switch`.
- **Why:** during an incident, speed matters more than precision.
- **Evidence:** Source business (a local mobile service business, 2026): a content workflow was paused under a freeze; no outcome measured.

### M02-R24 — The `verify` checker runs before every checkpoint and release
`[D-IMPLEMENTED]` Run `verify` (script or manual twin in `templates/verify-manual-twin.md`) before each checkpoint and each release. It fails if: a state lacks its evidence; a test report has unapproved skips or a dropped count; a public change has no brief or approval; the registry is older than 7 days; a secret or banned identifier appears; the ledger was edited instead of appended; a status file is stale; a public claim is not in the claims file. Use RI11 and RI13 and `tools/verify.mjs`.
- **Why:** checks that depend on memory are skipped.
- **Evidence:** Source business (a local mobile service business, 2026): a repository check existed for status, ledger and format; it reported about 245 warnings, so noise must be kept low to be useful.

### M02-R25 — Stage gates with objective criteria
`[HYP]` Move from G0 to P1, P2 and P3 only when every criterion of the current gate (`levels/`) passes, `verify` is clean, and a different session than the one that did the work re-checks the criteria. Criteria for inactive modules are `n/a` with the activation reason.
- **Why:** levels with no objective gate become opinions.
- **Test it:** metric = share of gate criteria that pass on first check; window = the first full gate review; pass rule = at least 80% pass on first check and every failure has a fix row within 7 days. Run through a change brief (M04).

### M02-R26 — Run checks in CI and require them before merge
`[EXT]` Run the tests and `verify` in continuous integration, and mark the check as required for merging to the main branch, so a failing check blocks the merge. Protect the main branch.
- **Why:** a required check is the only form of gate that does not depend on someone remembering.
- **Source:** GitHub Docs, "About protected branches" (https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) · **Verify by:** 2027-05-31

### M02-R27 — Turn on secret scanning at the repository host
`[EXT]` In addition to the local guard (M02-R01), enable the repository host's secret scanning and push protection if the host offers it. If a secret is ever committed, treat it as exposed: revoke and replace it, then remove it from history.
- **Why:** a second, independent detector catches what the first misses.
- **Source:** GitHub Docs, "About secret scanning" (https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning) · **Verify by:** 2027-05-31

## 4. Procedure

### 4.1 The evidence-gated states
A task, change or project passes through these states, in order. Each can be set only with its evidence type. Record the evidence as a row in `evidence/EVIDENCE.md` and cite its `EV-` ID next to the stage in `PROJECT.md`.

| State | Required evidence | Evidence type | Typical artefact |
|---|---|---|---|
| proposed | A written task or change brief | brief | `changes/CHG-xxxx-*/BRIEF.md` or a task brief file |
| built | The change exists | commit, draft-id or file | commit SHA, platform draft ID, file path |
| tested | Test output after the build with counts: passed, failed, skipped = 0 (or each skip approved) | test-report | `evidence/artefacts/test-<date>.txt` |
| reviewed | Independent review (different model or fresh context, reviewer is not the author) with verdict and findings | review | review file with lenses and verdict |
| approved | Approval quoting the founder, naming the exact version | approval | log with the quote, plus DEC row |
| published | Live check after release: URL or post fetched, timestamp, matches approved version | live-check | `evidence/artefacts/live-<date>.md` |
| measured | Read-back after the window from the source named in the brief | read-back | `changes/CHG-xxxx-*/READBACK.md` |
| outcome-accepted | Founder acceptance recorded in the ledger | acceptance | DEC row |

"Scheduled" is never "published". "Sent to an agent" is never "done". "Saved locally" is never "saved": saved is pushed with the SHA.

### 4.2 Write an evidence ledger entry
1. Do the check yourself. Save the raw output as a file under `evidence/artefacts/` (command output, export, live-fetch record). Use an export or API output over a screenshot or typed numbers.
2. Take the next `EV-` ID (highest plus one).
3. Append a row to `evidence/EVIDENCE.md` using `templates/EVIDENCE.md`: `| EV | Date (UTC) | Item | State claimed | Evidence type | Artefact | Produced by | Verified by | Notes |`.
4. "Produced by" is the model or person that did the work. "Verified by" is a different session or person who opened the artefact. Leave it blank if nobody did; the state is then not final for `reviewed` and above.
5. Tick the stage in `PROJECT.md` as `- [x] tested — EV-0003`. The "State claimed" in the row must equal the stage name.

### 4.3 Test integrity procedure
1. Build the output (site, app). Then run the full test suite against the built output.
2. Save the report with three counts: passed, failed, skipped. Use `templates/test-report.md`.
3. Skipped greater than 0? For each skip, look for a row in the skip register. If a row exists with the founder's approval, note its DEC ID. If not, the state is `failed`: fix the cause (usually a missing build) and re-run. Never write "pass" over a skip.
4. Compare the total with the previous report. If it fell, find which tests were removed. Record the reason as a ledger row or restore them.
5. No CI? Save the output as an artefact and have another session re-run the command. Both outputs must match on counts. Only then set `tested`.
6. After the release, run the live HTML against the build diff (M02-R13) and the live check.

### 4.4 Independent review with lenses
1. Prepare the review request from `templates/review-request.md`: what changed, where to find it, which lenses. Include only the work. Do not include the author's conclusion, the expected result, or a list of fixed problems.
2. Start a reviewer from a different model, or a fresh context with no access to the author's session. Give it `prompts/independent-reviewer.md` and the request.
3. Record the review as an EV row: reviewer identity, lenses used, verdict (approve, changes required, reject), findings list.
4. Findings with severity high or medium: the author fixes; the reviewer re-reviews. This is fix round 1. Repeat once more at most (round 2).
5. Still failing after round 2: stop and escalate to the founder with a decision card. Do not start round 3.
6. Reviewer equals author, or the reviewer saw the author's conclusion: the review is invalid. Re-do it.

### 4.5 Release with preview, pinned merge and live check
1. Fill `templates/approval-package.md`: before and after, the instruction-to-change checklist, evidence rows for built, tested and reviewed.
2. Ask the founder for approval of the exact version (SHA, draft ID or content hash). Record the quote and version in the ledger.
3. Confirm the version to release still equals the approved version (compare SHA or hash). If it differs, stop and request a new approval.
4. Fill `templates/rollback-note.md` before releasing.
5. Complete `templates/release-checklist.md`. Release the pinned version only.
6. Run the live check (`templates/live-check.md`): fetch the live URL after release, record the timestamp, compare to the approved version (text match or hash). Save as an EV row and set `published`.
7. If the live page does not match: use the rollback note, record an incident (`core/templates/incident.md`) and tell the founder.
8. Run the live-versus-build diff (M02-R13) on the page.

### 4.6 Publish gate and authority
1. Look up the action in the Authority matrix: AI acts alone, needs approval, or never.
2. For "needs approval", prepare the package (4.5) and wait. Do not publish on a "probably fine".
3. For transactional and approved lifecycle messages that the founder authorized to run automatically (e-commerce default), confirm each is a row in the automation registry.
4. After publishing, run the post-publish check (live check). The item is not published until it passes.

### 4.7 Automation registry and freeze switch
1. Weekly: list each platform's own scheduled tasks, apps with send scopes, routines, auto-listing and auto-reply rules. Compare to `knowledge/automation-registry.md`.
2. Add missing rows (Status `off` or `paused` until the owner confirms). Mark rows whose platform entry no longer exists.
3. Update "Last reconciled" on every row you checked.
4. Compare sent and posted history to the records for the week. Report anything sent that is not in a record.
5. Freeze: follow `core/procedures/freeze.md`. Pause every row, block publishing, save a restore list, test once.

### 4.8 Daily health check
1. Read only. Check each item in `templates/health-check-report.md`.
2. Save as `reviews/health/<date>.md`.
3. Any finding goes to the weekly review as an item with an owner and a due date. A finding with no owner after 7 days escalates to a decision card.

### 4.9 Run `verify`
1. Run `node tools/verify.mjs` from the instance root (or follow `templates/verify-manual-twin.md`).
2. Fix every error. Do not argue with the checker; fix the record or the work.
3. Save the output as an EV row of type test-report.
4. Only then checkpoint or release.

### 4.10 Stage gates
1. At the end of each level, open `levels/<level>.md` and the module checklists in `checklists/`.
2. A different session than the one that did the work checks every criterion and writes `reviews/gate-<level>-<date>.md`.
3. Record the result in `plan/LEVEL.md` (`level`, `since`, `gate_checked`). Start the next level only if every criterion passes.

## 5. Templates and prompts

Templates:
- [`templates/EVIDENCE.md`](templates/EVIDENCE.md) — evidence ledger and row guide
- [`templates/test-report.md`](templates/test-report.md) — passed, failed, skipped format and skip register
- [`templates/review-request.md`](templates/review-request.md)
- [`templates/approval-package.md`](templates/approval-package.md) — before and after, instruction-to-change checklist
- [`templates/release-checklist.md`](templates/release-checklist.md)
- [`templates/rollback-note.md`](templates/rollback-note.md)
- [`templates/live-check.md`](templates/live-check.md)
- [`templates/health-check-report.md`](templates/health-check-report.md)
- [`templates/verify-manual-twin.md`](templates/verify-manual-twin.md)

Prompts:
- [`prompts/independent-reviewer.md`](prompts/independent-reviewer.md) — lenses
- [`prompts/cold-read.md`](prompts/cold-read.md)
- [`prompts/dispatch-brief.md`](prompts/dispatch-brief.md)
- [`prompts/live-checker.md`](prompts/live-checker.md)
- [`prompts/verifier.md`](prompts/verifier.md)

Shared: [`prompts/independent-reviewer.md`](../../prompts/independent-reviewer.md), [`prompts/cold-reader.md`](../../prompts/cold-reader.md), [`prompts/review-lenses.md`](../../prompts/review-lenses.md); agents [`agents/reviewer.md`](../../agents/reviewer.md), [`agents/verifier.md`](../../agents/verifier.md); skills [independent-review](../../skills/independent-review/SKILL.md), [cold-read](../../skills/cold-read/SKILL.md), [task-intake](../../skills/task-intake/SKILL.md), [dispatch-quality](../../skills/dispatch-quality/SKILL.md), [live-check](../../skills/live-check/SKILL.md), [verify-commit-contents](../../skills/verify-commit-contents/SKILL.md), [pinned-merge-release](../../skills/pinned-merge-release/SKILL.md), [ci-cost-control](../../skills/ci-cost-control/SKILL.md), [approval-preview](../../skills/approval-preview/SKILL.md), [build-from-founder-spec](../../skills/build-from-founder-spec/SKILL.md), [freeze-switch](../../skills/freeze-switch/SKILL.md). Rules for states: [`verification/`](../../verification/).

## 6. Reference implementations

| Capability needed | Reference implementation |
|---|---|
| `verify` checker: states need evidence, skips, test count, ledger append-only, privacy guard | [RI11 — ledger lint and privacy guard](../../reference-implementations/RI11-ledger-lint-privacy-guard/SPEC.md) and `tools/verify.mjs` |
| Verification blocks: recurring checks that output pass or fail to a file | [RI13 — verification blocks runner](../../reference-implementations/RI13-verification-blocks-runner/SPEC.md) |
| Guard tests that fail when the build is missing | [RI02 — built-output guard tests](../../reference-implementations/RI02-built-output-guard-tests/SPEC.md) |
| Safety gate hook for irreversible actions | [RI12 — safety gate for irreversible actions](../../reference-implementations/RI12-safety-gate-irreversible-actions/SPEC.md) |
| Walk test and stale report (shared with M01) | [RI14](../../reference-implementations/RI14-walk-test-and-stale-report/SPEC.md) |

## 7. Worked example

- [`examples/kestrel-skipped-tests.md`](examples/kestrel-skipped-tests.md) — *Synthetic example.* A store theme release with 4 skipped tests, caught by `verify`, fixed and released with a live check.
- [`examples/source-business-skipped-tests.md`](examples/source-business-skipped-tests.md) — *Example from the source business (sanitised).* "18 pass" with 6 skipped, and what changed.

## 8. Failure modes and anti-patterns

| Failure mode | Early signal | Detection | Fix |
|---|---|---|---|
| "Tests pass" with skips | Summary says pass; report has a skipped count above 0, or the count is lower than last time | `verify` test-report check | Treat skip as failure; build first; register approved skips only |
| Status set from an agent's word | Stage ticked with no EV row, or the EV artefact does not exist | `verify` state-evidence check | Un-tick (new row), produce the evidence |
| Reviewer told the expected answer | Review request includes "the fix is X" or the author's conclusion | Review request audit | Re-run the review with the work only |
| Merge of an unreviewed later commit | The released SHA differs from the approved SHA | Compare approval version to release version | Revert; get a new approval |
| Live differs from build | Live check mismatch; live-versus-build diff shows injected content | Live check and diff | Rollback note; find the injecting feature |
| Local-only tests | Test report has no CI run ID or host build step | Missing artefact on the report | Run tests in the host build step |
| Review by the author | Reviewer name equals producer name | Evidence row "Verified by" equals "Produced by" | New review by another session |
| Noisy checker ignored | More than a few dozen warnings that nobody reads | Warning count rising | Fix or remove noise until the checker is read again |

## 9. Metrics

| Metric | How to measure | Cadence | What counts as a result |
|---|---|---|---|
| Unapproved skips | Skipped count minus approved skips, newest report | Every run | 0 |
| Claims without evidence found by `verify` | `verify` error count of type state-evidence | Every run | 0 at checkpoint |
| Reviewer findings per change | Findings (high and medium) in review rows | Per change | Tracked; rising findings per change need an author fix, falling to near 0 for 4 weeks suggests the lenses are stale |
| Post-release live mismatches | Live check "mismatch" rows | Monthly | 0, each mismatch has a fix row |
| Health-check days completed | Dated files in `reviews/health/` | Monthly | At least 25 of 30 (P2) |

## 10. Done criteria

Manual forms with "how to check" are in `checklists/P1.md`, `P2.md`, `P3.md`.

### P1
- [ ] **M02-P1-01** `verify` (or its manual twin) was run before each of the last 3 checkpoints and the output is saved as an EV row with 0 errors. *Evidence:* test-report
- [ ] **M02-P1-02** The privacy guard runs as a pre-push hook or CI step, and a planted fake secret and a planted fake phone number are both caught in a recorded test. *Evidence:* test-report
- [ ] **M02-P1-03** Tests run after the build (CI or host build step), the saved test report shows passed, failed and skipped counts, and skipped is 0 or each skip has an approved row in the skip register. *Evidence:* test-report
- [ ] **M02-P1-04** The test count in the newest report is not lower than in the previous report, or a recorded reason exists. *Evidence:* test-report
- [ ] **M02-P1-05** Every public item published in the last 30 days has a review record by a different model or a fresh context, with verdict and findings. *Evidence:* review
- [ ] **M02-P1-06** Every public item published in the last 30 days has an approval record that quotes the founder and names the exact version (SHA, draft ID or content hash). *Evidence:* approval
- [ ] **M02-P1-07** Every release in the last 30 days has a live-check record: URL fetched after release, timestamp, and a hash or text match to the approved version. *Evidence:* live-check
- [ ] **M02-P1-08** `evidence/EVIDENCE.md` is append-only: the ledger lint shows no edited or deleted EV row. *Evidence:* test-report

### P2
- [ ] **M02-P2-01** A daily read-only health check ran on at least 25 of the last 30 days and each report is a dated file. *Evidence:* file
- [ ] **M02-P2-02** Every finding in the health reports of the last 4 weeks is closed or has an owner and a due date in the weekly review. *Evidence:* file
- [ ] **M02-P2-03** Every code change in the last 30 days has a review record that names at least three lenses. *Evidence:* review
- [ ] **M02-P2-04** A post-release live mismatch count is reported monthly and each mismatch has a closed fix row. *Evidence:* live-check

### P3
- [ ] **M02-P3-01** At least one recurring check runs as a verification block that outputs pass or fail to a file, and its last 3 runs are saved. *Evidence:* file
- [ ] **M02-P3-02** For every agent that holds an outward tool (send, post, publish, spend, delete), the safety gate (RI12) is installed and a recorded test shows one refused action and one allowed action. *Evidence:* test-report

## 11. Dependencies, cost and effort

- **Depends on:** M01 (the ledger, the evidence ledger location, `PROJECT.md`).
- **Cost:** zero tooling cost with the framework's Node scripts and free CI tiers. CI minutes are the only variable; use risk tiers (M02-R17).
- **Effort:** P1 setup 3 to 6 hours of AI work; about 15 minutes founder time to approve the skip register policy and the authority matrix rows. Ongoing: each public change adds a review (about 10 minutes of a second session) and a live check.

## 12. Adapters

CI and hooks: see [`adapters/site/README.md`](../../adapters/site/README.md) for host build steps and preview URLs, [`adapters/messaging/README.md`](../../adapters/messaging/README.md) for message-send platforms in the registry, and [`adapters/ads/README.md`](../../adapters/ads/README.md) for ad-account change logs.

## 13. Review date

Re-verify the `[EXT]` sources (M02-R26, M02-R27) by **2027-05-31**. `[D-*]` evidence statements are fixed history.
