# Daily health check — <YYYY-MM-DD> (read only; change nothing)

Run time (UTC): <timestamp> · Run by: <session>

| Check | How | Result (ok, finding, not checked) | Detail |
|---|---|---|---|
| Scheduled jobs ran | Compare each `on` row in the automation registry to the platform's run history; list jobs that missed or ran more than 1 hour late | | |
| Queue and drafts | List drafts waiting; read 3 for quality against the voice and claims files | | |
| Dispatch queue | Tasks handed to agents with no result for more than 24 hours | | |
| Checkpoint honesty | Every SHA named in the last 3 checkpoints exists on the remote | | |
| Auto-post gate | No account is set to publish without an approval record | | |
| Registry age | `on` rows with Last reconciled older than 7 days | | |
| Privacy guard | Guard ran on the latest push | | |
| Metric reads | Sources with no new reading in more than 7 days (M03) | | |

## Findings
| # | Finding | Severity | Owner | Due date |
|---|---|---|---|---|

Findings go to the weekly review. A finding with no owner after 7 days becomes a founder decision card.
