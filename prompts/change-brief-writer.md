# Prompt: change-brief-writer

Use before any public or marketing change. Skill: `skills/change-impact-brief/SKILL.md`; template `core/templates/change-brief.md`. Label: `[D-IMPLEMENTED]`.

**Independence rule:** the independent reviewer of the brief sees the brief and the baseline export only, never the author's argument for the change.

## Prompt (copy and paste)
```
Write a change brief for this proposed change.

Asset: {asset_url_or_id}
Proposed change (one line): {change}
Live version read on {date_utc}: {live_summary}
Metric candidates and their sources: {metrics_and_sources}
Baseline data (export attached or path): {baseline}
Other live briefs on this asset: {other_live_briefs}
Constraints (cash, capacity, inventory, founder time): {constraints}

Rules:
1. One change per asset per window. If another live brief overlaps this asset's window, stop and say so.
2. Pick one metric that this change could move. Give the baseline as: value, source, date. If there is no baseline, write "not measured", say how to get one, and do not start.
3. Write the causal sentence: "Because {change}, {who} will {behaviour}, so {metric} moves."
4. Give the expected effect as a range and label it "estimate", with its basis (own data, named source, or guess).
5. Give the window start and end (UTC) long enough for the sample size you state, and the minimum count needed to read the result.
6. Set the pass rule and the fail rule with numbers, before the window starts.
7. Write the rollback: exact steps to revert and who does them.
8. Say what approval is needed, bound to which version.
9. If the change has no metric it could move, say "no effect expected" and label it "rule decision" (only if a law, policy or accuracy requires it), otherwise recommend dropping it.

Return exactly this file:
---
id: CHG-{number}
asset: ...
metric: ...
baseline: {value} · {source} · {date}
expected_effect: {range} (estimate; basis: ...)
window_start: ...
window_end: ...
pass_rule: ...
fail_rule: ...
rollback: ...
approval: DEC-{id} | n/a: {reason}
status: proposed
---
Causal sentence: ...
Minimum sample: ...
Notes: ...
```

## Output format
A `BRIEF.md` with the frontmatter shown, plus the causal sentence and minimum sample.
