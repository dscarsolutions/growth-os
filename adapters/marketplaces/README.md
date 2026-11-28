# Adapters: marketplaces

> **Optional and replaceable.** Module M13 states marketplace and directory capabilities, never products. A marketplace is a channel with its own rules, fees and data limits. Use it only where the buyer already searches, and only after the unit economics (M16) hold after fees.
>
> **Provenance.** Every statement below is `[EXT]`: outside practice, not tested in the source business. Primary sources are in the Sources table. **Verify by: 2027-05-31.** Marketplace policies change often and accounts can be suspended for violations; read the current seller policy for the category before listing, and keep claims inside `knowledge/claims.md`.

## Capability map
| Capability (Growth OS) | Amazon | eBay | Etsy | TikTok Shop | Depop / Poshmark-type resale | Local directories and profiles |
|---|---|---|---|---|---|---|
| `[EXT]` Create a listing from the catalog truth file | seller account and catalog tools; category approval may apply | listing tools and bulk upload | listing tools; items must meet the handmade, vintage or supplies rules as Etsy defines them | seller centre listing tools | in-app listing, one item at a time | business profile creation and claim flow |
| `[EXT]` Keep price, stock and policies equal to the truth file | feed or API; manual check each week | listing editor and API | shop manager and API | seller centre | manual check | n/a (no prices) or menu and service fields |
| `[EXT]` Export orders for reconciliation | order reports and API | order reports and API | shop data download and API | seller centre order export | sales history screens (weakest evidence; save a dated export or screenshot) | n/a |
| `[EXT]` Customer messaging inside the platform | platform messaging only; keep within its communication rules | platform messaging | platform conversations | platform messaging | in-app chat | profile messaging where offered |
| `[EXT]` Reviews and ratings | platform-controlled; do not solicit in ways the policy forbids | platform feedback system | platform reviews | platform reviews | platform ratings | platform reviews |
| `[EXT]` Sponsored placement | sponsored ads (see `adapters/ads/README.md`) | promoted listings | Etsy ads | shop ads and creator tools | in-app promotion tools where offered | paid profile upgrades, where offered |
| `[EXT]` Capture source for off-platform traffic | n/a: the platform reports its own orders; tag links you place elsewhere | same | same | same | same | tagged website link on the profile |
| `[EXT]` Policy and fee check before listing | fee schedule and restricted categories | fee schedule and prohibited items | fee schedule and seller policy | fee schedule and prohibited items | fee schedule and rules | directory terms; no fake listings, no keyword-stuffed names |
| `[EXT]` Name, address, phone consistency | n/a | n/a | n/a | n/a | n/a | listings match `knowledge/brand-entity.md` exactly |
| `[EXT]` Auto-listing, auto-repricing and auto-reply features | disable or register each one (`knowledge/automation-registry.md`) | same | same | same | same | same |

## Growth OS rules for marketplaces
- Register every feature that lists, reprices, replies or spends in the automation registry before turning it on.
- Do not send customers to payment or contact outside the platform where its policy forbids it.
- Fees and returns can erase margin: compute contribution per order after fees (M16) before scaling.
- Record each marketplace account, owner and backup admin in `knowledge/systems-map.md`.

## Sources
| Platform | Primary source |
|---|---|
| Amazon Seller Central help and policies | Amazon Seller Central Help (inside your seller account) and https://developer-docs.amazon.com/sp-api for the API |
| eBay seller help and policies | https://www.ebay.com/help (seller section) and https://developer.ebay.com |
| Etsy | https://www.etsy.com/seller-handbook and https://developers.etsy.com/documentation |
| TikTok Shop | TikTok Shop Academy and Seller Center help (inside your seller account) |
| Depop / Poshmark-type resale | each app's Help Centre and seller policies |
| Google Business Profile | https://support.google.com/business |
| Bing Places | https://www.bingplaces.com |

**Verify by: 2027-05-31.**
