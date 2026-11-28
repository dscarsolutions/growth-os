---
name: ci-cost-control
description: Use when setting up or changing automated test or build runs. Keeps CI cost and minutes under a stated budget without dropping the checks that protect the business. Related to M16.
module: M02
label: D-OBSERVED
---
# CI cost control

## When to use
- Creating a pipeline, adding a test suite, or noticing that build minutes or usage fees are rising.
- Related module: M16 (cost watch).

## Inputs
- The host's usage and billing view (export where available).
- The current pipeline definition and the list of tests.
- The monthly budget set by the founder.

## Steps
1. Read the real usage and spend for the last full month from the host's export. **Why:** guessed costs hide the cause.
2. Write the budget (minutes or currency per month) and who is told at 80%. **Why:** an unstated budget is never enforced.
3. Classify each job: guard (protects public output or money; always runs), quality (runs on changes to relevant paths), slow (runs nightly or on release). **Why:** only some checks need to run on every push.
4. Run jobs only for changed paths where the host supports it, cancel superseded runs, cache dependencies. **Why:** these cut cost without removing any check.
5. Never remove a guard test to save money. A skipped test is a failure unless the skip is listed, reasoned and approved. **Why:** savings that remove protection are a hidden risk.
6. Record test count per run; a drop needs a recorded reason. **Why:** silently deleted tests look like savings.
7. Review monthly; report spend against outcomes in the cost watch (`skills/tool-value-test/SKILL.md` for paid tools). **Why:** cost without value context cannot be judged.

## Pitfalls
- Running the full suite on every doc edit.
- Disabling a flaky guard instead of fixing it.
- Private repo free-tier limits not watched; unexpected charges.
- Source business (a local mobile service business, 2026): usage governance rules were set after bills surfaced; no outcome measure of the savings exists, so treat the method as observed, not proven.

## Checks before done or sending
- [ ] Budget and alert written.
- [ ] Every guard test still runs on the paths it protects.
- [ ] Test count unchanged or reason recorded.
- [ ] Spend read from an export.

## Scope limits
- Never change billing plans or payment settings without the founder's approval.

## Output
A one-page cost note: spend, budget, jobs by class, changes made, test counts before and after.
