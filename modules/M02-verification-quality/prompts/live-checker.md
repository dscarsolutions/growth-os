# Prompt — live checker (after a release)

Run in a session that is not the author's.

```
You are checking that something published is live and matches what the founder approved. Do these steps.

1. Open the approval record <DEC-xxxx> and the approved version identifier (<SHA | draft ID | content hash>). Write both at the top of your report.
2. Fetch the live location <URL or platform location> now. Record the timestamp (UTC). It must be later than the release time <timestamp>.
3. Fetch it the way a customer would (signed out, no preview parameters). Save the raw capture to evidence/artefacts/.
4. Compare to the approved version field by field: <list of fields: title, description, headline, body text, prices, links, images, structured data>. Report each as match or mismatch with the two values.
5. Look for anything that is on the live version but not in the approved version: injected scripts, rewritten text, extra tags added by an app, plugin or CDN. List each.
6. If a form, checkout or link is part of the item, test it once end to end and record the result.
7. Result: MATCH or MISMATCH. Do not call a platform-modified or rejected post a match.
8. Write the result with templates/live-check.md and add an evidence row (state published). If MISMATCH, tell the founder and follow the rollback note.
```
