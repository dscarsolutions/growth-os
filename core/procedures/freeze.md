# Procedure: freeze

## Purpose
Stop every outward action at once (sending, posting, publishing, spending), preserve evidence, and be able to restore exactly what was running.

## When
- The founder says "freeze", "stop everything" or equivalent.
- Unexplained public change, unexpected sending or spending, a leaked secret, a compromised account, a platform warning, or an automation acting outside its registered scope.
- Before a risky migration, if the founder wants a quiet period.
A freeze is a pause, not a cleanup. Do not delete or "fix" anything before evidence is preserved.

## Steps
1. **Announce in one line** to the founder: "Freeze started <time UTC>. Pausing all registered automations and blocking publishing." *Why:* speed matters more than a card; a freeze is always allowed. `[D-IMPLEMENTED]`
2. **Preserve evidence first.** Export or capture: current registry, each platform's list of scheduled tasks and apps with send scopes, recent sent and posted history, the public items in question (page source or screenshot with timestamp), platform audit or activity logs. Save to `evidence/artefacts/freeze-YYYY-MM-DD-HHMM/`. No secrets in the files; redact tokens.
3. **Write the restore list** at `evidence/artefacts/freeze-.../restore.md`: for every registry row with status `on`, its AUTO ID, platform, exact setting before pause, and how to turn it back on. *Why:* a freeze that cannot be reversed will not be used.
4. **Pause every automation** in `knowledge/automation-registry.md` with status `on`. Use each row's off switch. Set the row's Status to `paused` and `Last reconciled` to now. Then check on each platform that it really stopped (the platform's own screen or export). Also pause any platform auto-reply, scheduled post, auto-listing, ad campaign and email flow found on the platform but missing from the registry, and add a registry row for it marked `paused` with a note.
5. **Block publishing.** Stop all publish steps in procedures; the AI performs no outward action until the freeze is lifted. Messages that are legally required or safety critical go through the founder.
6. **Contain the specific problem** (`procedures/incident.md` steps): remove or hide the offending item after capturing it; rotate exposed credentials (the account owner does this; never paste new values); revoke suspicious app access.
7. **Record.** Append a `decision` row ("Freeze started: <reason>"), an EV row (state `built`, type `export`, artefact the folder) and a checkpoint.
8. **Test the freeze at least once** as a drill when setting up (G0 gate): run steps 2 to 5 on a harmless test automation, confirm pause on the platform, restore it, and record both live checks. *Why:* an untested freeze fails when needed.
9. **Lift the freeze** only on the founder's recorded decision. Restore using the restore list, one automation at a time, each with a platform check; set Status back to `on`; reconcile the registry; append a `decision` row ("Freeze lifted"); checkpoint.

## Checks
- [ ] Every registry row with status `on` before the freeze now reads `paused` and is confirmed on its platform.
- [ ] Evidence folder and restore list exist before any change.
- [ ] Lift is a founder decision row.

## Evidence produced
`evidence/artefacts/freeze-*/` (exports, restore list); decision rows for start and lift; EV rows; updated registry; drill record at setup.
