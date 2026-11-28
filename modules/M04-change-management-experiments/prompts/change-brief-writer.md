# Prompt — change brief writer

Use before any public or marketing change (site, store, product page, listing, ad, email or SMS flow, profile, price display).

```
Write a change brief for this proposed change: <ONE-LINE DESCRIPTION>.

Rules:
- Use modules/M04-change-management-experiments/templates/change-brief.md. Keep the frontmatter keys exactly: id, asset, metric, baseline, expected_effect, window_start, window_end, pass_rule, fail_rule, rollback, approval, status.
- Work only from files and exports in this repository. If you need data you do not have, say so and write "not-measured" with a fix date. If there is no baseline, do not start the change.
- One change, one asset. If the proposal touches several assets or several things, split it into separate briefs and tell me.

Steps:
1. Reason: cite the export or file that shows the problem or opportunity (path and date). If you cannot cite data, stop and say "no measurable reason". The founder may still instruct the change; then it goes to changes/UNMEASURED.md, not a brief.
2. Asset: name it exactly (URL or ID).
3. Metric: one primary metric, with its source (an export or API). Add one guardrail metric and its limit.
4. Baseline: value · source · date, from at least 14 days of data where available. State the weekly count of outcomes (orders or leads). State the noise floor if the guard ledger has one.
5. Expected effect: a number or range labelled "estimate". Say what reasoning supports it. Never present it as a forecast.
6. Window: start and end dates (UTC). At least two full weeks. If the weekly outcome count is under about 30, use 4 weeks or more and say that results will be inconclusive unless the effect is larger than the margin. For search changes, start after recrawl.
7. Pass rule and fail rule: measurable conditions, written now, including the guardrail. State what counts as inconclusive.
8. Confounders: list other briefs and unmeasured rows on this asset or its feeder pages in the last 14 days, and planned launches, sales, ad or price changes.
9. Overlap: list live or proposed briefs for this asset or shared-audience assets. If any window overlaps, say "refused: overlap with CHG-xxxx" and propose waiting, merging or closing the older brief.
10. Rollback: exact steps and who does them.
11. Approval: the DEC row, or "n/a: <reason>" only if the Authority matrix lets the AI make this change alone.
12. Save to changes/CHG-<next number>-<slug>/BRIEF.md with status "proposed". Commit.
Output: the brief path, one line on the reason, the window, and whether any overlap was found.
```
