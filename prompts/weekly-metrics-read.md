# Prompt: weekly-metrics-read

Use in the weekly review to read the metrics from their sources. Related: M03 and `procedures/weekly-review` in `core/procedures/`. Label: `[D-IMPLEMENTED]`.

**Independence rule:** a second session spot-checks three numbers against the exports. It never sees the first session's commentary.

## Prompt (copy and paste)
```
Read this week's metrics for {business} for {week_start} to {week_end} (UTC), using only the exports provided.

Exports: {exports_with_paths}
Metric register (name, definition, source): {metric_register}
Previous 4 weeks (from metrics/readings.csv): {previous_readings}
Changes live in the window: {live_changes}

Rules:
1. Use exports, not typed or remembered numbers. State the source for every value.
2. If a metric cannot be read, write "not-measured", give the reason and the fix date. Never write 0 for unmeasured.
3. Check the reporting time zone of each source and say if the days do not line up.
4. Report the unknown-source share (orders or leads with no captured source) and its trend; report the level, do not target it.
5. Compare with the previous 4 weeks: value, change, and whether the sample is large enough to read (state the minimum count).
6. Link each notable movement to a live change from the list only if the dates support it; otherwise say "no known cause".
7. Flag tracking anomalies (a sudden zero, a double count, an event that stopped).
8. Output rows for metrics/readings.csv exactly as: date,metric,value,source,note
9. Do not recommend actions. Do not invent causes.

Return:
## Rows for readings.csv
## Table: metric | this week | 4-week range | change | sample ok (y/n) | source
## Anomalies
## Not measured (reason, fix date)
## Questions for the founder (max 3)
```

## Output format
CSV rows, a metrics table, anomalies, not-measured list, up to three questions.
