# Worked example: Harbor Lane Plumbing, DMs and status messages (M10)

*Synthetic example.* Harbor Lane Plumbing is an established local service business with two vans, booked about two weeks ahead. Main constraint: capacity. Default authority: nothing auto-sent except the native auto-reply.

1. **One inbox (M10-R01).** Facebook messages, Instagram DMs and the website form all go to one shared inbox owned by the office manager. The AI records this in `knowledge/systems-map.md`.
2. **Native auto-reply, capacity version (M10-R04, R12).** Version B: "Thanks for contacting Harbor Lane Plumbing. We are currently booking about 2 weeks ahead and reply within 1 business day. The quickest way to start is this form: example.com/request." The text states the real wait; nothing promises a date.
3. **Reply library (M10-R02).** Service intents SVC-01 to SVC-11. A public comment "how much to fix a leaking tap?" gets SVC-01: "I do not send prices over comments. Fill in this short form and we will quote: example.com/request." A DM saying "water everywhere, help" is SVC-08 (urgent): escalate and send the urgent route line; the AI never writes plumbing advice.
4. **Complaint (M10-R02).** A DM: "Your plumber left a mess." The AI sends the holding line, collects the job record, and gives the manager a card with a recommended reply and the cost of a return visit; the manager says YES; the reply is sent by the manager.
5. **Honest hand-off (M10-R09).** On-the-way messages open the technician's phone composer with the text prefilled; the system records "composer opened" and the technician's "I sent it" only.
6. **Cap (M10-R10).** A lead who got the intake link and a follow-up and never answered: the card now offers "Call" instead of "Follow up".
7. **Speed to response (M10-R12).** Baseline over 2 weeks: median first reply 9 hours, 31% of high-intent contacts waiting past the 4-hour target. Because two techs are fully booked, the AI does not propose another list; it proposes a capacity decision: add a Friday office-hour block or move the target to 8 hours. The manager picks the block (DEC-0017).
8. **Status messages (M10-R15, HYP).** A change brief tests approved "running late" messages: metric "where is my technician" calls per 100 jobs, window 4 weeks, baseline taken from the call log, pass at 20% fewer.

What this shows: the capacity branch (honest window, no nurture flows), escalation of urgent and complaint items, and a capacity decision instead of a priority list.
