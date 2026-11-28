---
name: procedure-to-skill
description: Use to turn a recorded procedure, tutorial or repeated session into a verified skill in this format. An experiment: test the resulting skill on a real task before trusting it.
module: M18
label: HYP
---
# Procedure to skill

## When to use
- The founder or team does the same procedure repeatedly, or a tutorial or recorded session contains a procedure worth keeping.

## Inputs
- The source: recording notes, transcript, screen text or written steps; notes only, not copies of third-party content.
- The skill format in this folder (frontmatter and the seven sections).
- A real task to test on.

## Steps
1. Write the experiment brief: success (a fresh AI completes the real task using only the skill), baseline (time or errors without it), window. **Why:** this method is a hypothesis.
2. Extract the steps in the order done, including decisions and what the person checks. Capture on-screen text, not only speech. **Why:** key checks are often on screen.
3. Remove anything specific to one customer, account, price or personal detail; keep the logic. **Why:** skills must be generic and clean.
4. Write the skill: frontmatter (name, description, module, label), `## When to use`, `## Inputs`, `## Steps` numbered with a **Why:** on each, `## Pitfalls` from real failures, `## Checks before done or sending`, `## Scope limits`, `## Output`. **Why:** the format carries the incident-hardened pattern.
5. Add a "scope limits" line that states what the skill must never do (send, publish, spend without approval). **Why:** skills can be run by any agent.
6. Test: a fresh context follows the skill on the real task while a checker records every deviation and gap. **Why:** a skill that was never run is a wish.
7. Fix gaps and re-run once; label stays `HYP` until a local read-back shows success. **Why:** labels upgrade by evidence.
8. Check the licence if any third-party material influenced it, and do not copy it. **Why:** respect for copyright.

## Pitfalls
- Skills that embed account names, IDs or prices.
- Steps with no reason; the AI cannot judge exceptions.
- Overlong skills that nobody reads.
- Source business (a local mobile service business, 2026): a video-to-skill pipeline was built and produced draft skills, but no skill was measured against a real task, so it remains an experiment.

## Checks before done or sending
- [ ] Brief with success rule.
- [ ] All sections present; every step has a Why.
- [ ] No private data.
- [ ] A fresh context test ran; gaps fixed.
- [ ] Licence considered.

## Scope limits
- Creates a skill file in the instance repo only. Does not install it into other tools without a value test.

## Output
A `skills/<name>/SKILL.md` draft, the test record, and the experiment brief.
