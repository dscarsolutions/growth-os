---
name: business-review
description: Use to run a periodic review of the whole business from measured inputs. Produces one pick per theme with a dated success check, not a list of ideas.
module: M17
label: D-OBSERVED
---
# Business review

## When to use
- Monthly or quarterly, at the end of a level, or when results stall or change sharply.

## Inputs
- `metrics/readings.csv`, weekly reviews, change read-backs, `evidence/EVIDENCE.md`.
- Founder constraints (cash, time, capacity, inventory).
- `prompts/business-review.md` and `core/templates/weekly-review.md`.

## Steps
1. Collect measured inputs for the period: sales or leads, sources, conversion, cost, repeat rate, response time, tool spend. Mark unmeasured items. **Why:** a review on feelings repeats opinions.
2. Compare to the previous period and to targets; show the change, not only the level. **Why:** direction decides where to look.
3. List what was done, with read-back results, failed, rejected and unmeasured changes separately. **Why:** unmeasured work is not progress.
4. Group findings into themes (demand, conversion, offer, retention, operations, cost, risk). **Why:** a bounded set of themes prevents a scatter of tasks.
5. For each theme, name the main constraint (demand, capacity, inventory, cash, founder attention). **Why:** work on a non-binding constraint changes nothing.
6. Pick exactly one action per theme with the smallest test, a metric, baseline, window and a dated success check. **Why:** one pick is finishable.
7. Present to the founder as decision cards for the picks; record approvals. **Why:** the founder owns priorities.
8. Run an independent review of the draft review (`skills/independent-review/SKILL.md`) before presenting. **Why:** reviews drift toward flattery of past work.
9. At the success-check date, write the outcome. **Why:** a review that is never checked is decoration.

## Pitfalls
- Source business (a local mobile service business, 2026): a business review produced a strong list of actions, but a later effort audit found agent capacity going to internal tools while the real bottleneck, customer follow-up, was untouched. Include the constraint check.
- Too many themes.
- Targets set after seeing the result.
- Treating AI-generated competitor claims as data.

## Checks before done or sending
- [ ] Inputs measured or marked not measured.
- [ ] One pick per theme with a dated success check.
- [ ] Constraint named per theme.
- [ ] Independent review done; founder decisions logged.

## Scope limits
- Recommends; the founder decides. Starts nothing public.

## Output
A dated review file with inputs table, themes, picks with success checks, and the founder decisions.
