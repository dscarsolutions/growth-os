---
name: tool-value-test
description: Use before paying for, installing or keeping any tool, plugin, skill or subscription. Fixes the keep and remove rule before the trial, runs it on real tasks, and decides by the rule.
module: M16
label: D-PROVEN
---
# Tool value test (measured trial)

## When to use
- A new paid tool, app, plugin, skill pack, AI service or subscription is proposed.
- A monthly review of existing tools.
- Every item in `skills/EXTERNAL-CATALOGUE.md` before adoption.

## Inputs
- The tool and its price (read from the vendor's page at test time).
- The licence terms for any third-party skill or plugin.
- Two or three real tasks the tool should improve, with a current baseline.
- `core/templates/tool-value-test.md`.

## Steps
1. Check the licence and terms first: can the business use the content commercially, store outputs, and send business data to the vendor? If not, stop. **Why:** a licence problem cannot be fixed by performance.
2. Name the job the tool must do and the baseline today (time, cost, accuracy, count). **Why:** value is a change from a baseline.
3. Write the keep rule before starting, with numbers: for example "keep only if accuracy is equal or better and time or cost falls at least 20%". Add the trial length, the usage budget and the decision date. **Why:** thresholds that move to fit a result prove nothing.
4. Run the tool on the same real tasks, not demos, alongside the current method. **Why:** demos are not receipts.
5. Record results in a table: task, baseline, with tool, difference, cost. **Why:** one table makes the decision visible.
6. Decide by the rule on the decision date: keep, remove, or extend once with a reason. Record a decision row. **Why:** undecided trials become permanent subscriptions.
7. If kept, add it to the tool list with owner, cost, renewal date and the next review; cancel anything replaced. **Why:** every paid tool has an owner and a date.
8. If the tool can send, post, publish or spend, add it to the automation registry. **Why:** tool-side AI actions were unexplained changes in the source business.

## Pitfalls
- Source business (a local mobile service business, 2026): trials with keep rules set in advance removed a code-graph tool after it raised tokens by 2% and time by 15%, deferred a vector-search idea because the current method already answered 15 of 16 test questions, and declined several token optimisers with no promised gain. The largest builds were adopted before any comparable rule existed and were later paused.
- Free trials that renew into charges.
- Testing on easy tasks.
- Counting the vendor's own claims as evidence.

## Checks before done or sending
- [ ] Licence checked.
- [ ] Keep rule with numbers written before the trial.
- [ ] Same real tasks, baseline and trial results in a table.
- [ ] Decision row on the decision date.
- [ ] Kept tools have owner, cost, renewal date.

## Scope limits
- Does not buy or install without founder approval.

## Output
A filled tool-value-test file ending in `KEEP | REMOVE | EXTEND (once)` with the numbers.
