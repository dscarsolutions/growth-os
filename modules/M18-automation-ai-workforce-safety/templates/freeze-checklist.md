# Freeze checklist

Save as `knowledge/freeze-checklist.md`. One line per platform in the registry. Test once before G0 and after each registry change. Freeze means: stop everything that can send, post, publish or spend, keep the evidence, and be able to undo it item by item.

```
Business:                 Last tested (UTC):          Test evidence: EV-
Who may call a freeze:    the founder | the AI (when it finds an unknown automation or an unapproved outward action)
Who may restore:          the founder only, in writing, item by item

STEP 1. PRESERVE EVIDENCE (before pausing anything)
[ ] Export each platform's list of scheduled tasks, flows, connected apps and auto-post settings (path: evidence/artefacts/freeze-YYYYMMDD/)
[ ] Export sent history and posted history for the last 30 days from each sender
[ ] Save the registry as it is now

STEP 2. PAUSE (one line per platform; tick when done and note the time in UTC)
| Platform | What to pause | Where (exact place) | Done (UTC) | Verified paused by (how) |
|---|---|---|---|---|
| Email platform | all flows and campaigns | Flows list > select all > turn off | | |
| Social scheduler | queue and auto-publish | Queue > pause | | |
| Store | apps with send or publish permission | Apps > disable | | |
| Ad accounts | all campaigns | Campaigns > pause | | |
| Marketplace | publishing and auto-listing | Seller settings | | |
| AI tools with publish features | auto-publish | Tool settings | | |
| Scheduled agent jobs and routines (every platform) | all | each scheduler's list | | |
| Connected apps with send scope | revoke or hold | each account's third-party access page | | |
(add every platform in the registry)

STEP 3. BLOCK PUBLISHING
[ ] Authority matrix set to "no outward action" (record DEC row)
[ ] Public-presence freeze in force (M05): no site, listing, profile or price change until lifted

STEP 4. RESTORE LIST (what was on, in the order it may come back)
| AUTO | Name | Was on? | Restore only after | Restored (UTC) | Evidence |
|---|---|---|---|---|---|

STEP 5. TELL THE FOUNDER (one line)
"Frozen at [UTC]: [n] automations paused on [platforms]. Evidence saved at [path]. Nothing is restored until you write which items to restore."

STEP 6. INVESTIGATE (after the freeze, never before)
[ ] Compare sent history with approvals; list every difference
[ ] Find the actor of each unapproved action: which automation, which account, which permission
[ ] Fix the cause (remove the permission, delete the task); add or correct the registry row
[ ] Write the incident record (core/templates/incident.md)

STEP 7. TEST (every G0 and after each registry change)
[ ] Pause one low-risk automation using this list, verify it is paused, restore it from the restore list, verify it works; record evidence EV-
```
