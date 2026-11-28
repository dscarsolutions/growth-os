---
name: reply-library-pass
description: Use to run a daily or weekly pass over incoming comments, DMs and reviews using the approved reply library, drafting replies and flagging what needs the founder.
module: M10
label: D-IMPLEMENTED
---
# Reply library pass

## When to use
- On the schedule set in `knowledge/customer-messaging.md` (for example once a day) for social comments, DMs and review responses.

## Inputs
- The inbox export or the list of new items since the last pass.
- The approved reply library (`knowledge/customer-messaging.md`).
- Authority matrix; claims file; never-say list.

## Steps
1. Record the time window of this pass, and the last item id handled. **Why:** passes must not skip or repeat items.
2. Classify each item: question, praise, complaint, order issue, lead, spam, abuse, legal or safety, press. **Why:** class decides who answers.
3. Route by class: legal, safety, press, refund disputes and any angry or threatening message go to the founder immediately with a card; never auto-reply. **Why:** these carry risk the library cannot cover.
4. For library classes pick the matching reply and personalise the first line using the customer's wording. **Why:** pasted replies look robotic.
5. Check the reply against claims and never-say; for review replies follow platform rules and never reveal personal data. **Why:** public replies are public claims.
6. Reply or queue per the authority matrix: send alone only for types the founder has pre-approved; otherwise draft for approval. **Why:** reply authority is a permission, not a default.
7. Hide or report spam by the platform's own function only if allowed; never delete genuine criticism. **Why:** deletion damages trust and may break platform rules.
8. Log counts (received, replied, escalated, spam), response time and new library gaps. **Why:** missing replies show what to write next.
9. Add leads to the CRM (`skills/crm-record-checks/SKILL.md`). **Why:** a lead in a comment thread is lost otherwise.

## Pitfalls
- Platform AI features replying automatically; register and control them (`skills/freeze-switch/SKILL.md`).
- Replying in the wrong time zone window.
- Private details in public replies.
- Arguing with critics.

## Checks before done or sending
- [ ] Window and last id recorded.
- [ ] Risk classes escalated, not answered.
- [ ] Replies checked against claims.
- [ ] Authority respected.
- [ ] Counts and gaps logged.

## Scope limits
- Rules only; platform clicking steps belong in `adapters/messaging/README.md`.

## Output
A pass log: window, counts, replies sent or drafted, escalations, library gaps.
