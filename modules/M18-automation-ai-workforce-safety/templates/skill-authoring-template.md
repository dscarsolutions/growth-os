# Skill authoring template

Use this for every skill (`skills/<name>/SKILL.md`). One file per skill: one source of truth, linked from where it is used, not copied.

```
---
name: <skill-name>
description: <one sentence: when to use it>
module: <Mnn>
label: <[D-PROVEN] | [D-OBSERVED] | [D-IMPLEMENTED] | [D-REJECTED] | [EXT] | [HYP]>
---

# <Skill title>

## When to use
- (the trigger, in one or two lines)

## Scope limits (what this skill must NOT do)
- (for example: never sends, never publishes, never changes a price)

## Steps
1. <Action in the imperative.>
   Why: <the reason this step exists, drawn from a real incident or rule.>
2. <Action.>
   Why: <reason.>
(continue; every step has a Why)

## Pitfalls
- <A real error and how to detect it early.>

## Checks before sending (or finishing)
- [ ] <objective check, for example: every number matches its source>
- [ ] <check>

## Evidence labels for steps taken from a recording or an outside source
- Mark each step OBSERVED (seen), INFERRED (concluded) or UNCONFIRMED (not seen or tested).
- Mark each outcome SUCCESS, FAILED or NOT TESTED.
- Run a redaction check: no personal data, customer names, account numbers or secrets.

## Related
- Module rule IDs, templates and prompts this skill uses.
```
