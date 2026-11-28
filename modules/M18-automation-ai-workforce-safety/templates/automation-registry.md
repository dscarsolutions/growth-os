# Automation registry (`knowledge/automation-registry.md`)

One row for every automation, routine, scheduled task, connected app with a send, post, publish or spend permission, auto-reply, review auto-responder, marketplace auto-listing and ad account. Add the row before the automation is switched on. An `on` row reconciled more than 7 days ago is an error.

Columns are fixed (tools parse them). `Can` uses the words send, post, publish, spend (several allowed, separated by commas). Status is `on`, `off` or `paused`. `Last reconciled` is a UTC date.

| AUTO | Name | Platform | Can (send/post/publish/spend) | Owner | Schedule | Scope | Off switch | Status (on/off/paused) | Last reconciled |
|---|---|---|---|---|---|---|---|---|---|
| AUTO-001 | Welcome email flow | Email platform | send | founder | on new signup | approved template WF-1 only; max 1 email per signup | Email platform > Flows > Welcome > Turn off | on | 2027-01-12 |

Rules:
- `Scope` states the limits: templates, recipients, caps, accounts, budget.
- `Off switch` names the exact place or command that stops it, so someone who has never seen the platform can find it.
- Status `paused` is set by the freeze switch; the restore list says who may restore it.
- Each row's platform list (export or dated screenshot) is stored under `evidence/artefacts/` and referenced in the weekly review.
- Record the platform terms version date in the row's Scope when the platform has automation or API terms (M18-R23).
