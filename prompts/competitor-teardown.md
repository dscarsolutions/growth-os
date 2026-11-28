# Prompt: competitor-teardown

Use for each competitor. Skill: `skills/competitor-teardown/SKILL.md`; template `core/templates/competitor-teardown.md`. Label: `[D-IMPLEMENTED]`.

**Independence rule:** the independent reviewer of the teardown sees the teardown and its sources, never the author's conclusions about what to do.

## Prompt (copy and paste)
```
Tear down this competitor using public evidence only.

Competitor: {name}, URLs: {urls}
Our business: {our_offer_summary}, positioning: {our_positioning}
Date: {date_utc}

Rules:
1. Public information only: their site, product pages, pricing, listings, social profiles, public reviews, public ad libraries. Do not log in, do not use a false identity, do not collect personal data, do not copy their text.
2. Every fact needs a URL and a read date. Mark each statement FACT (source shown), INFERENCE (reasoned, say how) or UNKNOWN.
3. Cover: who they serve; offer and range; price points and anchors; shipping, returns and guarantees; proof they use (reviews, press, numbers); channels and posting frequency; search visibility signals you can see; what customers complain about and praise (from public reviews, with dates); weaknesses.
4. Compare with our offer: where we are stronger, where weaker, what buyers say matters.
5. End with at most 3 gaps. For each: the smallest test as a one-line change brief (metric, window).
6. Do not make claims about the competitor in our own copy. Do not suggest copying their wording.

Return the template:
## Competitor: {name}
| Area | Finding | FACT/INFERENCE/UNKNOWN | URL | Read date |
## Comparison with us
## Gaps and tests (max 3)
## Not found
```

## Output format
The table, comparison, up to 3 gaps with test briefs, and a "Not found" list.
