# Automation registry

> Instance path: `knowledge/automation-registry.md`. Every automation that can send, post, publish or spend: scheduled tasks on any platform, routines, apps or OAuth connections with send scopes, marketplace auto-listing, review auto-replies, ad rules, email and message flows. Tools parse the table below: keep its header and column order exactly. An `on` row whose `Last reconciled` is more than 7 days old is an error.

**Rules.** One home per fact: an automation's description lives only in its row. An automation without a row must not run. Reconcile in every weekly review against each platform's own list (the platform wins); update `Last reconciled` (UTC date) only after you checked the platform. Each row needs an owner, a schedule, a scope and an off switch you have tested. Marking per row goes in Scope text: `founder-stated` (the founder said it exists or its scope) or `verified` (seen in the platform, evidence ID). `[D-IMPLEMENTED]`; in the source business automations everyone believed retired kept sending.

How to add a row: next ID `AUTO-001`, `AUTO-002`. Status: `on`, `off` or `paused` (paused by a freeze). `Can` lists one or more of `send`, `post`, `publish`, `spend`. Never delete a row: set it to `off`. Procedure to pause all: `procedures/freeze.md`.

| AUTO | Name | Platform | Can (send/post/publish/spend) | Owner | Schedule | Scope | Off switch | Status (on/off/paused) | Last reconciled |
|---|---|---|---|---|---|---|---|---|---|

## Row guidance
- Name: plain description ("order confirmation email flow").
- Platform: the product and the exact screen or setting where it lives.
- Owner: a person or role who answers for it, never "the AI" alone.
- Schedule: cron-like or plain ("on every order", "weekdays 09:00 local").
- Scope: what it may touch and its limits (caps, audiences, budgets, assets) and its marking (`founder-stated` or `verified`, EV ID).
- Off switch: the exact click path or command, tested once; date of test in the weekly review.

## Reconciliation log (append only)
| Date | Platform | List source (export or screen, EV) | Differences found | Action |
|---|---|---|---|---|
