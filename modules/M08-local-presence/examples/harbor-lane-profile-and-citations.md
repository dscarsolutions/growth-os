# Worked example: Harbor Lane Plumbing fixes its local presence

*Synthetic example.* Harbor Lane Plumbing is an established service-area business (no shop; the founder works from a van and a home office). It serves 9 towns within a 30-minute drive and also takes jobs up to 50 minutes away at an extra charge on request. Phone `555-0100`, domain `example.com`.

## 1. Activation and rules
M08 On: service area. The founder decides (DEC-0015): address **hidden**; advertised service area = the 9 towns; served but not advertised = places 30 to 50 minutes away (extra charge, quoted by phone). Wording rules: "serving <list of towns>"; never "<primary town> and surrounding areas" (it implies no travel fee beyond the area) and never "only in <primary town>".

## 2. Audit findings (signed out)
| Source | Field | Found | Fact sheet | Severity |
|---|---|---|---|---|
| Map profile | Service area | 13 places (9 advertised + 4 farther) | 9 places | S2 |
| Map profile | Category | primary: Plumber; secondary: Water heater installer, Drainage service | same | match |
| Directory A | Address | old workshop address (closed) | hidden | S1 |
| Directory B | Phone | old mobile number | 555-0100 | S1 |
| Aggregator C | Address | old workshop address | hidden | S1 |
| Registry copy site D | Address | old workshop address | hidden | S1 |
| Map app (second platform) | Profile | unclaimed, shows the old address | hidden | S1 |
Summary: 14 sources listed, 12 audited, 38 fields compared, 31 matching (82%), 7 mismatches (4 S1).

Likely origin: the old workshop address comes from a state business record; directories A, C and D copy it.

## 3. Fix drafts (excerpts)
1. State record: file an address amendment (the registry's own form; no fee shown) to the hidden-address rule where the registry allows a mailing address instead. Founder approves (address field).
2. Aggregator C: submit the correction through its business claim route; recheck in 3 weeks.
3. Directory A and B: claim and edit; for B, replace the phone.
4. Map app: claim with the founder's account; set hours, categories, and website.
5. Map profile service area: reduce to 9 places. This is an address-and-area change, so the founder approves it (DEC-0016) and the category change protocol is used: weekday morning, nothing else changed that day, baseline for calls and clicks (28 days), 72-hour watch.
Sync check: the third-party local tool linked to the map profile has "sync" enabled; saving a directory fix in the tool would have overwritten the live profile's service area with its own copy. The AI disables sync first and records it.

## 4. Demand check for a proposed page
The founder's marketing helper proposes nine town pages. `prompts/local-demand-check.md`: impressions for queries naming a town in 3 months: 3 for the largest town, 0 for the others; real jobs with own photos in that town: 4. Impressions fail the threshold of 30. Decision: do not build; add one real job photo and a two-sentence story to the water heater page instead (founder agrees), revisit in 3 months.

## 5. Measurement
Profile insights (read signed in, last 90 days): views 640, calls 11, website clicks 19, directions 6. The 11 calls are not linked to jobs; phone numbers captured by a call-tracking line are a P2 task (M03/M12). Readings go to `metrics/readings.csv`, with "calls linked to jobs" written `not-measured: no tracking line yet; fix date <date>`.

## 6. Recheck (3 weeks)
The state record and aggregator C show the new rule; directory D still shows the old address (origin not fixed there). One more fix sent, recheck again in 2 weeks.

## What to copy
Fact sheet and rules first; audit signed out; fix at origin; check sync before saving; change area and category by protocol; demand check before place pages.
