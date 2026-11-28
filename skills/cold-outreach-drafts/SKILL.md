---
name: cold-outreach-drafts
description: Use to draft first-contact messages to businesses, creators or partners. Verifies every fact, runs a linter and daily caps, and sends nothing without approval. Treat results as unproven; the source test produced no sales.
module: M13
label: D-OBSERVED
---
# Cold outreach drafts

## When to use
- Drafting a first message to a retailer, creator, partner, press contact or local business that has not contacted you.
- Not for replies to people who wrote first.

## Inputs
- A target list with the source of each contact detail.
- The offer brief and claims file.
- Consent and anti-spam rules for the region (see M13 and M05 for sources).
- Send caps and quiet hours from the authority matrix.

## Steps
1. Write a change brief for the outreach test before drafting: metric (replies, meetings, sales), a sample of at least 30, window, pass rule. **Why:** the source test (61 cold emails, 1 reply, 0 sales) shows volume without a hypothesis wastes effort.
2. Verify every fact you will mention about the target from its own public page: name, what it sells, a recent detail. If you cannot verify it, leave it out. **Why:** a wrong detail ends the conversation.
3. Confirm the contact detail is a business address that the target published, and check the rules for unsolicited messages in the region. **Why:** unlawful or unwanted sending harms the sender's domain and reputation.
4. Draft in this order: why you write to them (one verified fact), what you offer in one sentence, a single easy next step, an opt-out line. Keep it under 90 words. **Why:** short messages get read.
5. Run the linter (code or checklist): no unverified claim, no invented familiarity, no banned words, a real sender identity, an opt-out, length limit. **Why:** drafts fail on predictable things.
6. Cold-read it (`skills/cold-read/SKILL.md`) and claims-check it. **Why:** a stranger reads the first line only.
7. Apply daily caps and quiet hours; queue, do not send. The founder approves each batch bound to its hash. **Why:** an outreach batch is a public action.
8. Log sends, replies and outcomes per message type; read back at the window end. **Why:** only the read-back tells you whether to continue.

## Pitfalls
- Mass personalisation with unverified "I loved your recent..." lines.
- Sending from a domain without authentication set up; deliverability collapses.
- Continuing a channel with a null result without changing the hypothesis.
- Source business (a local mobile service business, 2026): the 61-email test produced 1 reply and 0 sales; the lesson recorded was to prefer warm channels and verify facts first.

## Checks before done or sending
- [ ] Brief with pass rule exists.
- [ ] Every fact verified from the target's own page.
- [ ] Linter clean; opt-out and sender identity present.
- [ ] Caps and quiet hours set.
- [ ] Founder approval bound to the batch hash.

## Scope limits
- Drafts only. Never sends, scrapes personal data, or buys lists.

## Output
A batch file: target, verified fact and source, draft, linter result, and the hash for approval.
