# Form and entry-point test log (M12-R07)

Run monthly for every entry point, and after any change to a form, site, tool or integration. Use an obviously synthetic submission (name "Test Submission", email at example.com, phone 555-0100 range). Delete or tag test records so they do not enter counts.

| Date (UTC) | Entry point | Synthetic id used | Record created? (id) | Source and campaign tags present? | Landed in the system of record? | Alert fired on a forced failure? | Result | Fix needed (owner, date) |
|---|---|---|---|---|---|---|---|---|

Silence alert: an entry point that normally gets at least one real submission a week and has none in [14] days triggers a check (a starting value; set per business).

Forced failure test (once per quarter): point the form at an unreachable address in a test environment and confirm the visitor sees the fallback and the failure is alerted.
