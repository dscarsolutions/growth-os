# Business facts data file (template and shape)

This is the one source (M06-R12). Custom-code path: store it as a data file in the repository (JSON shown). Hosted path: keep it as a spreadsheet with the same columns and compare it monthly with the live pages. Everything below is generated from it: page copy blocks, structured data, the AI-answer summary file (M07-R01), footer, sitemap and feeds. It is built from the approved `knowledge/brand-entity.md`; never invent a field.

```json
{
  "schemaVersion": 1,
  "approvedBy": "DEC-0000",
  "organization": {
    "id": "https://example.com/#organization",
    "legalName": "",
    "name": "",
    "url": "https://example.com/",
    "logo": "https://example.com/logo.png",
    "description": "approved one-sentence description",
    "email": "help@example.com",
    "telephone": "+1-555-0100",
    "showAddress": false,
    "address": null,
    "sameAs": [],
    "areaServed": [],
    "shipsTo": ["US"],
    "languages": ["en"]
  },
  "policies": {
    "returns": { "windowDays": 30, "condition": "", "returnShippingPaidBy": "", "refundMethod": "", "url": "/returns/" },
    "shipping": { "handlingDays": 3, "regions": ["US"], "url": "/shipping/" }
  },
  "pages": [
    { "path": "/", "type": "home", "title": "", "description": "", "intent": "" }
  ],
  "products": [
    {
      "id": "",
      "title": "",
      "description": "",
      "brand": "",
      "category": "",
      "url": "/products/slug/",
      "images": [],
      "gtin": null,
      "mpn": null,
      "fibreContent": "approved wording only",
      "origin": "approved wording only",
      "care": "approved wording only",
      "variants": [
        { "sku": "", "size": "", "color": "", "price": 0, "currency": "USD", "availability": "InStock" }
      ]
    }
  ],
  "neverEmit": ["aggregateRating", "review", "address (if showAddress is false)", "credentials without document"]
}
```

## Generation map
| Output | Fields used | Test (RI01, RI02) |
|---|---|---|
| Organization structured data | organization.* | parses; no `neverEmit` property |
| Product and Offer structured data | products[].*, policies.* | price and availability equal the feed |
| Footer and contact page | organization.email, telephone, policies urls | equal to truth file |
| AI-answer summary file | organization.description, key pages, policies | no claim outside the register |
| Sitemap | pages[] with indexable true | URL count equals indexable pages |
| Product feed | products[].variants[] | diagnostics 0 errors |

## Rename rule
A rename of any page title, product title or organization name changes several outputs at once. After any rename, read the built output (or live pages) for every surface in the map and record the check in the release checklist.
