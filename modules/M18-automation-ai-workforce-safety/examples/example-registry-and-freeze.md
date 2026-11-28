# Example: registry, reconciliation and a freeze

*Synthetic example.* Harbor Lane Plumbing (established local service) after an email nobody remembers approving.

## Registry at the start of the incident

| AUTO | Name | Platform | Can (send/post/publish/spend) | Owner | Schedule | Scope | Off switch | Status (on/off/paused) | Last reconciled |
|---|---|---|---|---|---|---|---|---|---|
| AUTO-001 | Booking confirmation | Scheduling tool | send | founder | on booking | template BC-1; the customer only | Scheduling tool > Notifications > off | on | 2027-03-01 |
| AUTO-002 | Review request | Email platform | send | founder | 24 hours after job | template RR-1; one per customer; cap 10 a day | Email platform > Flows > Review > off | on | 2027-03-01 |
| AUTO-003 | Social scheduler | Scheduler | post | founder | Mon, Wed, Fri | approved queue only | Scheduler > Pause queue | on | 2027-03-01 |

## What the reconciliation found

The AI opened each platform's own list. The email platform list shows a fourth item, "Spring promo series", created by a connected app, on, sending to 212 recipients. It is not in the registry. The sent history shows 41 emails from it in 3 days. No approval ID matches them.

## Freeze (the checklist, executed)

1. Preserved: exports of the email platform's flows, sent history and the connected-apps page saved to `evidence/artefacts/freeze-20270310/` (EV-0210).
2. Paused: all three flows and the scheduler queue. Verified paused by reading each list again (EV-0211).
3. Blocked: authority matrix set to "no outward action" (DEC-0088); public-presence freeze in force.
4. Restore list written: AUTO-001, AUTO-002, AUTO-003 were on.
5. Message to the founder, one line: "Frozen: 4 automations paused on the email platform and the scheduler. 41 emails from an unregistered 'Spring promo series' went out in 3 days with no approval. Evidence saved. Nothing is restored until you say which."

## Investigation (after the freeze)

The connected app had send permission on the email platform and created the series itself. Fix: remove the app's access (M18-R22), delete the series, add the rule "no connected app gets send permission before a registry row exists", register the remaining apps. The founder writes: "Restore AUTO-001 and AUTO-002 only." The AI restores those two, records evidence for each (EV-0214, EV-0215), leaves AUTO-003 paused until the founder says.

## Test after the change

The registry changed, so the freeze checklist was retested: AUTO-002 paused and restored from the list; the review request sent correctly after restore (EV-0216).
