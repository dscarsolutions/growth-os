---
name: scheduled-work-planning
description: Use when planning unattended or overnight AI work. Sets load limits, a work queue with budgets, safe actions only, and a morning proof check.
module: M18
label: D-OBSERVED
---
# Scheduled work planning

## When to use
- Planning recurring jobs, overnight shifts or any unattended agent run.

## Inputs
- The list of recurring jobs and their risk (read-only, draft, outward).
- Machine and usage limits; time zones; the automation registry.
- Authority matrix.

## Steps
1. List each job with its output, owner, schedule, time zone and the proof it must leave (file, SHA, log). **Why:** a scheduled job is not proof that work happened.
2. Allow unattended runs only for read-only and draft actions. Outward actions (send, post, publish, spend) need standing permission with limits and expiry. **Why:** nobody is watching.
3. Set load limits: maximum parallel jobs, maximum runtime, usage budget per job, and an order of priority. **Why:** overload makes every job fail late.
4. Stagger jobs and avoid peak hours of the machine and the platforms' rate limits. **Why:** overlapping heavy jobs failed in the source business.
5. Put each job in the automation registry with an off switch and a reconcile date. **Why:** forgotten jobs act on stale rules.
6. Make each job write its result and its start and end times to the record. **Why:** the morning check needs them.
7. Plan the failure path: on error, write the error and stop; do not retry more than twice. **Why:** retry storms cost money.
8. Run the morning proof check (`skills/missed-routine-check/SKILL.md`). **Why:** it closes the loop.
9. Single-machine dependency: record where the jobs run and what happens if that machine is off. **Why:** the work engine must not live on one laptop alone.

## Pitfalls
- Source business (a local mobile service business, 2026): plans assumed an always-on machine; the single-machine dependency was found later and laptop load limits had to be added, so treat load numbers as observed defaults, not proven ones.
- Jobs scheduled in local time across daylight-saving changes.
- A shift that edits public assets overnight.

## Checks before done or sending
- [ ] Every job has output, owner, schedule, proof.
- [ ] Unattended jobs are read-only or draft, or have limited permission.
- [ ] Load, runtime and usage caps set.
- [ ] Registry updated.
- [ ] Morning check scheduled.

## Scope limits
- Plans; does not turn jobs on without founder approval.

## Output
A schedule table: job, time (zone and UTC), caps, permission, proof file, off switch.
