# Worked example: Kestrel Apparel builds truth, claims, price-reference and consent records

*Synthetic example.* Kestrel Apparel is a from-zero online clothing brand (heavyweight hoodies and merino base layers). The founder sells in the US and the UK and plans an EU launch later. Nothing is public yet. Domain `example.com`, support email `help@example.com`.

## Step 1: truth file (fragments)

| Field | Value | Status |
|---|---|---|
| Trading name | Kestrel Apparel | founder-stated |
| Public address shown? | no (home-based; returns go to a fulfilment partner) | founder-stated |
| Shipping regions | US, UK | founder-stated |
| Hoodie fibre wording | "80% cotton, 20% recycled polyester" | verified-by-document (mill spec sheet, saved as `evidence/artefacts/mill-spec-hoodie.pdf`) |
| Origin wording | "Designed in the US. Made in Portugal." | verified-by-document (supplier invoice) |
| Return window | 30 days, unworn | founder-stated |
| Shipping time promise | "Ships within 3 business days" | founder-stated; basis: 14 test orders packed in 2 days (log kept) |

The AI presents this as a decision card; the founder approves; DEC-0004 is written in the header.

## Step 2: claims register (the exact instance format)

```
## Approved claims
| CLAIM | Claim text | Evidence | Approved (DEC) | Surfaces |
|---|---|---|---|---|
| CLAIM-001 | 80% cotton, 20% recycled polyester | evidence/artefacts/mill-spec-hoodie.pdf | DEC-0005 | product page hoodie, marketplace listing, ads |
| CLAIM-002 | Made in Portugal | evidence/artefacts/supplier-invoice-0001.pdf | DEC-0005 | product pages, listings |
| CLAIM-003 | Ships within 3 business days | evidence/artefacts/pack-time-log.md | DEC-0006 | shipping page, product pages, checkout |

## Never say
- eco-friendly
- sustainable
- guaranteed fit
- fits everyone
- as seen in
- best hoodie
```

Why "eco-friendly" and "sustainable" are on the list: the founder wanted them, but the only evidence is the recycled-polyester share of one product. The AI explained (M05-R14) that an unqualified environmental claim needs substantiation it does not have, and offered the qualified wording in CLAIM-001 instead. The founder agreed (DEC-0005).

## Step 3: a price-reference claim (M05-R13)

The founder wants a launch sale: "Was $89, now $69". Worksheet answers:
- Has the hoodie ever been offered at $89? No. The store has not launched.
- Decision: the claim is rejected. Allowed alternatives: "Launch price $69" with no reference price. The AI adds `was $` and `regular price` to Never say until a real price history exists.
- After 60 days at $89 the founder may run "Was $89" for a limited, dated period. The record then stores: former price, dates (first and last day at $89), channel, approver.

## Step 4: consent decision (M05-R06, R16)

1. Founder preference (DEC-0003): "Only show a banner if the law says I must."
2. Research with `prompts/consent-legal-check.md`. Findings (all quoted from official sources in the record): UK PECR and the ePrivacy rules require consent before non-essential cookies for UK visitors; for US visitors, the founder's facts (small revenue, few consumers) are below the thresholds of the state laws checked, but an opt-out signal and a notice are still published; the ad platform requires consent signals for UK/EEA traffic.
3. Defaults: advertising and analytics storage denied until opt-in for UK; granted with notice for US; opt-out preference signal honoured. EU not served; the record lists "re-check before EU launch".
4. Policy text is generated from the tag inventory (analytics, ad pixel, email tool).
5. Disclosure test (RI05): policy names three tools; build contains three; pass.
6. Result: a banner for UK visitors only, none for US visitors. Recorded as DEC-0007.

## Step 5: review rounds on the product page

Round 1 (reviewer is a different model) found: "Heavyweight warmth for every winter" (universal claim, S2), "Soft recycled fibres" (the register says recycled polyester is 20%; the copy implies all fibres, S2), "Our best hoodie" (superlative, S3). The author fixed all three; round 2 confirmed. Both rounds are EV rows of type `review`.

## Step 6: freeze test

The AI lists surfaces (store, email tool, two social accounts, one marketplace), shows how each is paused, and records that all five were paused in 9 minutes in a dry run. EV row stored.

## What was approved, what was not
Approved: truth file, three claims, consent decision. Not approved: price reference (no history), "eco-friendly" and "sustainable" (no substantiation). The founder saw four decision cards in total, 20 minutes.
