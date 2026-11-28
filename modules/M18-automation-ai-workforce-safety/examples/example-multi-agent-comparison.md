# Example: multi-agent comparison, adopting only the reviewer role

*Synthetic example.* Ledgerline (B2B SaaS) considers a four-agent team (coordinator, support writer, release-notes writer, reviewer) because replies to support tickets take too long.

```
Proposal: MA-001
Measured bottleneck: median first reply time to support tickets, 19 hours (helpdesk export, 30 days)
Why one agent cannot clear it: it can, in principle; the proposal claims the team would be faster. Not shown.
Roles proposed: coordinator, support writer, reviewer (3, within the limit)
Cost cap per task: 0.40; machine dependence: hosted runner only

DESIGN: 10 real tickets from the last 30 days; Setup A one agent; Setup B team; blind scoring by a judge from another model family on a 30-point rubric (accuracy 10, tone 10, completeness 10); Setup A run twice to measure noise.
PASS RULE: B beats A by more than the measured noise at cost per task of 0.40 or less, with no more founder minutes.

RESULTS
Mean A: 22.4 ; A repeat: 21.9 ; noise: 0.5 ; mean B: 22.8 ; cost per task A: 0.12 ; B: 0.51 ; founder minutes: equal
Mean B minus mean A = 0.4, which is less than the noise (0.5) ; cost B above the cap.
Decision: do not adopt the team. Reviewer-only trial: a fresh-context reviewer checks the 3 highest-risk replies a day (refunds, security, legal wording), cost 0.04 per ticket.
Live read-back (4 weeks): reviewer flagged 9 of 63 reviewed replies (14%); 7 fixes accepted by the founder; median first reply time fell from 19 to 11 hours because the writer stopped waiting for founder review on the other 90% of tickets.
Result: LOCAL-OBSERVED for the reviewer role; the team is LOCAL-REJECTED.
```
