# M04 — Change management and experiments

> **Applies to:** every business with a public asset (site, store, listing, ad, email flow, profile, price display) · **Default levels:** P1 (brief gate, one read-back), P2 (three read-backs, local results, drop guard ledger), P3 (automated guard, trials) · **Depends on:** M01, M02, M03 · **Framework version:** 1.0.0

## 1. Purpose

Make every change a test with a result, so the business learns instead of guessing. Each public or marketing change gets a written reason, a baseline, an expected effect (labelled as an estimate), a measurement window, a pass rule and a fail rule, and a rollback, before it starts. After the window, a read-back records what happened. A change made without a brief is recorded as `unmeasured` and never counted as progress.

The business problem: at the source business, many changes shipped, but windows were still open and no result could be shown; one retitled page lost a ranking term while impressions doubled and the cause stayed unproven; a daily drop rule mostly logged noise at low traffic. This module keeps changes few, isolated, briefed and read back.

## 2. When it applies

Applies to any change to a public or marketing asset: website or store pages and theme, product pages, listings, ads, email and SMS flows, profiles, pricing display, shipping or returns messaging, checkout. Internal tools and private notes are out of scope.

| Situation | What to do |
|---|---|
| From zero (no baseline yet) | Write briefs anyway. Baseline is `not-measured` with a fix date for the first weeks; do not run read-backs that need a baseline until one exists. Prefer launching in a measured state (M03) and then changing one thing at a time. |
| Existing business | First write the baseline for the assets you plan to change. Back-fill nothing: only changes from the gate start date need briefs. |
| Very low traffic (tens of visits per week) | Windows must be long (4 or more weeks), results are `inconclusive` more often, and the guard (M04-R06) only logs. Prefer large, high-intent changes over small tweaks. Use qualitative evidence (replays, customer questions) as data sources and say so. |
| Higher traffic (e-commerce with steady orders) | Windows can be 2 to 3 weeks, include conversion rate and revenue, and the guard can run from an API. |
| Capacity or inventory is the constraint | Changes that add demand must name the capacity or stock they assume (M14, M16). |
| Founder attention is the constraint | Founder approval is one card per brief (M01-R13); briefs for low-risk changes may be pre-approved as a bounded mission authorization (M01-R11). |

**If the module seems not to apply:** any public change applies. Record exceptions in `changes/UNMEASURED.md`.

## 3. Rules

### M04-R01 — No change without a researched, measurable reason
`[D-IMPLEMENTED]` Before changing a public asset, write the reason: what data shows a problem or opportunity, which metric should move, and by how much (estimate). If no measurable reason exists, do not make the change, or record it in `changes/UNMEASURED.md` with the founder's reason. "It looks better" is not a measurable reason on its own.
- **Why:** each unneeded change risks a loss and wastes the founder's attention; a measurable reason also defines the read-back.
- **Evidence:** Source business (a local mobile service business, 2026): the founder questioned a proposed wording removal that had no stated benefit to leads, and made "state the expected effect first" a standing rule; later website changes each stated an expected effect. No outcome measured.

### M04-R02 — A change brief for every public change
`[D-IMPLEMENTED]` Before the change starts, write `changes/CHG-<nnnn>-<slug>/BRIEF.md` (template `templates/change-brief.md`) with: asset, metric, baseline (`value · source · date`), expected effect (labelled "estimate"), window start and end, pass rule, fail rule, rollback, approval (a DEC ID, or "n/a: reason"), and status. The pass and fail rules are written before the window starts and are not edited afterwards; if they must change, close the brief as `unmeasured` or `inconclusive` and start a new one.
- **Why:** a rule written after the data gets bent toward the result.
- **Evidence:** Source business (a local mobile service business, 2026): built as the PR-description rule for every website change (data, expected effect as an estimate, measurement window); first windows were still open at the time of the audit.

### M04-R03 — One change per asset per window; stagger tests; refuse overlaps
`[D-IMPLEMENTED]` Two briefs with status `live` on the same asset may not have overlapping windows. Stagger changes: finish a window before the next change on that asset starts. Different assets can be changed in parallel only if their audiences do not overlap in a way that confounds the metric (for example two changes on pages that feed the same checkout). Check overlaps with `prompts/overlap-check.md` before shipping and let the ledger lint (RI11) refuse overlaps.
- **Why:** two changes in one window make the read-back meaningless.
- **Evidence:** Source business (a local mobile service business, 2026): adopted as a measurement-window rule; all windows were still open at the time of the audit, so no result existed.

