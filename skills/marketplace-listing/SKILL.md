---
name: marketplace-listing
description: Use to create or edit a marketplace listing. Applies a truth gate to every field, one listing per searched item, and a measured trial before scaling. The source test produced no sales.
module: M13
label: D-IMPLEMENTED
---
# Marketplace listing

## When to use
- Listing a product or service on a third-party marketplace (general, handmade, apparel, app store or similar).

## Inputs
- The product truth file `knowledge/offer-and-catalog-truth.md` (materials, sizes, stock, price, shipping, returns).
- Claims file; marketplace policy pages (`adapters/marketplaces/README.md`).
- Search evidence: what buyers type for this item.

## Steps
1. Write the change brief for the listing: metric (views, orders), baseline, window, pass rule. **Why:** the source test built listings that produced 0 sales; without a pass rule they stay forever.
2. Run the truth gate: every field (title, description, size, material, colour, condition, price, shipping time, returns) must match the truth file. If it does not, the listing waits. **Why:** wrong listings cause returns and policy strikes.
3. Make one listing per item searched, with the buyer's search words in the title as natural text and no keyword stuffing. **Why:** duplicates compete with themselves and can violate policy.
4. Use only your own photos or those you hold rights to; show the real item. **Why:** rights and honesty.
5. Set price using `skills/price-verification/SKILL.md` and the pricing method. **Why:** marketplace fees change the margin.
6. Check marketplace rules for prohibited claims and terms, then claims-check and cold-read. **Why:** policy breaches can lock the account.
7. Do not publish without founder approval; auto-listing tools go into the automation registry. **Why:** unexplained changes to live listings are an authority failure.
8. After publishing live-check, then read back at the window end and compare with other channels. **Why:** this decides whether to continue.

## Pitfalls
- Source business (a local mobile service business, 2026): listings were made with the truth gate and one listing per searched item and still produced 0 sales; effort should be tied to a measured demand test.
- Tool-side AI that edits titles or descriptions on its own.
- Inventory not synced; overselling.
- Shipping and returns terms missing.

## Checks before done or sending
- [ ] Brief with pass rule.
- [ ] Every field matches the truth file.
- [ ] One listing per searched item.
- [ ] Rights for images confirmed.
- [ ] Approval and live check recorded.

## Scope limits
- Draft and prepare. Publishing, price changes and account settings need approval.

## Output
Listing draft plus a truth-gate table (field, truth source, match y/n), and the brief.
