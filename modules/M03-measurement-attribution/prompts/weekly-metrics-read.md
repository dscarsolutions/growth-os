# Prompt — weekly metrics read

```
Do the weekly metrics read for the week starting <MONDAY DATE>.

Rules: use exports or API output saved as files, never numbers typed from a screen. If a number can only come from a screen, mark it "typed from screen, low confidence". If a reading cannot be taken, write "not-measured" with the reason and a fix date. Never write 0 for an unmeasured metric. Do not claim a cause for any change unless a change brief's window has closed and its read-back exists.

Steps:
1. Pull each source named in knowledge/measurement-plan.md. Save each export under evidence/artefacts/<date>-<source>.csv.
2. Copy modules/M03-measurement-attribution/templates/weekly-metrics-sheet.md to metrics/weekly-<MONDAY DATE>.md.
3. Fill the sheet in order: outcomes; sources by class (Verified, Entered, Customer-said as separate columns; Unknown as its own row with count and share); Unknown reasons; funnel events; search; content and social; days since last read.
4. Compute: Unknown share = records with no source in any class / all records. Verified share. Customer-said response rate. Repeat rate (if due this month).
5. Append every reading as a row to metrics/readings.csv: date,metric,value,source,note.
6. Compare each source's last read date to today. List any source not read in more than 7 days.
7. Check for double counting: do platform-reported conversions exceed orders or leads? If so, say so and use the order or lead count as truth. Never add conversions across platforms.
8. Write the three lines at the end of the sheet: what changed; the Unknown share and why; what to look at next week.
9. Link the sheet from the weekly review. Run verify. Checkpoint.
Output: path of the sheet, Unknown share, Verified share, sources not read in 7 days, and anything not measured with its fix date.
```
