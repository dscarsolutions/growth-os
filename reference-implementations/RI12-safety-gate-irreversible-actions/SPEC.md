# RI12 — Safety gate for irreversible and outward agent actions

`[D-IMPLEMENTED]` Built and used in the source business as a pre-tool hook; no outcome measured. Stack-neutral spec. Example: [`example/gate.mjs`](example/gate.mjs) (decision logic) and [`example/gate-hook.mjs`](example/gate-hook.mjs) (hook entry point).

## Capability
An AI agent cannot run a destructive or outward action (delete, publish, send, spend, deploy, push, change DNS) unless a recorded, unexpired authorization from the founder covers that action's scope. The gate sits between the agent and the tool, so it works for any agent host that can call a program before a tool runs.

## Inputs
- The pending action as JSON, for example `{"tool_name":"Bash","tool_input":{"command":"git push"}}`. Any tool name and any command string.
- The decision ledger `memory/DECISIONS.md` (fixed format, see [`core/README.md`](../../core/README.md)).
- The current time.
- Optional: a freeze file whose presence blocks all gated actions; an audit-log path.

## Outputs
- A decision: `allow` or `block`, with a plain-English reason, the matching decision IDs and the scopes the action needs.
- As a hook: exit code 0 to allow, exit code 2 to block with the reason on stderr (the convention several agent hosts use; map it to the host's own block signal if different).
- Optionally one JSON line per decision in an audit file (time, tool, shortened command, decision, matched IDs).

## Rules
1. **Classify first.** Map the action to one or more scopes, for example `git.push`, `git.destructive`, `delete.files`, `delete.data`, `publish`, `message.send`, `email.send`, `spend`, `deploy`, `dns.change`, `http.write`. Split compound shell commands (`&&`, `||`, `;`, pipes, newlines) so a safe first part cannot hide a risky second part. An action with no scope is allowed without a lookup.
2. **Authorization is a ledger row.** Only a row of Type `permission` with Status `current` counts. It must have a Source (the log that quotes the founder) and an Expires date that has not passed, or `standing`. A row of any other Type never authorizes.
3. **Scope match.** The row's Scope cell is a list separated by commas or semicolons. An entry matches by exact scope or by prefix wildcard (`git.*` covers `git.push` and `git`). A bare `*` is never accepted. Every scope of a compound action must be covered.
4. **Never wins.** A current `authority` row whose Statement starts with `NEVER` and whose Scope covers the action blocks it even if a permission exists. Only a new founder decision changes it.
5. **Freeze.** When the freeze file exists, every gated action is blocked regardless of permissions.
6. **Fail closed.** Invalid JSON, empty input, an unreadable ledger or any internal error blocks the action. The reason says what to fix.
7. **Block with a next step.** The message tells the agent to ask the founder and record a permission row, then retry. The agent never edits the ledger to unblock itself.
8. **Audit.** Every decision can be logged; the log never stores the full command beyond a short prefix and never stores secrets from the environment.
9. **Limits.** The gate sees only the actions routed through it. Browser sessions, API calls made by other programs and manual actions need separate controls (the automation registry and the freeze switch in M18).

## Acceptance tests
1. Harmless commands are allowed without a ledger.
2. `git push`, `rm -rf`, `git reset --hard`, `DROP TABLE`, a `curl -X POST`, a send-email tool and a charge tool are classified as gated.
3. A gated action with no permission is blocked and the reason names the missing scope.
4. A current, unexpired permission with a matching scope allows it; expiry on the same day still allows; the next day blocks.
5. Withdrawn, superseded, no-source, wrong-scope, bare-`*`, no-expiry and wrong-Type rows each block.
6. A compound action needs every scope covered.
7. A `NEVER` authority row blocks despite a permission; freeze blocks despite a permission.
8. Malformed hook input and a missing ledger block (exit 2).
9. The audit file gets one line per decision.

## Adapting to other stacks
Wrap the same decision function in the host's hook mechanism (a pre-tool command, a proxy in front of a CLI, a wrapper script on `PATH`, or a middleware in an agent framework). Keep the ledger as the single source of authorization so the founder's records, not the agent's memory, decide.
