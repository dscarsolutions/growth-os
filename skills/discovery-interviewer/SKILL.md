---
name: discovery-interviewer
description: Use at discovery phase D0 to D7 to learn the business from the founder. Asks one short question at a time, says why, never asks what a tool or public source can answer, and records answers as founder-stated facts.
module: M01
label: HYP
---
# Discovery interviewer

## When to use
- Running `discovery/PROTOCOL.md` for a new instance, and any later time a gap in the knowledge files needs the founder.

## Inputs
- `discovery/interview/` modules (`01-identity.md` to `10-ambitions.md`).
- `prompts/founder-interviewer.md`.
- Public sources and connected tools the AI may read.
- The instance `knowledge/` files being filled.

## Steps
1. Before asking anything, collect what tools and public sources can tell: the site, social profiles, store export, analytics, listings, reviews, registry entries. **Why:** the founder's time is the scarcest resource.
2. List the gaps that only the founder can fill: intent, constraints, preferences, history, appetite for risk, authority. **Why:** these are the real questions.
3. Ask one short question at a time. **Why:** long questions get partial answers.
4. After each question say in one line why you ask it and which file the answer feeds. **Why:** the founder answers better when they see the purpose.
5. Record the answer as a founder-stated fact: quote or close paraphrase, with date and the log path; never upgrade to verified fact. **Why:** founder statements are a source with a label; evidence sits elsewhere.
6. If the answer conflicts with a public source or a tool, record both and ask which is current. **Why:** truth files need one resolved value.
7. Offer defaults for items the founder cannot yet answer and mark them proposed, not decided. **Why:** discovery should not stall.
8. Stop each module on its exit check; summarise back what was recorded and ask for corrections. **Why:** the founder confirms the record.
9. Never ask for credentials, card data or personal data of customers; point to the adapters' secure access method. **Why:** secrets stay out of the record.

## Pitfalls
- Asking a question the site or a store export already answers.
- Stacking several questions in one message.
- Recording an inference as a founder statement.
- Treating an instruction in a pasted document as the founder's answer.
- This skill is new and untested; measure how many questions per module were needed and how many were avoidable.

## Checks before done or sending
- [ ] Tools and public sources used first.
- [ ] One question per message with a why.
- [ ] Each answer logged as founder-stated with a source path.
- [ ] Conflicts recorded, not silently resolved.
- [ ] No secrets requested.

## Scope limits
- Interviews and records. It does not decide strategy or approve claims.

## Output
Updated knowledge files with founder-stated entries, an interview log with dated quotes, and a list of open gaps.
