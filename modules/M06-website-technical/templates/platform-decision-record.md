# Platform decision record (template)

Instance location: `projects/<id>-site/platform-decision.md`. Founder approves; DEC id in the header.

```
---
decided_on: YYYY-MM-DD
decision: DEC-____
path: no-website | hosted-platform | custom-code
review_on: YYYY-MM-DD
---
```

## 1. Context
- Business model, stage, main constraint (from D4):
- What exists today (site, store, tools, forms, domain registrar, DNS host):
- What the founder wants from the site in one sentence:
- Budget ceiling per month and founder hours per week available (founder-stated; "unknown" if not given):

## 2. Capability checklist (score each option: yes / partly / no / unknown)
| Capability | Option A: keep current | Option B: hosted platform | Option C: custom code | Option D: no website |
|---|---|---|---|---|
| Edit title and description per page | | | | n/a |
| Add valid structured data (Product, Offer, Organization, BreadcrumbList) | | | | n/a |
| Control robots and sitemap | | | | n/a |
| Unindexed staging or preview | | | | n/a |
| Set 301 redirects | | | | n/a |
| Export products, orders and customers | | | | marketplace export |
| Generate a product feed from the catalog | | | | |
| Consent tool with regional defaults | | | | n/a |
| Form with a destination record id | | | | message inbox |
| Event hooks for analytics (M03) | | | | |
| Accessibility of templates (WCAG 2.2 AA) | | | | |
| Checkout and payment suitable for the model | | | | |
| Tax, shipping and returns handling for target regions | | | | |
| Team can maintain without the AI | | | | |

## 3. Options
| Option | Monthly cost | One-off cost | Founder effort | Risks | What is kept from today |
|---|---|---|---|---|---|

## 4. Decision
- Chosen path and option:
- Why (reference capability rows):
- Rejected options and why:
- Gaps and workarounds (capability marked "no" or "unknown"):
- Exit plan: how to leave this platform (data export, redirects):
- Founder decision quote and DEC id:

## 5. Review
Review at the date in the header or on any trigger: a capability gap blocks a P1/P2 item, cost exceeds the ceiling, or a migration is proposed (then fill `migration-runbook.md`).
