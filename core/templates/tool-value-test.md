# Tool value test — <tool name>

> Required before any paid tool, plan, subscription or paid add-on, and before keeping one after a trial. Save as `knowledge/tool-tests/<tool>-YYYY-MM-DD.md` and link it from `knowledge/systems-map.md`. Procedure: `procedures/tool-trial.md`. A tool with no test, or a past decision date, is a finding in the weekly review.

## 1. The job
- Problem the tool solves, in one sentence, in the business's words: <problem>
- The metric it should move (from `knowledge/measurement-plan.md`): <metric> · baseline <value · source · date>
- What we do today without it, and its cost in hours or money per month: <current way>
- Does a free or already-owned option do the job? Checked: <options and result>

## 2. Cost
| Item | Amount | Billing | Cancel by |
|---|---|---|---|
| Plan | | monthly / annual | |
| Usage or overage risk | | | |
| Setup time (hours) | | one-off | |
| Seats or add-ons | | | |
Total first-90-day cost: <amount> · Who pays and from which account: <account>

## 3. Risk
- Data it touches (customers, orders, messages): <list> · Where stored, retention, export possible? <answer from vendor docs, with link>
- Can it send, post, publish or spend? yes/no. If yes: add an automation registry row first (AUTO-xxx) and set a cap.
- Lock-in: how do we leave and get our data out? <steps>
- Access needed (scope, least privilege): <list>

## 4. Trial design (set before starting)
- Trial window: start YYYY-MM-DD, end YYYY-MM-DD (at least long enough for N uses; state N)
- Keep conditions (all must hold): <metric result or time saved, measured how, from which source>
- Remove conditions (any one): <for example no measurable effect by the end date; cost above cap; data not exportable>
- Usage or cost cap during trial: <amount or count>
- Decision date: YYYY-MM-DD · Decision owner: founder · Authority row: DEC-0000

## 5. Result (fill at the decision date)
- Measured: <reading · source · date> (EV-0000, type `read-back` or `export`)
- Keep conditions met? <each, yes/no>
- Decision: keep | remove | extend once (new date) · Founder words: "<quote>" · DEC-0000
- If kept: add review date (at most 12 months) and recheck whether the keep conditions still hold.
- If removed: cancel, confirm the cancellation message, revoke access, delete the registry row's `on` status (set `off`), record evidence.
