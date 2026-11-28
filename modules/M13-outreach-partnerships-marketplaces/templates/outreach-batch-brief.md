# Outreach batch brief

Copy the matching fields into `changes/CHG-XXXX-<slug>/BRIEF.md` (M04). One brief per batch.

```
Batch ID:               OB-001
Segment:                (one segment only)
Why this segment:       (customer analysis result, with source and date)
Channel:                email | phone | social message   (never contact forms)
Template ID and version:
Author (AI):            Reviewer (not the author):
Founder approval:       DEC-xxxx quoting the batch file hash
Send window:            weekdays, local business hours of the recipient
Daily cap:              (10 or fewer to start)
Follow-up rule:         one follow-up per recipient, sent before new first contacts

PASS RULE (written before sending)
- Minimum replies from this batch:
- Minimum recorded sales or sample requests:
- Window to read back (days):
STOP RULE
- Stop the channel after N batches if total recorded sales < M.
- Stop at once on: any complaint, opt-out rate above 5%, bounce rate above 5%.

RECIPIENT LIST
| # | Recipient | Public source URL | Date seen (UTC) | Channel | Dedupe checked (CRM / Sent / Drafts) | Linter result | Sent (date) | Reply | Outcome |
|---|---|---|---|---|---|---|---|---|---|

READ-BACK (fill after the window)
- Delivered:    Replies:    Meetings or samples:    Orders:    Opt-outs:    Bounces:
- Source of counts (export path):
- Result vs pass rule: pass | fail | inconclusive
- Label result: LOCAL-PROVEN | LOCAL-OBSERVED | LOCAL-REJECTED | none
- Next action:
```
