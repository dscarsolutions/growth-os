# Demand check and scale gate record (template)

Instance location: `knowledge/demand-checks.md`. One record per proposed page type or template. Use before building (M07-R09) and, for any template that generates many pages, before the first page (M07-R14, P3).

```
page_type: <location | comparison | category extension | guide | programmatic template | other>
proposed_by:
date:
```

## 1. Demand from own data
| Query or query group | Source (Search Console, site search, enquiries, orders, marketplace search terms) | Period | Impressions | Clicks | Enquiries or orders | Note |
|---|---|---|---|---|---|---|
- Total impressions in 3 months for the group: ____ (threshold: at least 30 unless the founder accepts a labelled experiment)
- External tool volume (for information only, never the gate): ____ (state the tool; note that low-volume terms may show 0)

## 2. Uniqueness
- What will the page contain that no other page has (original photos, measurements, test data, a real story, local proof)? 
- How many real examples exist (for local pages: real jobs or customers with the founder's own photos; for products: measured sizes)? ____ (threshold for a local page: at least 2)
- If the answer is "nothing", stop.

## 3. Margin and capacity (M16)
- Contribution per unit vs floor: pass / fail / not known
- Stock or capacity available: yes / no

## 4. Spam-policy check (M07-R14)
- Would the page exist if search engines did not? yes / no
- Is it one of many near-duplicates created to rank for variations? yes / no
- Is any content generated at scale without added value? yes / no

## 5. Decision
- Build / do not build / experiment (labelled; change brief CHG-____)
- Revisit trigger (number and date), for example "30 or more impressions in 3 months for a query naming <place> AND 2 real jobs there with own photos, revisit on <date>"
- Founder decision (DEC):

## 6. Template gate (P3)
For a template that generates pages: first batch size (max 5), uniqueness test on each, monthly review of indexing and impressions for generated pages, a stop rule (for example, if fewer than 50% of generated pages are indexed after 8 weeks, stop generating).
