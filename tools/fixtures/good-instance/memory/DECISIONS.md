# Decisions ledger (synthetic example: Kestrel Apparel)

## Decisions
| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
| DEC-0001 | 2026-11-01 | decision | Goal: first 50 orders from the online store by 2027-02-28. | store launch | standing | projects/PRJ-001-launch-store/log/2026-11-01.md | current |
| DEC-0003 | 2026-11-24 | decision | Approve CHG-0001 homepage banner, draft version a1b2c3d4. | site.banner | standing | projects/PRJ-001-launch-store/log/2026-11-24.md | current |
| DEC-0005 | 2026-11-26 | decision | Accept one skipped test (the payment sandbox test) for run 3 until the sandbox reopens. | tests | 2026-12-20 | projects/PRJ-001-launch-store/log/2026-11-26.md | current |

## Rules
| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
| DEC-0002 | 2026-11-01 | rule | Never claim "sustainable" without a supplier certificate on file. | claims | standing | projects/PRJ-001-launch-store/log/2026-11-01.md | current |

## Permissions
| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
| DEC-0004 | 2026-11-24 | permission | The AI may send order-confirmation emails. | email.transactional | 2026-12-08 | projects/PRJ-001-launch-store/log/2026-11-24.md | current |

## Authority matrix
| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
| DEC-0006 | 2026-11-01 | authority | NEVER: change prices or spend money without the founder. | price.change, spend.* | standing | projects/PRJ-001-launch-store/log/2026-11-01.md | current |

## Missed log
| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
