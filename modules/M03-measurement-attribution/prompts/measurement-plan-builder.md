# Prompt — measurement plan builder

Use at discovery phase D3 and whenever a new route to a sale or lead is added.

```
Build the measurement plan for this business. Work from the repository and from read-only checks. Do not change any site, account or tag.

Inputs to read first: knowledge/ (offer, channels), plan/activation.md, discovery notes on systems and accounts.

Steps:
1. State the business model (e-commerce, lead-based, SaaS, creator, hybrid) and the stage (from zero or existing), with the file that says so.
2. List every route to a sale or lead that exists or is planned: checkout, form, call, text, message or DM, email, marketplace, wholesale, in person. For each, say whether it works today (checked by you, with evidence) or is unknown.
3. For each route, name the record where the sale or lead lands (orders list, lead list, call log, inbox) and whether the source is captured automatically, entered by a person, asked of the customer, or not captured.
4. List the goal metrics (use templates/measurement-plan.md section 1). For each, give the exact formula, the source of truth as a named export or API, owner role, cadence and first reading date. If there is no source of truth, write "not-measured" and a fix date. Do not substitute a proxy.
5. List the systems and accounts involved, who holds the login (role only; never write a password or token), and whether a backup admin exists.
6. Propose the event dictionary rows needed (templates/event-dictionary.md), the source table and the UTM table, using the templates unchanged except for values specific to this business.
7. State the consent approach needed for the regions served and its effect on how much can be Verified (ask M05 if unknown).
8. List what is not measured today and what it takes to fix each.
9. Write the plan to knowledge/measurement-plan.md. Then write one decision card for the founder: approve the plan, naming any account sign-ins the founder must do (the AI never receives passwords).
10. Do not claim any measurement works until the path test (templates/path-test-record.md) has passed for that route.

Output: the plan file path, the list of routes with status, the list of founder actions, and the decision card.
```
