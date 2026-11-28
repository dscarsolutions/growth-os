# Prompt — path-test runner

Use per route, after any change to the route, and at least every 30 days.

```
Run an end-to-end path test for the route: <ROUTE>. Use the live site, not a staging copy.

1. Build a tagged link: <live URL>?utm_source=path-test&utm_medium=path-test&utm_campaign=<YYYYMMDD>.
2. Open templates/path-test-record.md and fill the header. Record the start time in UTC.
3. Visit the link as a first-time visitor (clean browser profile or private window). Choose the consent option that is most restrictive first, run the route, then repeat with consent granted. Record both results.
4. Complete the action: place a test order with the smallest allowed payment or a test payment mode if available; submit the form with the text "TEST do not contact"; tap the call or text link and complete a test call or message; send a test DM.
5. For each hop in the record (page loads, event seen in the debug view, action succeeds, record created, source captured automatically, visitor confirmation, business notification, event deduplicated) write what you observed and the UTC time. Capture the debug view as an export or screenshot and save it under evidence/artefacts/.
6. If any hop fails, the route FAILS. Write the failing hop and the likely cause. Do not mark pass. Do not fix anything outside your permissions: raise a decision card or a task.
7. Clean up: cancel or refund the test order, flag the lead or call as test, and confirm it is excluded from reports. Write down how you excluded it.
8. Add an evidence row (state: tested, type: file) and give the next test date.
9. Report: PASS or FAIL for the route, the failing hop if any, and the evidence path. Never report PASS from a tag manager preview alone.
```
