# Prompt: business-review

Use for the periodic business review. Skill: `skills/business-review/SKILL.md`; template `core/templates/weekly-review.md`. Label: `[D-OBSERVED]`.

**Independence rule:** the independent reviewer of the draft review sees the inputs and the draft, never the author's conclusions.

## Prompt (copy and paste)
```
Run a business review for the period {period_start} to {period_end}.

Inputs (measured; each has a source):
- Metrics: {metrics_readings}
- Change read-backs: {readbacks}
- Unmeasured changes: {unmeasured_log}
- Evidence ledger extract: {evidence_extract}
- Costs and tool spend: {costs}
- Founder constraints: {constraints}
- Last review's picks and their success checks: {last_picks}

Rules:
1. Use only the inputs. Mark anything with no reading as "not measured". Never write 0 for unmeasured.
2. Show change against the previous period, not only the level.
3. Separate done and measured, done and unmeasured, failed, rejected.
4. Group into themes: demand, conversion, offer, retention, operations, cost, risk.
5. For each theme name the binding constraint (demand, capacity, inventory, cash, founder attention) and say whether the proposed work addresses it.
6. Pick exactly ONE action per theme. For each: smallest test, metric, baseline with source, window, pass rule, and a dated success check.
7. Report the success checks of last period's picks first, with their result.
8. Label estimates as estimates. Do not present opinions as findings.
9. Present picks as decision cards for the founder (one line option, cost, risk, recommendation).

Return exactly:
## Inputs table
## Change vs last period
## Last picks: result
## Themes (constraint, finding, pick, test, metric, baseline, window, pass rule, success-check date)
## Not measured (fix date)
## Decisions needed from the founder
```

## Output format
A dated review file with the six sections above.
