# Modules

18 modules carry the complete method. Each folder holds `MODULE.md` (the method), `checklists/P1.md`–`P3.md` (manual acceptance checks), `templates/`, `prompts/` and `examples/`.

| Module | Applies to |
|---|---|
| [M01 Operating record and governance](M01-operating-record/MODULE.md) | All |
| [M02 Verification and quality system](M02-verification-quality/MODULE.md) | All |
| [M03 Measurement and attribution](M03-measurement-attribution/MODULE.md) | All |
| [M04 Change management and experiments](M04-change-management-experiments/MODULE.md) | All |
| [M05 Truth, claims, consent and compliance](M05-truth-claims-compliance/MODULE.md) | All |
| [M06 Website and technical foundation](M06-website-technical/MODULE.md) | Businesses with a site or store (no-website path inside) |
| [M07 Search, entity and AI-answer visibility](M07-search-entity-ai-visibility/MODULE.md) | All with an online presence |
| [M08 Local presence](M08-local-presence/MODULE.md) | Conditional: physical location or service area |
| [M09 Content and social media](M09-content-social/MODULE.md) | All |
| [M10 Messaging, DMs and customer response](M10-messaging-customer-response/MODULE.md) | All |
| [M11 Reviews, reputation and proof](M11-reviews-reputation/MODULE.md) | All with customers |
| [M12 Lead and customer management](M12-leads-customers/MODULE.md) | All (leads for lead-based models; customers and orders for all) |
| [M13 Outreach, partnerships and marketplaces](M13-outreach-partnerships-marketplaces/MODULE.md) | Conditional by model |
| [M14 Paid acquisition](M14-paid-acquisition/MODULE.md) | All, gated on verified conversions |
| [M15 Offer, product and positioning](M15-offer-product-positioning/MODULE.md) | All |
| [M16 Pricing, unit economics, tools and cost](M16-pricing-economics-tools-cost/MODULE.md) | All |
| [M17 Business review and competitive intelligence](M17-business-review-competitive-intel/MODULE.md) | All |
| [M18 Automation, AI workforce and safety](M18-automation-ai-workforce-safety/MODULE.md) | All (advanced parts at P3) |

Which modules are on, and at which level, is decided per business at discovery phase D5 (`discovery/activation-matrix.md`).

## Format every module follows (checked by `tools/framework-check.mjs`)

`MODULE.md` has these sections, in order: 1 Purpose · 2 When it applies · 3 Rules · 4 Procedure · 5 Templates and prompts · 6 Reference implementations · 7 Worked example · 8 Failure modes and anti-patterns · 9 Metrics · 10 Done criteria (P1, P2, P3) · 11 Dependencies, cost and effort · 12 Adapters · 13 Review date.

A rule:
```
### M03-R07 — Short rule title
`[D-PROVEN]` The rule as an instruction to the AI.
- **Why:** the reasoning.
- **Evidence:** Source business (a local mobile service business, 2026): anonymised aggregate result.
```
`[D-REJECTED]` rules add **Do instead:**. `[EXT]` rules carry **Source:** and **Verify by:** instead of Evidence. `[HYP]` rules carry **Test it:**.

A done criterion:
```
- [ ] **M03-P1-01** Objective, checkable criterion. *Evidence:* evidence type
```
