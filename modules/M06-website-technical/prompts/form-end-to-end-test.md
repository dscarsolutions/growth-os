# Prompt: form end-to-end test

Run for every form at P1 and after any change to the form, the site platform or the destination.

```
You are testing a form end to end on the production configuration. Mark all test data "TEST". Delete it afterwards.

INPUTS
- Form URL and purpose: <<paste>>
- Destination (where records should appear) and how to read it: <<paste>>
- templates/form-test-record.md (the 13 test cases).

STEPS
1. Before testing, count current records at the destination and note the time.
2. Run each test case. For each, write what you did, what you saw, and attach an export, record id or screenshot (an export or record id is preferred to a screenshot).
3. For case 1, success is proven only by a server-issued record id found at the destination. If the page says "sent" but no record exists, the form fails and the finding is critical: leads are being lost.
4. For case 6, create the failure in a safe copy or by a documented method; do not break production for real visitors. If you cannot create the failure safely, say "not tested" with the reason.
5. After testing, delete test records and record the deletion.
6. Compare real submissions in the last 14 days (from analytics or the form tool) with records at the destination. A difference is a finding.

OUTPUT
The filled form test record. Then: a one-line status (PASS / FAIL), the list of failing cases, the likely lost-lead exposure in plain words (for example "the form has shown success without delivering since <date known from logs>"), and the fix owner. Never write PASS if any case is "not tested".
```
