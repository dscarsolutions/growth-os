# Prompt — overlap check

Run before shipping any change and whenever a new brief is proposed.

```
Check for overlapping changes before CHG-<nnnn> starts.

1. Read every changes/CHG-*/BRIEF.md. For each, take: id, asset, status, window_start, window_end.
2. Build a table of briefs with status "proposed", "live" or "reading" for the asset of CHG-<nnnn>. Exact asset match first.
3. Overlap rule: two briefs on the same asset whose windows (window_start to window_end, inclusive) share any day overlap. This is an error. List each pair.
4. Related-asset check: list other briefs whose assets feed the same product page, checkout, collection, ad set audience, email list or landing page as this asset. Their overlapping windows are warnings that confound the metric. List each.
5. Read changes/UNMEASURED.md. List rows on this asset or its feeder pages dated within the last 14 days (they confound the baseline).
6. Read the site, ad account and publishing change history for the last 14 days. List any change with no brief and no unmeasured row (and add it to UNMEASURED now).
7. Output:
   - OVERLAP ERROR: <pairs> => do not start. Options: wait until <date>, merge into one hypothesis, or close the older brief as inconclusive with a reason.
   - WARNINGS: <related assets and unmeasured rows> => add to the brief's confounders field.
   - CLEAR: no overlap and no recent confounders.
Do not edit any brief. Report only, then update only the confounders field of CHG-<nnnn> if it is still "proposed".
```
