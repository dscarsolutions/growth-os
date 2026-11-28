# Adapters: analytics

> **Optional and replaceable.** Module M03 states measurement capabilities, never products. This file shows how common analytics options deliver each capability. Pick the lightest option that answers the business's decisions; paid analytics tools need a tool value test (M16).
>
> **Provenance.** Every statement below is `[EXT]`: outside practice, not tested in the source business. Primary sources are in the Sources table. **Verify by: 2027-05-31.** Confirm each row against the source before relying on it. Consent and privacy law decide what you may collect; follow the decision record in `knowledge/measurement-plan.md` and `adapters/site/`.

## Capability map
| Capability (Growth OS) | GA4 | Plausible / Fathom (privacy-first) | Platform analytics (store, social, marketplace) | Server-side options |
|---|---|---|---|---|
| `[EXT]` Count visits and sources by tagged link | native: campaign parameters feed source and medium reports | native: UTM parameters in the sources report | native but limited: each platform reports its own traffic only | n/a (collection is on your server) |
| `[EXT]` Record a purchase or lead event with a unique transaction ID | native: purchase and generate_lead events; transaction_id deduplicates | custom goals or events; revenue property optional | native order reports (the store is the system of record) | send the event from your order handler |
| `[EXT]` Fire the event server-side (survives blockers and redirects) | native: Measurement Protocol for GA4 (needs a client or session ID from the browser event) | events API for server calls | n/a | your server or a server container posts to each destination |
| `[EXT]` Verify events work before trusting numbers | native: DebugView and Realtime | live dashboard shows events; test with your own visit | check the platform's order and event logs | test endpoint or logs; compare counts with orders |
| `[EXT]` Store first-touch source and join it to the sale | export to a warehouse or read via API; first-touch is a modelling choice, not a default | not designed to join sales to a person; record source on the order or customer instead | order tags and notes where offered | store source in your own database with the order |
| `[EXT]` Report unknown-source share | native: unassigned or direct share in acquisition reports | native: direct and none share | compute from orders with no recorded source | compute from your own table |
| `[EXT]` Respect consent by region | native: consent mode settings | cookieless by design in the product's own description; confirm the current wording | follow platform's settings | consent decides what the server may forward |
| `[EXT]` Export raw numbers (not screenshots) | native: reports export, Data API, optional BigQuery export | native CSV export and Stats API | native CSV or API on most platforms | your own tables |
| `[EXT]` Cost | free tier plus paid options (confirm current terms) | paid subscription (confirm current pricing) | included in the platform | hosting or tool cost plus build time |

## Choosing
| Situation | Suggested route (still subject to a value test) |
|---|---|
| Store or local service with few decisions to make | the platform's own analytics plus one privacy-first web counter, plus orders exported weekly |
| Ads running or planned | server-side or platform-recommended event forwarding verified in each platform's debug view first (M14 gate) |
| Heavy custom reporting | GA4 export or a warehouse; only after P1 passes |
| Marketplace-only business | the marketplace's reports exported weekly; add tagged links for off-platform traffic |

## What to verify (P1 criterion)
1. A tagged link leads to a test order or lead.
2. The order or lead record holds the source without manual typing.
3. The conversion event shows in the platform's debug view with one transaction ID and no duplicate.
4. The counts in the analytics tool match the order system within a stated tolerance; write the tolerance and the result in `knowledge/measurement-plan.md`.

## Sources
| Platform | Primary source |
|---|---|
| GA4 help | https://support.google.com/analytics |
| GA4 Measurement Protocol | https://developers.google.com/analytics/devguides/collection/protocol/ga4 |
| GA4 DebugView | https://support.google.com/analytics/answer/7201382 |
| Plausible | https://plausible.io/docs |
| Plausible Events API | https://plausible.io/docs/events-api |
| Fathom | https://usefathom.com/docs |
| Meta Conversions API | https://developers.facebook.com/docs/marketing-api/conversions-api |
| Google Tag Manager server-side | https://developers.google.com/tag-platform/tag-manager/server-side |

**Verify by: 2027-05-31.** For store, social and marketplace analytics, use the platform's own help centre (see the other adapter READMEs).
