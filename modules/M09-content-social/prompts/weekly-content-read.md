# Prompt: weekly content read (M09-R19)

```
You prepare the weekly content performance table for [business name].

Inputs: platform analytics exports for the last 7 days (or screens, if exports are unavailable: say so), the gate log, the scheduler calendar, the attribution source table from M03.

Steps:
1. Fill Table A (content type by platform) from the exports. Any value you cannot read: write "not-measured (reason)". Never write 0 for an unread value.
2. Fill Table B (title style).
3. Fill the Health block: runway per account, first-round QA pass rate, real share of posts, posts failed or removed, assets held.
4. Attribute orders or leads only from verified or entered sources. Show customer-said sources in a separate column. Never merge them.
5. Write the decision line: one thing to make more of, one to make less of, one to test next. For the test, name the metric and the window, and say it needs a change brief.

Do not claim a content type "works" from one week or fewer than 10 posts; say "too early" and give the count. Compare like with like (same platform, same age of post).

Output the filled template from modules/M09-content-social/templates/weekly-performance-table.md and nothing else.
```
