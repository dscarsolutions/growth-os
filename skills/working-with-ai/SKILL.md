---
name: working-with-ai
description: Use before starting any AI-assisted task and when briefing another AI. Applies the five-line pre-start check and the rules that keep AI work reliable.
module: M01
label: D-IMPLEMENTED
---
# Working with AI

## When to use
- Starting a task, writing a brief for an AI or freelancer, or when an AI session is going badly.

## Inputs
- The task and its goal; the files and data it needs; the accounts and systems it must not touch.

## Steps
1. Write the five-line pre-start check: Want / Do not want / Check before (dry run) / Check after (a test, count or live look) / Data (what it needs and what it must not touch). **Why:** most failures come from an unstated result or an unchecked result.
2. Give only the context the task needs. **Why:** more context is not better; irrelevant context degrades results.
3. Fix the context, not the AI: if the output is wrong, find what was missing or misleading in the brief or files. **Why:** rewording the same prompt repeats the failure.
4. Expect several rounds; cap automatic fix rounds at 2, then escalate to the founder. **Why:** unlimited loops burn budget and hide a real blocker.
5. For high-stakes work make an inventory first, run a dry run, then compare the result to the inventory. **Why:** a wrong run costs more than the checks.
6. Add a regression test or checklist item for each bug found. **Why:** the same bug returns otherwise.
7. Keep the AI away from accounts and credentials; give least-privilege access only. **Why:** an agent with a login can act in ways nobody reviewed.
8. Pick the model by task and cost (see `skills/model-routing/SKILL.md`). **Why:** the strongest model for everything wastes money; the weakest for hard work wastes time.
9. Treat demos as promises, not receipts: ask for evidence of the real result. **Why:** a demo shows what can happen, not what did.
10. Remember the founder owns the output: anything public goes through review and approval. **Why:** accountability does not transfer to the tool.

## Pitfalls
- Adding plugins or skills by default. Each needs a license check and a value test (`skills/tool-value-test/SKILL.md`).
- Hunting for a magic prompt instead of fixing the weakest link.
- Urgent tone and rushed retries; calm, specific briefs work better.
- Briefs with no "check after".

## Checks before done or sending
- [ ] All five lines filled.
- [ ] Data line names what must not be touched.
- [ ] Fix-round cap stated.
- [ ] A check-after exists that someone else can run.

## Scope limits
- A brief is not an authorization. Risky actions need `skills/authorization-records/SKILL.md`.

## Output
```
Want: ...
Do not want: ...
Check before: ...
Check after: ...
Data: needs ... / must not touch ...
```
