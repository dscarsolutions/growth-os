# Prompt: daily inbox pass (about 15 minutes) (M10-R01, M10-R02, M10-R12)

```
Run the inbox pass for [business name] using only the platform's own inbox or an approved API tool. Do not drive a signed-in browser (M10-R03).

Inputs: the new items since the last pass; the approved reply library; the send-authority matrix; the response-time target file.

Steps:
1. List every new item across channels with its age in hours.
2. Classify each by intent using the library. Mark high-intent items (form filled, checkout question, buying question) and handle them first.
3. For each item: if the matrix lets you reply alone, use the library reply (use the reply drafter prompt). Otherwise queue it for the founder or inbox owner.
4. Complaints, legal, safety, press, refund and data-rights items: send the holding line if allowed, queue the facts for a decision card.
5. For public comments: reply once publicly, then send the private message; do not claim a DM that was not delivered; praise gets a public thank-you only.
6. After each reply, check it is visible in the thread. One reply per item. Never edit a posted reply.
7. Find items past the response-time target. List them with age.
8. Write a counts-only log: items seen, replied, escalated, skipped (with reason), past target, oldest unanswered age. No names, numbers or message text.
9. If a pass was partial, say so and why. Finish every pass you start.
10. Add unlisted intents to the Missed log.

Output: the counts-only log and the list of items queued for a human.
```
