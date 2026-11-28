# Test report

- **Date (UTC):** <YYYY-MM-DDTHH:MMZ>
- **Version tested (SHA, draft ID or content hash):** <value>
- **Run after build:** <yes: build command and exit code | no: not valid>
- **Command:** <exact command>
- **Run where:** <CI run ID or host build log URL | local, re-run by independent session: <session>>

## Counts (all three are required)
| Passed | Failed | Skipped | Total | Total in previous report |
|---|---|---|---|---|
| <n> | <n> | <n> | <n> | <n> |

## Verdict
- Failed = 0: <yes/no>
- Skipped = 0, or every skip approved: <yes/no>
- Total not lower than previous: <yes, or reason recorded at <DEC or EV>>
- **Verdict:** <PASS | FAIL>. A report with unapproved skips is FAIL.

## Skipped tests (empty if none)
| Test name | Why skipped | Skip register row | Approved by (DEC) |
|---|---|---|---|

## Skip register (kept in the instance, `evidence/skip-register.md`)
| Skip ID | Test | Reason | Date | Approved by (DEC, quotes founder) | Review by date |
|---|---|---|---|---|---|

## Raw output
Attach the full command output as `evidence/artefacts/test-<date>.txt` and cite it in the EV row.
