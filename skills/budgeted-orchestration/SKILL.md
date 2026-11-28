---
name: budgeted-orchestration
description: Use to run a goal with several workers or sub-agents. Sets a maximum number of workers, correction rounds and budget, and compares against one agent before adopting a multi-agent setup.
module: M18
label: D-IMPLEMENTED
---
# Budgeted orchestration

## When to use
- A goal is large enough to split among workers, or someone proposes a multi-agent setup.

## Inputs
- The goal as a brief with acceptance criteria (`skills/task-intake/SKILL.md`).
- Budgets: maximum workers (default 6), maximum correction rounds (default 2), usage or cost cap, time cap.

## Steps
1. Try one agent on the task first and record time, cost, result quality. **Why:** multi-agent adoption needs a measured bottleneck and a baseline.
2. If splitting, define independent pieces with separate inputs and outputs and no shared files. **Why:** shared files cause overwrites.
3. Write the caps in the plan: at most 6 workers, 2 correction rounds per piece, total budget, deadline. **Why:** open-ended orchestration burns resources.
4. Give each worker a labelled brief, the paths it may write to and the ones it must not touch. **Why:** bounded workers cause bounded damage.
5. Collect results through `skills/dispatch-quality/SKILL.md`; the orchestrator does not accept unchecked claims. **Why:** relayed claims spread errors.
6. Send each piece through independent review with a different model or fresh context. **Why:** the author reviewing its own piece does not count.
7. Merge, run the acceptance checks on the whole, and report counts: pieces, rounds used, cost, time. **Why:** the report feeds the comparison.
8. Compare with the one-agent baseline. Keep the multi-agent method only if it beat the baseline under your pre-set rule. **Why:** more agents is not better by default.
9. Stop at the caps and report what is unfinished. **Why:** the founder decides about more budget.

## Pitfalls
- Workers that edit each other's files.
- Orchestrator doing the work and reviewing it.
- No stop rule; "one more round".
- The workforce built before any comparison; in the source business the benchmark came after adoption.

## Checks before done or sending
- [ ] One-agent baseline recorded.
- [ ] Worker, round, budget and time caps written.
- [ ] Each worker has write boundaries.
- [ ] Independent review done.
- [ ] Comparison and keep decision recorded.

## Scope limits
- No outward actions by workers beyond their authorization.

## Output
An orchestration report: plan, caps, per-piece result, rounds, cost and time, comparison to baseline, decision.
