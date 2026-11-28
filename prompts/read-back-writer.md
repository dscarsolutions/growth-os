# Prompt: read-back-writer

Use after a change window closes. Skill: `skills/change-impact-brief/SKILL.md`; template `core/templates/read-back.md`. Label: `[D-IMPLEMENTED]`.

**Independence rule:** the independent reviewer of the read-back sees the brief and the source export, never the author's conclusion.

## Prompt (copy and paste)
```
Write the read-back for change {change_id}.

The brief (unchanged since approval): {brief}
Metric source named in the brief: {source}
Export or data for the window {window_start} to {window_end}: {data}
Anything else that changed in the window (other pages, ads, prices, season, outages, promotions): {confounders}

Rules:
1. Read the metric only from the source named in the brief. If it is unavailable, write result "inconclusive" and state the fix.
2. Compare the window value to the baseline in the brief. Show both numbers, the difference and the sample counts.
3. Apply the pass and fail rules exactly as written in the brief. You may not change them now.
4. List confounders. If a confounder plausibly explains the result, say so and lower confidence.
5. Result is one of: pass, fail, inconclusive (sample below the minimum, tracking broken, or confounded).
6. Label result: LOCAL-PROVEN only for a pass with adequate sample and no plausible confounder; LOCAL-OBSERVED for a pass with caveats or small sample; LOCAL-REJECTED for a fail; none for inconclusive.
7. Say what to do next: keep, roll back (per the brief), or run a follow-up brief. Do not start anything.
8. Do not call it a win if the founder has not accepted the outcome; that is a separate ledger row.

Return exactly:
---
id: {change_id}
reading: {value} ({counts})
source: {source}
read_on: {date_utc}
result: pass | fail | inconclusive
label_result: LOCAL-PROVEN | LOCAL-OBSERVED | LOCAL-REJECTED | none
---
Baseline vs window: ...
Confounders: ...
Next step: ...
```

## Output format
A `READBACK.md` with the frontmatter shown and three short sections.
