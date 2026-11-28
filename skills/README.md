# Skills library

Each skill is a short procedure any AI tool can follow: numbered steps, a **Why** on every step, pitfalls from real failures, checks before done or sending, scope limits and a fixed output. Skills are platform-neutral. They name capabilities, not products; platform detail lives in `adapters/`.

Provenance labels: `D-PROVEN`, `D-OBSERVED`, `D-IMPLEMENTED` (built and used in the source business), `HYP` (untested experiment, run only through a change brief). See `provenance/README.md`. Third-party skills are listed separately in [EXTERNAL-CATALOGUE.md](EXTERNAL-CATALOGUE.md) and are not copied.

| Skill | What it does | Module | Label |
|---|---|---|---|
| [founder-decision-cards](founder-decision-cards/SKILL.md) | One short card per decision for the founder | M01 | D-OBSERVED |
| [status-update-tables](status-update-tables/SKILL.md) | Progress as a table of state and evidence | M01 | D-OBSERVED |
| [checkpoint-and-save](checkpoint-and-save/SKILL.md) | Save the record; saved means pushed with SHA | M01 | D-PROVEN |
| [authorization-records](authorization-records/SKILL.md) | Record bounded, expiring, version-bound approvals | M01 | D-IMPLEMENTED |
| [timezone-checks](timezone-checks/SKILL.md) | Correct dates, times and quiet hours across zones | M01 | D-IMPLEMENTED |
| [walk-test](walk-test/SKILL.md) | A fresh AI recovers status from files alone | M01 | D-PROVEN |
| [working-with-ai](working-with-ai/SKILL.md) | Five-line pre-start check and AI working rules | M01 | D-IMPLEMENTED |
| [discovery-interviewer](discovery-interviewer/SKILL.md) | Founder interview: one question at a time, founder-stated facts | M01 | HYP |
| [independent-review](independent-review/SKILL.md) | Different-model or fresh-context review with lenses | M02 | D-PROVEN |
| [cold-read](cold-read/SKILL.md) | Context-free read for sense, plain English, reason | M02 | D-IMPLEMENTED |
| [task-intake](task-intake/SKILL.md) | Turn a request into a checkable brief | M02 | D-IMPLEMENTED |
| [dispatch-quality](dispatch-quality/SKILL.md) | Check the brief out and the result back | M02 | D-IMPLEMENTED |
| [live-check](live-check/SKILL.md) | Fetch the live surface and compare to approved version | M02 | D-IMPLEMENTED |
| [verify-commit-contents](verify-commit-contents/SKILL.md) | Read back committed contents from the remote | M02 | D-IMPLEMENTED |
| [pinned-merge-release](pinned-merge-release/SKILL.md) | Merge only the reviewed SHA; readiness report; no auto deploy | M02 | D-IMPLEMENTED |
| [ci-cost-control](ci-cost-control/SKILL.md) | Keep CI cost in budget without removing guards (also M16) | M02 | D-OBSERVED |
| [approval-preview](approval-preview/SKILL.md) | Before and after preview, version-bound approval | M02 | D-IMPLEMENTED |
| [build-from-founder-spec](build-from-founder-spec/SKILL.md) | Build exactly what a founder's slides or notes say | M02 | D-IMPLEMENTED |
| [change-impact-brief](change-impact-brief/SKILL.md) | Measurable effect, baseline and window before any change | M04 | D-IMPLEMENTED |
| [search-monitor](search-monitor/SKILL.md) | Rank and conversion guard during a change window | M04 | HYP |
| [claims-check](claims-check/SKILL.md) | Check every claim against the approved claims file | M05 | D-IMPLEMENTED |
| [content-qa-gate](content-qa-gate/SKILL.md) | Freeze, check, independent PASS, publish only the hash | M09 | D-IMPLEMENTED |
| [content-runway](content-runway/SKILL.md) | Keep approved content queued ahead; autopilot limits | M09 | D-IMPLEMENTED |
| [real-content-recording-card](real-content-recording-card/SKILL.md) | One-page plan for recording real content, as a test | M09 | HYP |
| [link-first-messages](link-first-messages/SKILL.md) | Customer replies with one correct tracked link first | M10 | D-IMPLEMENTED |
| [reply-library-pass](reply-library-pass/SKILL.md) | Daily pass over comments and DMs with the reply library | M10 | D-IMPLEMENTED |
| [crm-record-checks](crm-record-checks/SKILL.md) | Duplicate, source, consent and status checks | M12 | D-IMPLEMENTED |
| [obligations-sweep](obligations-sweep/SKILL.md) | Find unanswered forms and paid orders with no fulfilment | M12 | D-OBSERVED |
| [cold-outreach-drafts](cold-outreach-drafts/SKILL.md) | Verified, capped first-contact drafts; no sending | M13 | D-OBSERVED |
| [marketplace-listing](marketplace-listing/SKILL.md) | Truth-gated listings, one per searched item | M13 | D-IMPLEMENTED |
| [price-verification](price-verification/SKILL.md) | Verify prices from the source; money computed by tools | M16 | D-IMPLEMENTED |
| [tool-value-test](tool-value-test/SKILL.md) | Keep or remove rule fixed before a trial | M16 | D-PROVEN |
| [business-review](business-review/SKILL.md) | Periodic review, one pick per theme, dated check | M17 | D-OBSERVED |
| [competitor-teardown](competitor-teardown/SKILL.md) | Sourced competitor study from public evidence | M17 | D-IMPLEMENTED |
| [external-idea-intake](external-idea-intake/SKILL.md) | Verify outside ideas: ADOPT, ALREADY DOING, SKIP | M17 | D-IMPLEMENTED |
| [model-routing](model-routing/SKILL.md) | Route tasks to model tiers by difficulty and risk | M18 | D-OBSERVED |
| [scheduled-work-planning](scheduled-work-planning/SKILL.md) | Plan unattended work with limits and proof | M18 | D-OBSERVED |
| [budgeted-orchestration](budgeted-orchestration/SKILL.md) | Multi-worker runs with caps and a one-agent baseline | M18 | D-IMPLEMENTED |
| [deep-research-loop](deep-research-loop/SKILL.md) | Staged research with mission file and dead ends | M18 | HYP |
| [procedure-to-skill](procedure-to-skill/SKILL.md) | Turn a recorded procedure into a tested skill | M18 | HYP |
| [missed-routine-check](missed-routine-check/SKILL.md) | Morning read-only check that jobs left proof | M18 | D-OBSERVED |
| [freeze-switch](freeze-switch/SKILL.md) | Pause every automation and block publishing, reversibly | M18 | D-IMPLEMENTED |

Agent definitions are in `agents/`; shared prompts are in `prompts/`.

## Rules for every skill
- Use only when its "When to use" applies. Read its Scope limits first.
- A skill never grants authority. Outward actions need an authorization record.
- Evidence statements in a skill are anonymised aggregates from the source business and are not proof for your business. Measure locally and record `LOCAL-` labels.
