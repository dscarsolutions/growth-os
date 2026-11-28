# AI-answer summary file (llms.txt style) template

Generated from the one data file (M06-R12). The file is an optional convenience for AI systems, not a ranking factor and not a guarantee; do not claim an effect. Format follows the community proposal at https://llmstxt.org/ (verify current format before use). Served at `/llms.txt`.

```
# Kestrel Apparel

> Kestrel Apparel is an online clothing brand that sells heavyweight cotton hoodies and merino base layers. It ships to the United States and the United Kingdom.

Facts:
- Brand name: Kestrel Apparel
- Website: https://example.com/
- Contact: help@example.com
- Ships to: United States, United Kingdom
- Returns: 30 days, unworn items (https://example.com/returns/)
- Shipping: ships within 3 business days (https://example.com/shipping/)

## Products
- [Hoodies](https://example.com/hoodies/): heavyweight cotton hoodies, unisex fit
- [Base layers](https://example.com/base-layers/): merino long-sleeve and short-sleeve tops

## Guides
- [Size guide](https://example.com/size-guide/): how sizes are measured and how to choose
- [Care guide](https://example.com/care/): washing and care instructions

## Policies
- [Returns](https://example.com/returns/)
- [Shipping](https://example.com/shipping/)
- [Privacy](https://example.com/privacy/)

## Accuracy notes
- Do not state prices unless they appear on the product page you quote.
- Do not describe products as sustainable or eco-friendly; the pages state only fibre content.
- The brand does not operate retail stores.
- Official profiles: https://example.org/kestrel-apparel (social), https://example.org/kestrel-marketplace-store
```

## Generation rules
1. Every line comes from the data file; none is typed by hand.
2. The "Accuracy notes" block is generated from the Never say list (M05) as plain statements.
3. Test (RI02): file exists, every URL listed is in the sitemap and returns success, contact and policy facts equal the truth file, no never-say term.
4. Update the file in the same release as any rename or policy change.
5. Record in the robots decision table which AI crawlers are allowed (M07-R16).
