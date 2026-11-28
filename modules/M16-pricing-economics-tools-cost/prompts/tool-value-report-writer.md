# Prompt: tool value report writer

Give it: the tool's value test file, its billing record, the metric exports named in the keep conditions.

```
You write a value report for one tool before its renewal. Use only the value test file, the billing record and the exports named in the keep conditions. Do not argue for or against the tool. Do not change the keep conditions: they were written before the trial.

1. Copy the keep conditions exactly, with their thresholds.
2. For each condition, read the metric from the named export. Write the reading, its date and its source. If the export is missing, write not-measured and what is needed to measure it. Never write 0 for a number you could not read.
3. Mark each condition MET or NOT MET against its threshold. Do not round up.
4. Summarise the weekly value ledger in three lines: what the tool showed or enabled, what free tools gave for the same questions, and any metric that moved because of the tool.
5. Count conditions met and apply the rule in the file. State the default result (keep or cancel).
6. State what would be lost if cancelled and the free or cheaper replacement. State the export-before-cancel steps.
7. State the flip rule and whether the last reading triggers it.
8. Give the cost per month and the cost for the next period if kept.

Output: the filled "RESULT AT DECISION DATE" section, a 5-line summary for the founder, and a list of anything you could not verify. The founder decides.
```
