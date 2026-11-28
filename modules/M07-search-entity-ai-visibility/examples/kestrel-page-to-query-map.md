# Worked example: Kestrel Apparel builds titles, a vocabulary map and a page-to-query map with a margin gate

*Synthetic example.* Kestrel Apparel, a from-zero online clothing brand, has launched on a hosted store (see M06 example). It has 15 indexable pages. Search Console was verified at launch; after 6 weeks it shows data. Domain `example.com`.

## 1. Own data first (R09)
Search Console, 6 weeks: 412 impressions, 9 clicks. Top queries: `kestrel apparel` (61 impressions, 4 clicks), `heavyweight hoodie` (88 impressions, position 41, 0 clicks), `merino base layer men` (37 impressions, position 52, 1 click), `hoodie that doesn't shrink` (14 impressions, 0 clicks). Brand-check finding: the home page ranks first for the brand name; a different company with a similar name appears second. Collision level: low; qualifier "Apparel" used in all titles.

## 2. Titles (R05)
| Page | Old | New | Why |
|---|---|---|---|
| /hoodies/ | Shop | Hoodies | Heavyweight Cotton Hoodies for Men and Women | Kestrel Apparel | main query "heavyweight hoodie" has 88 impressions, title lacked it |
| /products/merino-base-layer/ | The Merino Piece | Merino Base Layer Long Sleeve, 190 gsm | Kestrel Apparel | internal name replaced by the buyer's term |
The change brief CHG-0007 lists baseline (88 impressions, 0 clicks, position 41), an estimate labelled "estimate: +1 to +3 clicks a month if position reaches 15 to 20; basis: current impressions and a typical click rate", a 6-week window, and the pass rule.

## 3. Vocabulary map (fragment, R07)
| Offer | Register | Phrase | Tag | Source |
|---|---|---|---|---|
| Hoodie | expert | heavyweight cotton fleece, 450 gsm | hypothesis | |
| Hoodie | everyday | warm hoodie | hypothesis | |
| Hoodie | everyday | heavyweight hoodie | measured | Search Console, 88 impressions |
| Hoodie | problem | hoodie that doesn't shrink | measured | Search Console, 14 impressions |
| Base layer | expert | merino 190 gsm | hypothesis | |
| Base layer | problem | base layer for cold commute | hypothesis | |
Counts: 6 phrases; 2 measured; 4 hypothesis. Off-strategy: "cheap hoodies" (high tool volume, the brand is premium; recorded, not targeted).

## 4. Page-to-query map and the margin gate (R06)
| Candidate page | Main query | Demand | Uniqueness | Contribution vs floor | Stock | Decision |
|---|---|---|---|---|---|---|
| Guide: "How to stop a hoodie shrinking" | hoodie that doesn't shrink | 14 impressions, below 30 | own wash-test photos of our hoodie | pass (hoodie above floor) | yes | experiment (labelled; founder accepted); CHG-0008 |
| Collection: "Grey hoodies" | grey hoodie | not measurable: no page | colour filter only, no unique substance | pass | yes | fail uniqueness: do not build |
| Collection: "Merino socks" | merino socks | 22 impressions | none (no own product photos) | fail: socks below the floor after shipping | low stock | hold: reprice first (M16) |
| Page: "Base layer size guide" | merino base layer size | 9 impressions | own measured garment sizes | pass | yes | build (also serves returns reduction) |
The "grey hoodies" page is rejected because it would be a near-duplicate of the hoodies category. The socks page is held although there is demand, because the line pays below the floor. No contribution figures appear in any public file.

## 5. Entity and AI answers
- `sameAs` gets three official profile URLs. It is a hypothesis (R03): CHG-0009 baseline: brand-query position 1.3, AI-panel accuracy 3 of 5.
- The AI-answer panel (8 prompts, 3 engines) runs for the first time. Results: the brand is mentioned in 2 of 24 answers; one assistant states that Kestrel Apparel "ships worldwide" (wrong: US and UK only; accuracy 2). The wrong fact is traced to a marketplace listing that says "international shipping"; the listing is corrected (M13), and the next month's run is scheduled.

## What to copy
Own data before pages; one main query per page; the three gates; holds recorded with a reason and a revisit trigger; hypotheses labelled and run as briefs; wrong AI facts traced to a source and fixed there.
