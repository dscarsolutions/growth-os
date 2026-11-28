# Product data fields (template, apparel-first, adaptable)

One row per variant in the catalog source. The same fields feed the page, structured data and the feed (M06-R12, R16, R18). Confirm the current required and recommended attributes against the Merchant Center product data specification before launch (M06-R18 source).

| Field | Required for | Rule | Example (synthetic) |
|---|---|---|---|
| id (sku) | page, feed | unique, stable, never reused | KA-HOOD-GRY-M |
| item_group_id | feed (variants) | same for all sizes and colours of one product | KA-HOOD |
| title | page, feed | shopper's words: type + key attribute + gender or fit; no promo text | Heavyweight cotton hoodie, grey, unisex |
| description | page, feed | facts only; fibre, fit, care; no unapproved claims | |
| link | feed | canonical product URL | https://example.com/products/heavyweight-hoodie/ |
| image_link | feed, page | clear product image; no overlays or watermarks | |
| additional_image_link | feed | more angles, on-model | |
| price, currency | feed, page, Offer | equals checkout; sale price only with a real basis (M05-R13) | 69.00 USD |
| availability | feed, page, Offer | InStock / OutOfStock / PreOrder / BackOrder; update on every stock change | InStock |
| brand | feed, Product | brand name from the truth file | Kestrel Apparel |
| gtin or mpn | feed | use real identifiers if they exist; do not invent | not assigned |
| condition | feed | new | new |
| color | apparel feed | one value per variant | grey |
| size, size_system, size_type | apparel feed | as sold | M, US, regular |
| gender, age_group | apparel feed | as designed | unisex, adult |
| material / fibre wording | page | exactly the approved wording | 80% cotton, 20% recycled polyester |
| origin wording | page | exactly the approved wording | Made in Portugal |
| care | page | approved wording | Machine wash cold |
| shipping and return settings | feed, Offer | equals the policy pages | |
| weight | shipping | for rate calculation | |
| cost of goods and landed cost | NOT public | kept in `knowledge/pricing` (M16), never in the feed | |

## Weekly check (stores)
1. Pull feed diagnostics; list item-level errors.
2. Compare 3 random products across page, structured data, feed and checkout: price, availability, title, image.
3. Record result in the release checklist or the weekly review.
