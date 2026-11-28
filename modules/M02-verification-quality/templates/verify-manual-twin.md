# `verify` — manual twin

Use when the script is not run. Same checks, same pass rule. Run before every checkpoint and release. Save the completed list as an artefact and cite it in an EV row.

Date (UTC): ______ · Run by: ______ · Version: ______

| # | Check | How to check | Pass? | Notes |
|---|---|---|---|---|
| 1 | Every ticked stage in every `PROJECT.md` cites an EV row, and the EV "State claimed" equals the stage | Open each PROJECT.md with ticked stages; open the EV rows | | |
| 2 | Every EV artefact path exists or URL opens | Open each artefact for rows added since the last check | | |
| 3 | Newest test report: skipped is 0 or every skip is in the skip register with approval | Open the report and the register | | |
| 4 | Newest test total is not lower than the previous | Compare the two reports | | |
| 5 | Every public change in the period has a brief or an unmeasured row | Compare publishing and site change history to `changes/` | | |
| 6 | Every public change has an approval record naming the version | Open each approval row; compare version to the released version | | |
| 7 | Automation registry: no `on` row reconciled more than 7 days ago | Read the "Last reconciled" column | | |
| 8 | Privacy: no secret, token, card number, government ID, personal customer data, or phone or email not in `privacy-allow.txt` | Run the guard; or search the repo for these patterns | | |
| 9 | Ledgers are append-only | Review the version-control diff of `memory/DECISIONS.md` and `evidence/EVIDENCE.md`: only added lines, plus Status cell changes | | |
| 10 | No status file older than its `stale_after_days` | Compare `updated` to today | | |
| 11 | Every claim on a public surface is in `knowledge/claims.md` | Read the public surfaces changed in the period; look up each claim | | |
| 12 | Two live briefs share no asset with overlapping windows | List `live` briefs by asset and dates | | |

Result: <CLEAN | errors listed above>. A checkpoint or release with errors is not allowed.
