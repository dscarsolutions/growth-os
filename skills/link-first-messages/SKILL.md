---
name: link-first-messages
description: Use when drafting a customer reply that points to a page, product, form or booking. Puts one correct link first, in a clear short message, tracked and tested.
module: M10
label: D-IMPLEMENTED
---
# Link-first messages

## When to use
- A customer or lead asks something a page, product, size guide, quote form or booking link answers.
- Replies on DMs, email, chat or comments.

## Inputs
- The customer's message.
- The link map in `knowledge/customer-messaging.md` (question type to canonical URL).
- UTM conventions from M03.

## Steps
1. Read the customer's question and name the one thing they want in a few words. **Why:** a reply that misses the question wastes the link.
2. Pick the single canonical link for that need from the link map; fetch it to confirm it loads and is the right page. **Why:** broken or wrong links lose the customer.
3. Open the message with the link on its own line, then one or two sentences of context. **Why:** the link is the action; context supports it.
4. Add tracking (source tag) per the measurement plan so the sale or lead is attributed. **Why:** unknown source cannot be improved.
5. Keep the tone and facts inside `knowledge/voice.md` and the claims file; do not promise price, stock or delivery that the page does not state. **Why:** the message is a public promise.
6. End with a plain next step and who to ask if stuck. **Why:** the customer should know what happens next.
7. Check quiet hours and caps (`skills/timezone-checks/SKILL.md`) before sending automated replies. **Why:** unsolicited timing hurts trust.
8. Log the message type and link in the lead record if a lead was involved (`skills/crm-record-checks/SKILL.md`). **Why:** follow-up needs the history.

## Pitfalls
- Several links in one message so the customer picks none.
- A link to a page that is out of stock or changed.
- Raw URL tracking left out.
- Pasting long product descriptions in the message instead of linking.

## Checks before done or sending
- [ ] One link, fetched this session, matches the need.
- [ ] Link first; at most 2 short sentences after.
- [ ] Tracking tag present.
- [ ] No claim outside the claims file.
- [ ] Authority to send exists.

## Scope limits
- Draft only unless the authority matrix lets the AI send this message type.

## Output
The message text with the link on its own line, and the link map entry used.