### M04-R04 — Read back at the window's end, from the source named in the brief
`[D-OBSERVED]` On or soon after `window_end` (within 7 days), write `changes/CHG-<nnnn>-<slug>/READBACK.md` (template `templates/read-back.md`): the reading from the source named in the brief, the result (`pass`, `fail`, `inconclusive`) against the rules written beforehand, confounders, and the label for the local result (`LOCAL-PROVEN`, `LOCAL-OBSERVED`, `LOCAL-REJECTED` or `none`). Then update the brief status to `closed` and update any rule or knowledge file the result changes, keeping the original label beside the local one. Use `prompts/read-back-writer.md`.
- **Why:** without the read-back there is no learning, and the written rules keep the result honest.
- **Evidence:** Source business (a local mobile service business, 2026): an improvement claim was written before any window had closed and was confounded by a new analytics property; windows had been set but read-backs were not yet due.

### M04-R05 — Unmeasured changes are recorded and never counted as progress
`[D-OBSERVED]` If a change is made without a brief (an emergency fix, a founder instruction, a platform-forced change), append a row to `changes/UNMEASURED.md` the same day with the reason. Unmeasured rows are listed in the weekly review and never counted as progress, wins or evidence in any report.
- **Why:** hiding unmeasured changes makes later results unreadable (a change you forgot is a confounder).
- **Evidence:** Source business (a local mobile service business, 2026): a batch of website changes was merged over about two weeks, and an improvement claim was written before any window closed, so effects could not be attributed.

### M04-R06 — Rank guard and conversion guard with a noise floor and a cause checklist
`[HYP]` Run a daily guard on each guarded metric (organic position or clicks for search; conversion rate or revenue per session for stores or lead flows). It raises a drop only when the metric falls below a written noise floor (a minimum change that is bigger than normal day-to-day variation). On a drop, run the cause checklist in this order: your own changes in the last 14 days (briefs, unmeasured rows, platform changes, ad changes, price changes, theme or app changes), data outages, seasonality, then outside causes. Fix with the fix template and log every drop in `templates/drop-guard-ledger.md`.
- **Why:** self-inflicted drops are the most common and the cheapest to fix; a noise floor prevents false alarms at low traffic.
- **Test it:** metric = share of logged drops that exceed the noise floor and are traced to a cause; window = 8 weeks; pass rule = at least 1 true self-caused drop found and fixed, or a written finding that traffic is below the useful level and the guard stays in log-only mode. Run through a change brief (M04). (Source business, a local mobile service business, 2026: a daily rank guard was live for about a week and mostly logged noise at very low traffic.)

### M04-R07 — Fix cannibalisation with consistent anchors and one owner page per query
`[HYP]` When two pages compete for the same query (collection, product, article), pick one owner page per query, link internal anchors to the owner page with consistent anchor text, and adjust the other pages to a different intent. Do not delete pages without a brief.
- **Why:** pages that share a query split impressions and rankings between them.
- **Test it:** metric = impressions and average position for the owner query on the owner page (search export); window = 28 days after the change and after the search tool re-crawls; pass rule = the owner page's position improves by at least 1 place or its clicks rise by the margin in the brief, with no fall on the other page's own queries. Run through a change brief (M04). (Source business, a local mobile service business, 2026: the change was live and the first measurement was scheduled weeks later; no result existed.)

### M04-R08 — Before retitling a page, list the queries it already gets and keep them
`[HYP]` Before changing a page's title or main heading, export the queries that page already gets impressions for (last 90 days). Keep the highest-impression terms in the new title or heading unless the brief states why a term is being dropped. Record the list in the brief.
- **Why:** removing a term the page already ranks for can lose that ranking.
- **Test it:** metric = impressions and position for the kept and dropped query lists on that page; window = 28 days; pass rule = no kept query loses more than the noise floor and total clicks do not fall; fail rule = a kept term's position worsens by more than the noise floor. Run through a change brief (M04). (Source business, a local mobile service business, 2026: a retitled page's position for a dropped term worsened while its impressions doubled; the cause was unproven.)

