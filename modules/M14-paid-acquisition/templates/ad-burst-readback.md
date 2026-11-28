# Ad burst read-back

Fill after the window from exports. Do not use screenshots when an export exists.

```
Burst ID:                     Read on (UTC):
Sources: platform export path ___ ; own-records export path ___

| Measure | Platform-reported | Own records |
|---|---|---|
| Spend | | n/a |
| Impressions / clicks (context only) | | n/a |
| Top-funnel actions (context only) | | |
| Deepest outcomes (orders / booked paid jobs / qualified meetings) | | |
| Revenue | | |
| Contribution before ad cost (M16) | n/a | |
| Contribution after ad cost | n/a | |
| Cost per deepest outcome | | |

Gap between platform and own records: ___ (explain)
Edits made during the burst (should be none unless kill trigger):
Kill triggers fired?  yes / no

RESULT AGAINST THE PRE-SET RULE
Keep rule met?  yes / no       Kill rule triggered?  yes / no
Decision: keep (one more capped burst) | kill (back to gate) | inconclusive (fix measurement; no scaling)
Label result: LOCAL-PROVEN | LOCAL-OBSERVED | LOCAL-REJECTED | none
Sample-size note:
Next action and date:
```
