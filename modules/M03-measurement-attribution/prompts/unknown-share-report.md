# Prompt — Unknown-share report

```
Produce the Unknown-share report for the week starting <MONDAY DATE>. Read-only.

1. Export the week's orders or leads with these columns: record ID, created date, channel, verified_source, entered_source, customer_said_source. Save under evidence/artefacts/.
2. Count: total records; records with a Verified source; with an Entered source; with a Customer-said source; records with all three empty (Unknown).
3. Unknown share = Unknown / total. Also report the share of each class. A record can appear in more than one class; never merge the classes and never infer a source.
4. For every Unknown record choose one reason: no tracking link (no UTM or click ID); consent declined; offline or phone with no source asked; survey skipped; data not connected to the record; test record; other (describe).
5. Rank reasons by count. The top reason is the fix for next week; name one concrete change and who does it.
6. Compare to the previous weeks (this is week <N> of 4 consecutive reports required for P1). Report the level; do not apply a pass threshold.
7. Append unknown_source_share to metrics/readings.csv.
8. Output a table: Class | Count | Share, then the Unknown row, then the reasons table, then the one fix.
Never present Unknown as zero or leave it out of the table.
```