### M04-R09 — Trials with keep and remove rules fixed before the run
`[D-PROVEN]` For any tool, app, workflow or approach under trial, write the keep rule and the remove rule before starting, using `templates/trial-plan.md`: what is measured, the threshold, the end date, and who decides. At the end, apply the rule and record the decision. Do not extend a trial because it looked promising.
- **Why:** trials without prior rules continue indefinitely on hope.
- **Evidence:** Source business (a local mobile service business, 2026): a knowledge-graph tool was removed when the trial showed +2% tokens and +15% time with no quality gain.

### M04-R10 — Search data lag and limits are part of the window
`[EXT]` Search Console performance data is reported with a delay of a day or two, some queries are anonymised, and positions are averages. Open windows for search changes after the re-crawl and read exported data, not the screen. State the lag in the brief.
- **Why:** reading too early or from the screen turns noise into a result.
- **Source:** Google Search Console Help, "Performance report (Search)" https://support.google.com/webmasters/answer/7576553 · **Verify by:** 2027-05-31

### M04-R11 — Window length and traffic floor
`[HYP]` Set each window to cover at least two full weeks (a full business cycle at least twice), and longer when the metric's weekly count is low. If the weekly count of the outcome (orders, leads) is under about 30, do not claim a pass or a fail on small differences: record `inconclusive` unless the effect is larger than the written margin.
- **Why:** short windows and small counts produce random results.
- **Test it:** metric = share of closed briefs whose result is `inconclusive`; window = the first 10 closed briefs; pass rule = fewer than half `inconclusive` after raising window length for low-count metrics, with no brief changed after the fact. Run through a change brief (M04).

## 4. Procedure

### 4.1 Write a change brief
Use `templates/change-brief.md` and `prompts/change-brief-writer.md`. Frontmatter fields are fixed:
```
id, asset, metric, baseline (value · source · date), expected_effect (labelled estimate),
window_start, window_end, pass_rule, fail_rule, rollback, approval (DEC-xxxx or "n/a: reason"),
status (proposed|live|reading|closed|unmeasured)
```
1. **Reason.** What data shows a problem or opportunity? Cite the file or export. If you cannot name data, stop (M04-R01).
2. **Asset.** One page, listing, ad set, flow or profile. Name it exactly (URL, ID).
3. **Metric.** One primary metric with a named source (an export or API; M03). Add one guardrail metric (for example conversion rate must not fall while traffic rises).
4. **Baseline.** Value, source, date. At least 14 days of data where available. If none: `not-measured`, fix date, and do not start.
5. **Expected effect.** A number or range, labelled "estimate". Never write a bare number.
6. **Window.** Start and end dates (UTC). Minimum two full weeks; see 4.3.
7. **Pass rule and fail rule.** Written as measurable conditions: "pass: add-to-cart rate up by at least 0.5 points over baseline with sessions within ±15%; fail: down by 0.3 points or more; between: inconclusive."
8. **Rollback.** What to do and who does it (M02 rollback note).
9. **Approval.** The DEC row of the founder's approval, or `n/a: <reason>` for changes the Authority matrix lets the AI make alone.
10. Save as status `proposed`. Commit.

### 4.2 Check for overlaps
1. List all briefs with status `live` or `proposed` for the same asset (use `prompts/overlap-check.md`).
2. If any window overlaps, do not start. Choose: wait, merge into one brief with one combined hypothesis, or close the older brief as `inconclusive` with a reason.
3. Also check related assets: pages that feed the same product or checkout, the same ad set audience, the same email list. Note any shared-audience overlap in the brief.
4. Check the Authority matrix and the unmeasured register for recent changes to the same asset in the last 14 days; they confound the baseline. Wait until the baseline is clean, or write them into the confounders field.

### 4.3 Choose the window
1. Start with two full weeks.
2. If the weekly outcome count is under about 30, lengthen to 4 weeks or more, and widen the pass margin.
3. For search changes, start the window after the page is recrawled (request indexing) and allow for data lag (M04-R10).
4. Avoid known events (holidays, sales, launches) inside the window. If unavoidable, name them as confounders.
5. Write window dates into the brief before shipping.

