# Scheduled routine spec

One file per routine in `knowledge/routines/`. The routine is registered (`AUTO-xxx`) before it is switched on.

```
Routine name:                      Registry ID: AUTO-
Purpose (one sentence, tied to a bottleneck or metric):
Owner (a person responsible for its output):
Output type: draft-only (default) | action (needs a decision row naming the action)
Window (UTC):                      Runs on: hosted runner | always-on machine (name)   (not a working laptop)
One heavy job at a time? yes     Heavy local work only when the founder is not using the machine: yes
Budget: usage or cost per run ___ ; per month ___ ; stop at limit; warn at 50% and 80%
Inputs (read-only sources):
Outputs (where drafts or reports are written):
Approval cards: at most ___ open at once (default 5). The routine stops producing when the cap is reached.
Never does: merge, post, publish, edit listings, send messages, sign in with typed credentials, change permissions, message the founder outside the report.
Verify before done: output saved and committed; drafts cold-read for price, address and customer data; numbers matched to the source.
Report: 3 to 5 lines, yes or no items, sent at ___ (UTC).
HEALTH CHECK
- Morning check confirms: the routine ran (log entry), output exists, within budget.
- A missed run is reported in one line the same morning.
- Who reads the health check:
OFF SWITCH (exact place):
Review date (does it still earn its budget?):
```
