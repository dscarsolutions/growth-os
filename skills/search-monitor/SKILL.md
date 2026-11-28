---
name: search-monitor
description: Use to watch search rankings and the conversion rate of changed pages after a change, so a loss is caught inside the measurement window. An experiment, not a proven method.
module: M04
label: HYP
---
# Search monitor (rank and conversion guard)

## When to use
- After a change to a page that earns search traffic, during its measurement window.
- As a standing weekly check on the top pages, if search is an active channel.

## Inputs
- Search console export (queries, pages, clicks, impressions, position) and analytics export.
- The change brief with metric, baseline and window.
- Optionally a rank tracker export. Name a capability, not a product (see `adapters/analytics/README.md`).

## Steps
1. Test it first as an experiment: write a change brief for the monitor itself with the metric (days to detect a loss, false alarm count), window and pass rule. **Why:** this skill is a hypothesis; it has not been shown to work.
2. Take a baseline for the pages and queries in the brief from exports, with dates. **Why:** a drop is only a drop against a baseline.
3. Check daily or weekly from exports, not screens: position, clicks, impressions, and conversion rate of the page. **Why:** exports can be re-verified; typed numbers cannot.
4. Use a threshold set in advance (for example, clicks down by more than a stated percent against baseline over a stated period, with the sample size above a floor). **Why:** thresholds chosen afterwards fit the story.
5. When the threshold trips, check seasonality, tracking breaks, and index status before blaming the change. **Why:** most alarms are tracking or demand shifts.
6. If the change is the likely cause, apply the brief's rollback rule or ask the founder with a decision card. **Why:** the rollback was agreed before.
7. Record each alarm, cause and outcome. After 8 weeks compute the false alarm rate and decide keep or remove. **Why:** the monitor must earn its cost.

## Pitfalls
- Small counts: a page with a handful of clicks swings by chance. Use a floor.
- Rank-tracker positions vary by location and personalisation.
- Treating a tool's score as the metric. The metric is clicks, conversion and revenue or leads.
- Typing numbers from screens.

## Checks before done or sending
- [ ] Baseline and threshold fixed before the window.
- [ ] Numbers come from exports with dates.
- [ ] Sample floor stated.
- [ ] Alarm log kept.

## Scope limits
- Read-only monitoring. No automatic rollbacks or publishing.
- Label stays `[HYP]` until a local read-back shows it detected a real loss.

## Output
A weekly table: page, baseline, current, change, threshold tripped (y/n), likely cause, action.