### 4.4 Ship through the M02 gates
1. The brief is `proposed`. Build the change; test (M02); independent review; founder approval of the exact version; release; live check.
2. Set the brief status to `live` on the release date. Save the baseline reading file.
3. Do not edit the asset again until `window_end`, except for rollback. If you must, close the brief as `inconclusive` and open a new brief.

### 4.5 Read back
Use `templates/read-back.md` and `prompts/read-back-writer.md`.
1. At `window_end`, set status `reading`.
2. Pull the metric from the source named in the brief (an export or API). Save the export. Do not use a different source.
3. Compare with the baseline and the pass and fail rules exactly as written.
4. Check confounders: other changes (briefs and unmeasured rows), ad or price changes, outages, holidays, a change in measurement (new property).
5. Write the result: `pass`, `fail` or `inconclusive` (also if the count was too low or a confounder dominates).
6. Choose the label: `LOCAL-PROVEN` (pass, no dominant confounder, count adequate), `LOCAL-REJECTED` (fail, same conditions), `LOCAL-OBSERVED` (direction seen, not decisive), `none` (inconclusive).
7. Set the brief status `closed`.
8. Update knowledge or rules: add the local label beside the original provenance label in the rule or `knowledge/` file. Never delete the original label (provenance promotion path).
9. Ask the founder for outcome acceptance (decision row) if the change had a business goal.

### 4.6 Record an unmeasured change
1. Append a row in `changes/UNMEASURED.md` the same day: date, asset, what changed, why there was no brief, who approved, follow-up.
2. If the change is large, open a brief retroactively with status `unmeasured`; do not claim a result.
3. List it in the weekly review under "Unmeasured changes". It is not progress.

### 4.7 Rank guard and conversion guard (daily; P2, automated at P3)
Use `templates/drop-guard-ledger.md` and `prompts/guard-triage.md`.
1. **Guarded metrics:** per page group, organic clicks and average position (search export or API); per store or flow, conversion rate and revenue per session; for lead models, lead count and form completion rate.
2. **Noise floor:** compute from the last 8 weeks: the weekly standard variation of the metric. Write the floor (a drop smaller than it is not logged as a drop). At very low traffic, run in log-only mode.
3. **Daily check:** compare today's (lagged) value to the 7-day average. Below the floor? Log a row.
4. **Cause checklist, in order:** (a) own changes in the last 14 days (briefs, unmeasured rows, theme or app updates, price or shipping changes, ad changes); (b) measurement outage (tag or property broken); (c) seasonality or calendar; (d) platform or algorithm change; (e) competitor or external event.
5. **Fix template:** cause, action, owner, due, rollback if own change, evidence. If the cause is your own change, roll back first, investigate second.
6. Add a ledger row every day the guard fires, with the result of the fix.

### 4.8 Cannibalisation check
1. Export queries by page for the last 90 days. List queries for which 2 or more pages get impressions.
2. For each query choose an owner page (best match for the intent and with the best position).
3. Check internal links: every internal link for that query should point to the owner page with consistent anchor text.
4. Change one thing per brief: anchors (brief 1), then page focus of the non-owner (brief 2). Do not combine.
5. Read back at 28 days after recrawl: owner page position, total impressions across both pages, clicks.

### 4.9 Retitle checklist
Use `templates/retitle-checklist.md`.
1. Export the page's queries (last 90 days).
2. Mark the top queries by impressions to keep (at least the top 5, and any query with clicks).
3. Draft the new title or heading so that every kept query's main term appears.
4. Write the brief: kept list, dropped list with reason, expected effect (estimate), window 28 days after recrawl.
5. After release: request indexing; check the live title (live check).
6. Read back: positions and clicks for the kept and dropped lists.

### 4.10 Trial with keep and remove rules
Use `templates/trial-plan.md`.
1. Write the question, measure, threshold for keep and for remove, trial dates, cost cap and decider before starting.
2. Run the trial with the same tasks or traffic as the baseline (a one-agent baseline for multi-agent setups).
3. At the end, apply the rule mechanically. Record the decision as a ledger row.
4. If the result is "remove", remove and record the removal. If "keep", set a re-check date.

### 4.11 Experiment register
Keep `changes/EXPERIMENTS.md` (template `templates/experiment-register.md`): one row per hypothesis (`[HYP]` or `[EXT]` rule being tested locally), linked brief, status and local result label. This is the promotion path from `[HYP]`/`[EXT]` to `[LOCAL-…]`.

