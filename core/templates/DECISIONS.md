# Decisions, rules and permissions

The founder's authority. Only rows with Status `current` count, and they win over any plan, spec, log or tool advice. Append-only: never edit a row. The one allowed edit is the Status cell, from `current` to `superseded by DEC-0007`, `withdrawn` or `expired`.

**How to write a row**
- One ID sequence across all sections: `DEC-0001`, `DEC-0002`, and so on. Take the next number after the highest one anywhere in this file.
- Date (UTC): `YYYY-MM-DD`.
- Type: `decision`, `rule`, `permission`, `authority` or `missed`. The type matches the section.
- Statement: one sentence that a stranger can act on. Quote the founder's words where possible.
- Scope: what it covers (a project ID, a module, an asset, `all`).
- Expires: `YYYY-MM-DD`, `standing` or `-`. A permission expires in 14 days unless the founder says "standing"; write the date, not the rule.
- Source: the path to the log or file that quotes the founder (for example `projects/PRJ-001-launch/log/2026-01-05-1030.md`). A permission or authority row without a source is invalid.
- Status: `current`, `superseded by DEC-0007`, `withdrawn` or `expired`.
- To change a row: write a new row, then set the old row's Status to `superseded by DEC-<new>`.
- Sweep expired permissions in each weekly review: set Status to `expired`.
- Templates: `templates/decision.md`, `templates/permission.md`.

## Decisions

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|

## Rules

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|

## Permissions

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|

## Authority matrix

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|

## Missed log

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
