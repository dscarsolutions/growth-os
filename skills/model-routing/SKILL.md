---
name: model-routing
description: Use when choosing which AI model or tier does a task. Routes work by difficulty and risk, keeps the strongest model for hard decisions and review, and measures the choice.
module: M18
label: D-OBSERVED
---
# Model routing

## When to use
- Setting up a workflow, a scheduled job or a multi-agent setup; when cost or quality of AI work is a concern.

## Inputs
- The task types and their risk (public, money, irreversible, internal).
- Available models and their usage limits and prices (read from each vendor now).
- Past results per task type.

## Steps
1. Sort tasks into classes: routine (formatting, summaries, drafts), standard (analysis, code, research), hard (design, ambiguous trade-offs, review of high-risk work). **Why:** one default model for everything is either costly or unreliable.
2. Assign the cheapest model that passed your own test for each class; use the strongest only for the hard class and for independent review. **Why:** the test, not reputation, decides.
3. Use a different model, or a fresh context, for review than for authoring (`skills/independent-review/SKILL.md`). **Why:** shared blind spots.
4. Cap each task by usage budget and fix rounds. **Why:** loops burn usage.
5. Before escalating to the founder, ask the strongest model once with only the task file; if it can decide inside existing rules, record it and proceed. **Why:** it saves the founder's attention without widening authority; irreversible or outward actions still need approval.
6. Measure: for each class record success rate, rounds, time and cost over 20 tasks and revisit the routing. **Why:** model capability and prices change.
7. Write the routing table in `knowledge/systems-map.md` with a review date. **Why:** routing is a decision with an owner.

## Pitfalls
- Source business (a local mobile service business, 2026): routing between a strong and a stronger model was set by observation, with no measured comparison, so treat the table as a reasoned default.
- Using the weakest model for review of public content.
- Sending private data to a model without checking the vendor's terms.
- Silent downgrades by tools.

## Checks before done or sending
- [ ] Classes, assigned models and the test that justified them written.
- [ ] Review model differs from author model.
- [ ] Budget and fix rounds capped.
- [ ] Data-handling terms checked.
- [ ] Review date set.

## Scope limits
- Names capabilities and tiers, not products. Vendor specifics go in `adapters/`.

## Output
A routing table: task class, model tier, budget, review rule, last measured result.