## 5. Templates and prompts

Templates:
- [`templates/change-brief.md`](templates/change-brief.md)
- [`templates/read-back.md`](templates/read-back.md)
- [`templates/unmeasured.md`](templates/unmeasured.md)
- [`templates/experiment-register.md`](templates/experiment-register.md)
- [`templates/drop-guard-ledger.md`](templates/drop-guard-ledger.md)
- [`templates/retitle-checklist.md`](templates/retitle-checklist.md)
- [`templates/trial-plan.md`](templates/trial-plan.md)

Prompts:
- [`prompts/change-brief-writer.md`](prompts/change-brief-writer.md)
- [`prompts/read-back-writer.md`](prompts/read-back-writer.md)
- [`prompts/overlap-check.md`](prompts/overlap-check.md)
- [`prompts/guard-triage.md`](prompts/guard-triage.md)

Shared: [`prompts/change-brief-writer.md`](../../prompts/change-brief-writer.md), [`prompts/read-back-writer.md`](../../prompts/read-back-writer.md); core templates [`change-brief.md`](../../core/templates/change-brief.md), [`read-back.md`](../../core/templates/read-back.md), [`unmeasured.md`](../../core/templates/unmeasured.md), [`experiment.md`](../../core/templates/experiment.md); skills [change-impact-brief](../../skills/change-impact-brief/SKILL.md), [search-monitor](../../skills/search-monitor/SKILL.md), [tool-value-test](../../skills/tool-value-test/SKILL.md).

## 6. Reference implementations

| Capability needed | Reference implementation |
|---|---|
| Gate: briefs have all fields; two `live` briefs on one asset with overlapping windows is an error; unmeasured register never counted | [RI11 — ledger lint](../../reference-implementations/RI11-ledger-lint-privacy-guard/SPEC.md) |
| Briefs and read-backs as `verify` evidence (states `measured`) | [RI13 — verification blocks runner](../../reference-implementations/RI13-verification-blocks-runner/SPEC.md) |
| Test-integrity for any change shipped (M02) | [RI02 — built-output guard tests](../../reference-implementations/RI02-built-output-guard-tests/SPEC.md) |
| Environment-gated indexing so previews are not indexed (changes on search assets) | [RI03 — environment-gated indexing](../../reference-implementations/RI03-environment-gated-indexing/SPEC.md) |
| Stale reports for open windows with no read-back | [RI14 — walk test and stale report](../../reference-implementations/RI14-walk-test-and-stale-report/SPEC.md) |

## 7. Worked example

- [`examples/kestrel-pdp-change.md`](examples/kestrel-pdp-change.md) — *Synthetic example.* A product-page size-guide change from brief to read-back, with an overlap refusal and a conversion guard.
- [`examples/harbor-lane-retitle.md`](examples/harbor-lane-retitle.md) — *Synthetic example.* A retitle with a kept-query list and a cannibalisation check.
- [`examples/source-business-retitle.md`](examples/source-business-retitle.md) — *Example from the source business (sanitised).* The retitle that lost a term.

## 8. Failure modes and anti-patterns

| Failure mode | Early signal | Detection | Fix |
|---|---|---|---|
| Changes without briefs | Site history shows changes with no `CHG-` ID | Compare change history to `changes/` | Record in UNMEASURED; add the gate rule |
| Overlapping changes | Two `live` briefs on one asset | Ledger lint overlap check | Close or merge |
| Pass rule edited after the data | Brief file changed after `window_start` | Version control diff | Close as inconclusive; new brief |
| Early victory | "Grew after our changes" before `window_end` | Weekly review vs window dates | Remove the claim |
| Confounded read-back | Another change or new property in the window | Confounders field empty while changes exist | Mark `inconclusive` |
| Drop guard noise | Many logged drops, none traced to a cause | Guard ledger shows only "noise" | Raise the floor; log-only mode |
| Unmeasured changes counted as wins | A weekly review lists an unmeasured row as an achievement | Review audit | Remove; keep as note |
| Read-back never done | Brief `live` past `window_end` + 7 days | Stale report | Do the read-back or close as `inconclusive` |
| Retitle drops a ranking term | Position for an old term falls after a retitle | Kept-query list vs result | Restore the term; new brief |
| Trial never ends | No decision date | Trial plan check | Apply the rule on the end date |

