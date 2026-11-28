# Adapters: ads

> **Optional and replaceable.** Module M14 states paid-acquisition capabilities, never products. No ad spend may start until conversion tracking has passed the P1 closed-loop check and the founder has approved a budget (authority matrix). This file shows how common ad platforms deliver each capability.
>
> **Provenance.** Every statement below is `[EXT]`: outside practice, not tested in the source business. Primary sources are in the Sources table. **Verify by: 2027-05-31.** Ad platform policies and interfaces change often. Confirm each row, and the platform's advertising policies for the business's category, before launching.

## Capability map
| Capability (Growth OS) | Meta (Facebook, Instagram) | Google Ads | TikTok Ads | Microsoft Advertising | Marketplace ads (Amazon, eBay, Etsy, TikTok Shop) |
|---|---|---|---|---|---|
| `[EXT]` Install conversion tracking | native: Meta pixel in the browser | native: Google tag and conversion actions | native: TikTok pixel | native: UET tag and conversion goals | on-platform: sales attribution is automatic inside the marketplace |
| `[EXT]` Send the conversion server-side and deduplicate with the browser event | native: Conversions API; share an event ID with the pixel | native: enhanced conversions; offline or server-side import | native: Events API | native: offline conversion import; confirm current options | n/a: the marketplace records the order |
| `[EXT]` Verify events before spending | Events Manager test events | tag diagnostics and conversion status | Events Manager test events | UET tag helper and conversion status | check the ads console report against orders |
| `[EXT]` Import customer lists or audiences | native: custom audiences (consent and lawful basis apply) | native: customer match (policy limits apply) | native: custom audiences | native: customer lists | limited or n/a |
| `[EXT]` Exclude existing customers and set a spend cap | daily or lifetime budget and exclusions | budgets and audience exclusions | budgets and exclusions | budgets and exclusions | per-campaign daily budget |
| `[EXT]` Track source with parameters on ad links | URL parameters on every ad | auto-tagging plus manual parameters (check how they interact with the analytics tool) | URL parameters on every ad | URL parameters; auto-tagging option | n/a inside the marketplace; tag off-platform links |
| `[EXT]` Export spend and results | native: reports export and Marketing API | native: reports and Google Ads API | native: reports and Marketing API | native: reports and API | native: campaign reports download |
| `[EXT]` Review ads for policy before approval | ad policy centre; category rules (apparel, health, finance, housing, employment and others have extra rules) | advertising policies; restricted categories | advertising policies | advertising policies | marketplace sponsored-ad rules |
| `[EXT]` Spend only with a rule that stops losses | rules and caps on campaigns | automated rules and budget caps | automated rules and budget caps | automated rules | budget caps and negative keywords |

## Gate before any spend (Growth OS rules, not platform rules)
1. P1 criterion 1 passed: one tagged order or lead traced end to end; events verified in the platform's debug view.
2. A change brief with metric, baseline, window, pass and fail rule, and a spend cap (M04).
3. Founder approval of budget and end date, recorded as a permission row (default 14 days).
4. The ad account and any auto-optimization setting is in `knowledge/automation-registry.md` with an off switch.
5. Weekly review reconciles spend against the platform export.

## Sources
| Platform | Primary source |
|---|---|
| Meta Business Help | https://www.facebook.com/business/help |
| Meta Conversions API | https://developers.facebook.com/docs/marketing-api/conversions-api |
| Google Ads Help | https://support.google.com/google-ads |
| Google Ads policies | https://support.google.com/adspolicy |
| TikTok Ads Help | https://ads.tiktok.com/help |
| TikTok Events API | https://business-api.tiktok.com/portal/docs |
| Microsoft Advertising Help | https://help.ads.microsoft.com |
| Marketplace ads | each marketplace's seller help centre (see `adapters/marketplaces/README.md`) |

**Verify by: 2027-05-31.**
