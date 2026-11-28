# Ads restart conditions

Write when ads are off. Restart only when every line is true and the founder approves. Re-read on the review date.

```
Ads status:                 off since (UTC):          Reason:
Next review date:

RESTART CONDITIONS (all must be true; each has a number and a source)
1. Measurement: closed-loop trace of one purchase or lead passed on (date), evidence EV-.
2. Constraint (choose by model):
   Services: open leads at most ___, none older than 7 days; free capacity days in next 7 business days at least ___.
   Products: stock cover at least ___ for the advertised items; page conversion rate at least ___.
3. Money: no completed work uninvoiced; no invoice over 14 days overdue (services) / ad cap affordable from cash after next supplier payment (products).
4. Source capture: every new lead or order carries a source class.
5. Burst brief written with keep and kill rules (ad-burst-brief.md).

STATE OF EACH CONDITION ON THE REVIEW DATE
| # | Value read | Source | Date | Met? |
|---|---|---|---|---|
```