## 9. Metrics

| Metric | How to measure | Cadence | What counts as a result |
|---|---|---|---|
| Brief coverage | Public changes with a brief ÷ all public changes (from change history) | Weekly | 100% (unmeasured rows counted separately and never as coverage) |
| Read-backs on time | Closed briefs with `read_on` within 7 days of `window_end` ÷ closed briefs | Monthly | 80% or more (P2) |
| Local results recorded | Read-backs with a label other than `none` | Monthly | At least 1 by P2 |
| Overlaps refused | Overlapping briefs stopped before start | Monthly | Reported (not a target) |
| Inconclusive share | Inconclusive results ÷ closed briefs | Monthly | Falls as windows lengthen for low-count metrics |
| Drops traced to own changes | Guard rows with cause "own change" | Monthly | Reported; each has a fix row |

## 10. Done criteria

Manual forms with "how to check" are in `checklists/P1.md`, `P2.md`, `P3.md`.

### P1
- [ ] **M04-P1-01** `changes/` exists and a gate rule is recorded in the Rules section of `memory/DECISIONS.md`: no public or marketing change starts without a brief or an `unmeasured` row. *Evidence:* file
- [ ] **M04-P1-02** For the last 30 days, every public or marketing change in the publishing and site change history has a `changes/CHG-*/BRIEF.md` or a row in `changes/UNMEASURED.md`. Coverage is 100%. *Evidence:* file
- [ ] **M04-P1-03** Every brief has all frontmatter fields filled, a baseline of the form `value · source · date`, an expected effect labelled as an estimate, and a pass rule and fail rule written before `window_start`. *Evidence:* file
- [ ] **M04-P1-04** No two briefs with status `live` share an asset with overlapping windows. *Evidence:* test-report
- [ ] **M04-P1-05** At least one `READBACK.md` is complete: reading taken after `window_end`, from the source named in the brief, result is pass, fail or inconclusive, and the label is set. *Evidence:* read-back
- [ ] **M04-P1-06** `changes/UNMEASURED.md` exists, and no row in it is counted as progress in any weekly review or status file. *Evidence:* file

### P2
- [ ] **M04-P2-01** At least 3 briefs are closed with a complete read-back. *Evidence:* read-back
- [ ] **M04-P2-02** At least one read-back result is recorded as `LOCAL-PROVEN` or `LOCAL-REJECTED` and the matching rule or knowledge file shows the label beside the original label. *Evidence:* read-back
- [ ] **M04-P2-03** Read-backs were completed within 7 days of `window_end` for at least 80% of closed briefs. *Evidence:* read-back
- [ ] **M04-P2-04** A drop-guard ledger exists, with a noise floor written for each guarded metric, and each logged drop has a cause-checklist entry. *Evidence:* file

### P3
- [ ] **M04-P3-01** The drop guard (rank and conversion) runs automatically from a platform API or export on a schedule, and its last 14 daily results are saved. *Evidence:* export
- [ ] **M04-P3-02** Each P3 mechanism in use has a trial plan with keep and remove rules written before the run and a recorded decision after. *Evidence:* file

## 11. Dependencies, cost and effort

- **Depends on:** M01 (ledger rule for the gate, `changes/` folder), M02 (build, test, review, approval, live check before `live`), M03 (baseline and source for the metric).
- **Used by:** every module that changes a public asset (M06, M07, M09, M10, M14, M15).
- **Cost:** no tool cost. Search and analytics exports are free.
- **Effort:** a brief takes 15 to 30 minutes of AI work and one founder card (or a pre-authorized mission). A read-back takes 20 minutes. Drop guard at P2 is a daily 5-minute check; P3 automates it.

## 12. Adapters

See [`adapters/analytics/README.md`](../../adapters/analytics/README.md) (exports and APIs for metrics), [`adapters/site/README.md`](../../adapters/site/README.md) (change history, theme versioning, draft previews), [`adapters/ads/README.md`](../../adapters/ads/README.md) (ad-account change logs, experiment tools).

## 13. Review date

Re-verify the `[EXT]` source (M04-R10) by **2027-05-31**. Review each `[HYP]` rule when its first local read-back closes: record the result as `[LOCAL-…]` beside the original label.
