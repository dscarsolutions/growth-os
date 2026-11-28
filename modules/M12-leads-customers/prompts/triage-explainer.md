# Prompt: triage with reasons (M12-R05)

```
Categorise each open lead for [business name] using only the rules in the segments template. Facts only: dates, states, whether a form was completed, whether the business asked and the customer replied. Do not use sentiment, guesses or an AI score. Never mark a lead "high value" (only the owner does). Never close or reject a lead.

For each lead return:
ID: <lead id>
CATEGORY: <first matching category>
REASON: <the exact fact and date that matched, using the reason text from the template>
WOULD A DIFFERENT CATEGORY MATCH LATER IN THE LIST? <yes/no, which>
ACTION BUTTON: <the one action>

Then list:
- Counts per category (equal to the query counts).
- Leads that matched no rule (these are errors in the rules; list them, do not guess).
- Overrides logged this week and what the rules would have said.
```
