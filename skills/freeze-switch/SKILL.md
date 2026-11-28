---
name: freeze-switch
description: Use when something outward goes wrong or the founder says stop. Pauses every registered automation and blocks publishing, preserves evidence and keeps a reversible restore list.
module: M18
label: D-IMPLEMENTED
---
# Freeze switch

## When to use
- An unexplained post, email, listing change or spend; a platform warning; a suspected account breach; or the founder says "freeze".
- Test it once at G0 and before P1 is signed off.

## Inputs
- `knowledge/automation-registry.md` (every automation, platform, off switch, status).
- Account access for each platform in the registry.
- `core/procedures/freeze.md` and `core/templates/incident.md`.

## Steps
1. Record the time (UTC) and the reason, quoting the founder if they ordered it. **Why:** the freeze is an event in the record.
2. Before changing anything, export or screenshot the current state of each automation (status, schedule, scope) into `evidence/artefacts/`. **Why:** evidence must be preserved before it is altered.
3. Pause every automation in the registry using its own off switch and set its Status cell to `paused`. **Why:** the registry is the list; a freeze that skips an item leaves a risk.
4. Cross-check each platform's own list of scheduled jobs, connected apps with send scopes, auto-replies and auto-posting features against the registry; pause unregistered ones and add them to the registry. **Why:** tool-side automations are the ones missed.
5. Block publishing: hold the publish queue, revoke temporary permissions in `## Permissions` by status, and tell all agents that outward actions are suspended. **Why:** a pause is complete only if humans and agents stop too.
6. Write the restore list: each paused item, its previous setting, and the order to restore. **Why:** the freeze must be reversible without guessing.
7. Verify: confirm nothing was sent, posted or spent after the freeze time by checking platform histories. **Why:** freezing is proven by silence in the logs.
8. Run the incident procedure for the cause (`prompts/incident-responder.md`). Restore only with the founder's recorded approval, item by item. **Why:** the founder decides when to resume.

## Pitfalls
- Source business (a local mobile service business, 2026): listing changes the owner never made, a tool-side AI that posted, and emails the owner did not send were found only after the fact because those automations were outside the guard that covered code and shell actions. A freeze must cover browser, API and tool-side automations too.
- Freezing without preserving the state first.
- A restore that turns everything on at once.
- Forgetting scheduled jobs inside third-party tools.

## Checks before done or sending
- [ ] State preserved before pausing.
- [ ] Every registry row paused and the platform lists cross-checked.
- [ ] Publishing blocked and agents told.
- [ ] Restore list written.
- [ ] Platform histories show nothing after the freeze time.

## Scope limits
- Pauses and preserves. Does not delete accounts, content or data, and does not restore without approval.

## Output
A freeze record: time, reason, items paused, unregistered items found, restore list, post-freeze verification.
