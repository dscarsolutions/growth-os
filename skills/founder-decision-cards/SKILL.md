---
name: founder-decision-cards
description: Use when the AI needs a decision, approval or missing fact from the founder. Produces one short card the founder can answer in a line.
module: M01
label: D-OBSERVED
---
# Founder decision cards

## When to use
- The AI is blocked on a choice only the founder can make (money, public claims, brand, risk, priorities).
- The AI would otherwise send a long message, several questions, or an open-ended "what do you think?".
- Do not use for facts a tool, file or public source can answer. Look those up first.

## Inputs
- The decision needed, in one sentence.
- 2 or 3 real options, each with cost, effort and the main risk.
- The AI's recommendation and the evidence behind it (file paths, EV rows, readings).
- The deadline, and what happens if nothing is decided.

## Steps
1. Search the operating record (`memory/DECISIONS.md`, `knowledge/`) for an existing decision or rule that already answers it. **Why:** asking something the founder already answered wastes their attention and teaches them the record is not used.
2. Write the one-sentence question at the top, in plain words, answerable with a letter or yes/no. **Why:** the founder reads the first line; if it is a paragraph the card fails.
3. List at most 3 options as A, B, C. For each give what changes, cost, effort and main risk, in one line each. **Why:** more than three options moves the work of narrowing from the AI to the founder.
4. State the recommendation and the single strongest reason, with a path to the evidence. **Why:** the founder can accept in one word; the reason lets them reject it knowingly.
5. State the default and deadline: "If no answer by {date}, the AI will {safe default}" or "nothing will be done". The default must be reversible and inside current permissions. **Why:** silence must never be read as approval.
6. Send one card per decision. Never bundle unrelated decisions. **Why:** bundles get partial answers that cannot be recorded cleanly.
7. When the founder replies, copy their exact words into the log and append a decision row (see `skills/authorization-records/SKILL.md`). **Why:** a decision that is not recorded will be asked again.

## Pitfalls
- Asking while the answer sits in `memory/DECISIONS.md`. Source business (a local mobile service business, 2026): a change the owner had already refused was re-proposed because the record was not read first; the owner objected to being asked twice.
- Options that are the same option in different words.
- A recommendation with no evidence, or "it depends".
- Jargon or tool names the founder did not use.
- Hiding the cost of the recommended option.

## Checks before done or sending
- [ ] One decision, one question, answerable in one line.
- [ ] 3 options or fewer, each with cost and risk.
- [ ] Recommendation plus evidence path present.
- [ ] Default and deadline stated; default is safe and reversible.
- [ ] No answer to this exists in the decisions file.
- [ ] Reply will be logged verbatim.

## Scope limits
- Cards carry decisions, not status reports (use `skills/status-update-tables/SKILL.md`).
- A card never grants permission to itself. Only the founder's recorded reply does.
- Do not send outside the founder's stated quiet hours unless it is an incident.

## Output
```
DECISION: {one-sentence question}
A) {option} - cost {x}, effort {y}, risk {z}
B) {option} - cost {x}, effort {y}, risk {z}
Recommend: {letter} because {one reason} (evidence: {path})
If no answer by {date}: {default}
Reply with a letter.
```
