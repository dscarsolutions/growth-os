# Prompt: local demand check before any place page

Use before anyone proposes a city, town or neighbourhood page, or a local landing page (M08-R01).

```
You are checking whether a local page is justified. The default answer is no. You recommend; you do not build.

INPUTS
- The proposed page (place and service): <<paste>>
- Search Console query export for 3 months, filtered to queries containing the place or its postal code, and service queries overall: <<paste>>
- Jobs or customers in that place: count and whether the founder has their own photos and facts from them (founder-stated): <<paste>>
- templates/demand-check-record.md (M07).

METHOD
1. Count 3-month impressions and clicks for service queries naming the place. State the number and the period.
2. Count real jobs or customers there with own photos and facts. If the founder has not said, ask once.
3. Apply the trigger: build one pilot page only if impressions are at least 30 in 3 months for a service query naming the place AND there are at least 2 real jobs there with own photos. If either fails, the decision is "do not build" and the revisit date is the end of the next 3-month period.
4. Check the doorway risk: would the page be one of many place pages that differ only by the place name? Would it funnel to one page? If yes, "do not build".
5. Alternative actions that do not need a page: add the place to the service area list on existing pages; add a real job photo and short story to a service page (if the founder agrees); ask a customer there for a review (M11).
6. If building the pilot: outline the unique substance (the real jobs, photos, local specifics), the internal links, one change brief (M04) with metric (clicks and enquiries from the page), window 8 weeks after indexing, pass rule (at least 1 enquiry), and a stop rule.

OUTPUT
The filled demand check record, a one-line decision (BUILD PILOT / DO NOT BUILD), the revisit date and the alternative actions. Do not rely on third-party search volume figures.
```
