---
name: missed-routine-check
description: Use each morning, read-only, to confirm that every scheduled job left its proof, drafts pass their checks, queues move and checkpoints are honest. Surfaces what needs attention.
module: M18
label: D-OBSERVED
---
# Missed routine check (morning check)

## When to use
- Daily at a fixed time, and after any outage.

## Inputs
- The automation registry and the schedule table.
- The record: logs, evidence ledger, commits, platform histories (sent, posted, listed).
- Draft queue and the dispatch queue.

## Steps
1. List scheduled jobs expected in the last 24 hours from the registry. **Why:** you cannot find a missed job without a list of expected ones.
2. For each job find its proof (file, SHA, log, platform history). No proof means missed, not "probably done". **Why:** a scheduled item or a finished run is not proof.
3. Run the draft checks on last night's drafts: format, claims, banned words, subject accuracy. **Why:** defects found in drafts are cheap.
4. Check the queues: are items moving, and what is oldest. **Why:** stuck queues are silent failures.
5. Check checkpoints: are commits pushed, honest in timing and SHAs real (`skills/verify-commit-contents/SKILL.md`). **Why:** "saved" claims need proof.
6. Reconcile sent and posted history against the plan: any outward action with no approval record is a high-priority item. **Why:** outward actions unseen by the founder are the highest risk.
7. Compare to yesterday: what changed, what is new. **Why:** the founder needs deltas.
8. Write one report with three levels: OK, needs attention, inconsistent; and track closure of each attention item the next day. **Why:** detection without closure is noise.

## Pitfalls
- Source business (a local mobile service business, 2026): the daily check found real items (a job that pushed hours late, drafts with wrong subjects) but also reported 20 to 30 attention items a day, which suggested the report was produced and not acted on. Limit the report to what can be fixed and track closure.
- Read-only means read-only: the checker must not fix and then report clean.
- A report nobody reads.

## Checks before done or sending
- [ ] Expected-job list from the registry.
- [ ] Proof found or marked missed for each.
- [ ] Outward actions reconciled to approvals.
- [ ] Closure of yesterday's items tracked.

## Scope limits
- Read-only. No fixes, sends or publishes.

## Output
A dated morning report: status (OK, attention, inconsistent), missed jobs, defects, queue ages, unreconciled actions, closure table.
