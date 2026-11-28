# Adapters: site

> **Optional and replaceable.** Growth OS modules (M06, M07 and others) state capabilities, never products. This file shows how common site platforms deliver each capability. Use it as a starting point, not a requirement. If the business uses a platform not listed, find the platform's equivalent feature in its own documentation and add a `[LOCAL-…]` note to the instance's `knowledge/systems-map.md`.
>
> **Provenance.** Every statement in the tables below is `[EXT]`: recommended outside practice that was not tested in the source business. Each platform's primary source is in the Sources table. **Verify by: 2027-05-31.** Platforms change menus and limits often; before relying on a row, open the source, confirm it is current and note the check date in the instance.
>
> Mapping is by capability, so the receiving AI can ask: "which platform does the business use, and how does it do capability X?" Where a cell says "needs custom code", the capability is possible but not a built-in setting; weigh the effort with M16 before building.

## Capability map
Cell content: `native` = a built-in setting or feature; `app` = a platform app or plugin (a tool value test applies if paid); `code` = custom code or theme edit; `n/a` = not offered or not applicable. Cells name the mechanism, not exact menu paths, because those change.

| Capability (Growth OS) | Shopify | WooCommerce | Wix | Squarespace | Webflow | Static / Astro / Next | No website |
|---|---|---|---|---|---|---|---|
| `[EXT]` Add structured data (Product, Organization, LocalBusiness) generated from the truth files | native product markup in most themes; extend in theme code or an app | native basic Product markup; extend via plugin or code | native on product pages; custom markup field in page settings | native on products; code injection for more | custom code in page or site settings | code: generate JSON-LD from the catalog data at build time | n/a (use directory and marketplace profiles) |
| `[EXT]` Edit titles, descriptions, canonical URLs and robots per page | native fields | native fields or an SEO plugin | native SEO panel | native SEO fields | native fields | code: front matter and layout | n/a |
| `[EXT]` Keep preview and staging copies out of search and out of analytics | check platform's password protection and staging options; do not assume | host-level staging with noindex and tags disabled | no separate staging in most plans: use unpublished pages or a duplicate site with noindex | use a password-protected or unpublished site for drafts | staging domain with noindex by default; confirm | code: environment variable gates `noindex` and tag injection (see RI03) | n/a |
| `[EXT]` Place a consent banner or disclosure matching the tags that run | app or native privacy settings; match to the tag list | plugin; match to the tag list | native cookie banner tool | native cookie banner tool | custom code or a consent app | code or a consent script | n/a |
| `[EXT]` Honest contact or order form (server-issued confirmation; keep data on failure) | native checkout and contact form; test failure path | native checkout; form plugin or code | native forms; test the confirmation path | native form blocks; check where submissions go | native forms; test notifications and failure | code: a form endpoint that returns an ID; test it | phone or messaging link only |
| `[EXT]` Fire a conversion event (purchase, lead) with a unique transaction ID | native pixel and analytics integrations, plus checkout extensibility | plugin or code on order-received and via server hooks | native marketing integrations; custom code on higher plans | native analytics and code injection | code embed on thank-you or form-success | code: dataLayer push or server call on the confirmation | n/a |
| `[EXT]` Fire a purchase event server-side | platform webhooks to a server endpoint, or the platform's server-side pixel feature | order webhooks or plugin | webhooks and Velo backend where available | limited: webhooks via commerce APIs; confirm plan | webhooks (Ecommerce) to your own endpoint | code: handler on the order webhook | n/a |
| `[EXT]` Store first-touch source on the order or customer | note attributes or order tags set from cookie by theme code; or app | order meta from cookie via plugin or code | custom fields or Velo; confirm | limited: hidden form fields on enquiry forms | custom attributes in forms or CMS; code | code: persist UTM in a first-party cookie, pass to the order | ask "how did you hear of us?" and record it |
| `[EXT]` Add tracked links and UTM parameters on outbound content | link to any page with parameters; check that redirects keep them | same | same | same | same | same | use per-channel links or a booking-code question |
| `[EXT]` Export orders and customers (for read-backs, not screenshots) | native CSV export and Admin API | native CSV export and REST API | native export and APIs | native export of orders and customers | native CSV for ecommerce orders and CMS | the source database or the processor's export | spreadsheet kept by hand, or the payment processor's export |
| `[EXT]` Redirect map and URL changes on migration | native URL redirects | redirect plugin or server rules | native redirect manager | native URL mappings | native 301 redirects | host config or framework redirects | n/a |
| `[EXT]` Performance and accessibility checks (images, fonts, scripts, alt text) | theme and app audit; native image handling | caching and image plugins; theme audit | native image handling; limited control | native image handling; limited control | native control; check fonts and scripts | code: full control; run Lighthouse in CI | n/a |
| `[EXT]` Publish a policy page (shipping, returns, privacy) matching the truth file | native policy pages | native pages | native pages | native pages | CMS pages | code: markdown page | state policies in listings and messages |

## No-website path
A business with no website can still run Growth OS. Use: marketplace or social shop listings (`adapters/marketplaces/`), a business profile (M08 if there is a location or service area), messaging (`adapters/messaging/`), a booking or payment link, and a one-page site later when demand supports it. Record the choice and its reason as a decision row. Measure with tagged links, a "how did you hear of us" question and exports from each platform. `[EXT]`

## Sources
| Platform or standard | Primary source |
|---|---|
| Shopify | https://shopify.dev/docs and https://help.shopify.com |
| WooCommerce | https://woocommerce.com/documentation/ |
| Wix | https://support.wix.com |
| Squarespace | https://support.squarespace.com |
| Webflow | https://help.webflow.com |
| Astro | https://docs.astro.build |
| Next.js | https://nextjs.org/docs |
| Structured data (Google Search Central) | https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data |
| Schema.org vocabulary | https://schema.org |

**Verify by: 2027-05-31.** If a URL no longer resolves, search the publisher's documentation site for the document title and update this file in the instance and, through a framework change, here.
