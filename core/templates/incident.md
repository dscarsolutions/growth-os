# Incident — INC-YYYYMMDD-N — <short title>

> Save as `reviews/incidents/INC-YYYYMMDD-N.md`. Use when something public, outbound or financial went wrong or may have: an unauthorized post or send, wrong claim or price live, a leaked secret or personal data, a platform warning, an unexpected charge, an automation acting outside its scope, a customer harmed. Procedure: `procedures/incident.md`. Do not paste secrets, tokens or personal data here.

## Summary (three lines)
- What happened: <fact>
- Detected: YYYY-MM-DD HH:MM UTC by <who/what>
- Severity: S1 customer or money harm, legal risk or leaked secret · S2 public error or unexpected outbound message · S3 internal error, no outside effect

## Timeline (UTC)
| Time | Event | Source |
|---|---|---|

## Containment
- [ ] Freeze run? <yes: `procedures/freeze.md`, EV-0000 | no: reason>
- [ ] Offending item removed or paused: <where> · evidence EV-0000 (live check after removal)
- [ ] Credentials rotated, if exposed: <which> (done by the founder or the account owner; never paste the new value)
- [ ] Evidence preserved before changes (export, screenshots of the original, platform logs): artefacts/<path>

## Scope and impact
- Assets affected: <list> · People affected: <count, no names> · Duration: <from–to> · Money: <amount or none>
- What was and was not sent, from the platform's own history (not memory): <summary>

## Cause (facts first, then reasoning)
- Direct cause: <what>
- Why the controls did not stop it: <missing rule, permission too wide, registry out of date, no review, no test>

## Fix and prevention
| Action | Owner | Due | Evidence |
|---|---|---|---|
| Fix the immediate harm | | | |
| Add or tighten a rule, test, registry row or permission | | | |
| Notify affected people or the platform, if required (founder decides; check the legal requirement from the official source) | | | |

## Founder decisions
- DEC-0000 — <decision> · Missed-log row if a known rule was ignored: DEC-0000

## Close
- Restored: <what, with live check> · Closed on YYYY-MM-DD · Lessons promoted to: <rule, knowledge file, checklist>
