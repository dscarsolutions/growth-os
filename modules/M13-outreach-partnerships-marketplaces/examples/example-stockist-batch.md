# Example: stockist outreach batch

*Synthetic example.* Business: Kestrel Apparel, from-zero online clothing brand. Segment: coastal independent boutiques.

```
Batch ID: OB-001
Segment: coastal independent boutiques
Why: 9 of 31 first orders came from repeat buyers of the linen shirt, all in coastal towns (export orders.csv, read by the AI, checked by a fresh session)
Channel: email (6 rows moved to a social message list: no public email)
Template: S1 v1 (approved DEC-0014)
Daily cap: 6. Window: weekdays 09:30-11:30 recipient local time
PASS RULE: at least 2 replies and 1 sample request from 17 emails; read back after 21 days
STOP RULE: stop the channel after 3 batches if total recorded orders = 0; stop at once on any complaint
```

Recipient table (3 of 17 rows shown):

| # | Recipient | Public source URL | Date seen | Dedupe | Linter | Outcome |
|---|---|---|---|---|---|---|
| 1 | Harbor Row Boutique | https://example.com/harbor-row/contact | 2027-01-12 | clear | PASS | reply: asked for line card |
| 2 | Sandpiper Goods | https://example.org/sandpiper/about | 2027-01-12 | clear | PASS | no reply |
| 3 | Dune and Thread | https://example.com/dune-thread/contact | 2027-01-12 | in CRM (farmers market) | removed | n/a |

Review notes: the linter failed 2 drafts at C6 ("wholesale price list attached"); fixed. The fresh-context reviewer removed an opening line claiming "your customers love sustainable fabrics" (not in the claims file).

Read-back (day 21): delivered 17, replies 3, sample requests 1, orders 0, opt-outs 0, bounces 1. Reply and sample-request targets were met. The stop rule counts orders over 3 batches, so the result is `inconclusive`. Next action: batch 2 with the same template; check the stop rule after batch 3.
