# Roadmap: the order of work at each level

The gates ([G0](G0.md), [P1](P1.md), [P2](P2.md), [P3](P3.md)) say **when** a level is complete. This page says **in what order** to work through the modules, and why. Each module's own done criteria are in its `MODULE.md` §10 and `checklists/Pn.md`. Skip modules that discovery switched off (`plan/activation.md`) and record `n/a` with the reason.

Apply it to one business at the end of discovery: write `plan/p1-backlog.md` listing every activated module's P1 criteria in this order, then a `plan/p1/<Mnn>-plan.md` per module. Show the plan to the founder before any work that changes a live asset.

## Before P1: G0 (discovery)
D0 install → D1 interview → D2 asset and access audit → D3 baseline → D4 classify → D5 activate → D6 authority and safety → D7 walk test. See [`discovery/PROTOCOL.md`](../discovery/PROTOCOL.md).

## P1 — Foundations (order matters)

| Step | Module | P1 criteria | Why this position |
|---|---|---|---|
| 1 | [M18 Automation and safety](../modules/M18-automation-ai-workforce-safety/MODULE.md) (registry, freeze) | 5 | Stop surprises first: nothing may send, post or spend unregistered while the rest is built |
| 2 | [M01 Operating record](../modules/M01-operating-record/MODULE.md) | 9 | Every later step writes into the record |
| 3 | [M02 Verification](../modules/M02-verification-quality/MODULE.md) | 8 | Evidence states and test integrity before anything is claimed done |
| 4 | [M05 Truth and claims](../modules/M05-truth-claims-compliance/MODULE.md) | 7 | One source of truth before any public copy is touched |
| 5 | [M03 Measurement](../modules/M03-measurement-attribution/MODULE.md) | 10 | Closed-loop measurement before any change is judged or any money is spent |
| 6 | [M06 Website and technical](../modules/M06-website-technical/MODULE.md) | 9 | Working forms and checkout, schema from data, guard tests after the build |
| 7 | [M12 Leads and customers](../modules/M12-leads-customers/MODULE.md) | 9 | Every order and lead lands in one record with its source |
| 8 | [M10 Messaging and response](../modules/M10-messaging-customer-response/MODULE.md) | 8 | Every contact path answered; transactional messages correct |
| 9 | [M04 Change management](../modules/M04-change-management-experiments/MODULE.md) | 6 | From here on, every public change runs through a brief |
| 10 | [M11 Reviews and proof](../modules/M11-reviews-reputation/MODULE.md) | 8 | Compliant review ask once orders or jobs flow |
| 11 | [M16 Pricing and tools](../modules/M16-pricing-economics-tools-cost/MODULE.md) | 4 | Margin floors and tool value tests before growth spend |
| 12 | [M15 Offer and positioning](../modules/M15-offer-product-positioning/MODULE.md) | 4 | What to promote, measured against the scarce resource |
| 13 | [M07 Search and AI answers](../modules/M07-search-entity-ai-visibility/MODULE.md) | 7 | Entity, titles and indexing on the now-truthful site |
| 14 | [M08 Local presence](../modules/M08-local-presence/MODULE.md) (conditional) | 5 | Profiles only with a location or service area |
| 15 | [M09 Content and social](../modules/M09-content-social/MODULE.md) | 8 | QA gate and account hygiene before content volume |
| 16 | [M17 Business review](../modules/M17-business-review-competitive-intel/MODULE.md) | 3 | First competitor teardown and idea intake |
| 17 | [M13 Outreach, partners, marketplaces](../modules/M13-outreach-partnerships-marketplaces/MODULE.md) (conditional) | 4 | Only the sub-parts discovery activated |
| 18 | [M14 Paid acquisition](../modules/M14-paid-acquisition/MODULE.md) | 4 | Last: no spend until P1-01 (closed-loop measurement) passes |

**Existing business:** start P1 with an honesty pass across steps 1–8: reconcile what is claimed against what is live, test every form and checkout, register automations already running. **From zero:** steps 4–8 are "build it right the first time" rather than "fix".

**P1 is complete** when every criterion in [P1.md](P1.md) and every activated module's P1 criteria pass, with `verify` clean and an independent review of the gate check.

## P2 — Growth engine
Run in parallel streams, each change through a brief (M04), one change per asset per window:

| Stream | Modules | Focus |
|---|---|---|
| Demand | M07, M09, M13, M14 | Search and AI-answer visibility, content engine with runway, partners and marketplaces, capped paid bursts with kill rules |
| Conversion | M06, M04, M15 | Page and offer experiments with read-backs |
| Retention and proof | M10, M11, M12 | Lifecycle flows within caps, review rate, repeat purchase |
| Economics | M16, M17 | Monthly cost watch against outcomes, the first full business review |
| Record | M01, M02, M03, M05, M18 | Walk tests monthly, registry reconciled weekly, claims kept current |

P2 is complete per [P2.md](P2.md), including at least one `LOCAL-PROVEN` or `LOCAL-REJECTED` result.

## P3 — Advanced mechanisms
Enter only by [P3.md](P3.md): P2 held for 8 weeks. Then one mechanism at a time, each an experiment with a budget and a keep-or-remove rule fixed in advance. Candidates by module: M01 generated status views and mission authorizations; M02 automated release path; M03 server-side and modelled attribution; M07 AI-answer measurement panel; M09 content autopilot; M10 assisted replies; M12 obligations automation; M18 scheduled AI work, multi-agent roles for a measured bottleneck, deep research loop, procedure-to-skill.

## Totals in this version
334 labelled rules; P1 criteria 118, P2 criteria 91, P3 criteria 46 across the 18 modules (counted from the modules at release 1.0.0).
