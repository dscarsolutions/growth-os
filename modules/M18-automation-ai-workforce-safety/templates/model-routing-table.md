# Model routing table

Save as `knowledge/model-routing.md`. Fill the model names for your platform at the time of writing and date the table; names change.

Two questions decide the route: (1) How costly is a wrong answer? (2) How easy is it to check the answer?

| Task type | Cost of a wrong answer | Easy to check? | Route | Model (fill in; date) |
|---|---|---|---|---|
| Lookups, bulk formatting, simple extraction | low | yes | cheap model | |
| Everyday drafting, analysis, code | medium | yes | main worker model | |
| The round's most important factual deliverable; merge-gating code | high | partly | independent reviewer from a different model family | |
| Hard decisions where a wrong answer is costly and hard to check | high | no | the most capable model, used rarely, with a written rubric | |
| Business, price, spending, legal or customer-facing decisions | any | any | the founder decides; models only prepare the options | n/a |

Capacity rules:
- When the main plan's usage runs out, wait for the reset; do not move the work to another provider unplanned.
- The reviewer model is used only for the round's most important item.
- State the expected usage before any effort that may use more than about 10% of the weekly allowance (M16-R09).

Change rule: test any routing change on at least 5 of the business's own tasks with blind scoring before adopting it.

| Date | Change | Test (tasks, scores, cost) | Decision |
|---|---|---|---|
