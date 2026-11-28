---
name: content-runway
description: Use to keep a content calendar stocked ahead of posting. Sets the runway target, the weekly production and posting rules, the autopilot limits and the weekly performance table.
module: M09
label: D-IMPLEMENTED
---
# Content runway

## When to use
- A business posts regularly and needs approved content queued ahead of time.
- When the queue runs below target or posting has lapsed.

## Inputs
- The queue of items with state and QA hash (`skills/content-qa-gate/SKILL.md`).
- Posting rules in `knowledge/content-rules.md`; authority matrix; automation registry.
- Performance export per platform.

## Steps
1. Set the runway target: number of approved, QA-passed items queued ahead (for example 7 days). Write it as a number. **Why:** "enough content" is not checkable.
2. Count the current runway from the queue: only items in state approved with a passed hash. **Why:** drafts are not runway.
3. When below target, produce items in batches, each starting from a real asset or a stated topic and going through the gate. **Why:** batches are cheaper and the gate stays uniform.
4. State autopilot rules: which item types may auto-post (only those pre-approved, passed and within caps), maximum posts per day per platform, hours, and the stop conditions (any failed live check, platform warning, founder freeze). **Why:** autopilot is allowed only inside written limits.
5. Register every scheduler or auto-post connection in the automation registry with an off switch. **Why:** unregistered automations post unseen.
6. Reconcile weekly: queue against platform scheduled lists and posted history; anything posted without a PASS record is escalated. **Why:** tool-side posts can differ from the plan.
7. Fill the weekly performance table by content type and platform (reach, saves or shares, clicks, orders or leads attributed) from exports. **Why:** production must follow results.
8. Review the runway, performance and the stop conditions each week in the weekly review. **Why:** the engine needs a regular owner.

## Pitfalls
- Counting scheduled items that have no QA pass.
- Platform AI features posting or replying on their own (`skills/freeze-switch/SKILL.md`).
- Making volume the goal rather than the metric in the brief.
- Posting at hours in the wrong time zone (`skills/timezone-checks/SKILL.md`).

## Checks before done or sending
- [ ] Runway target numeric and met or a plan to meet it.
- [ ] Every queued item has a passed hash.
- [ ] Autopilot limits and stop conditions written.
- [ ] Registry and platform lists reconciled this week.
- [ ] Weekly performance table filled from exports.

## Scope limits
- Browser-driven posting steps live in the adapter for the platform, not here.

## Output
A weekly runway report: target, actual, items by state, reconciliation result, performance table.
