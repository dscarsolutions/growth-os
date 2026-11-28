# M16 — Pricing, unit economics, tools and cost

> **Applies to:** all models · **Default levels:** P1 (pricing method file; every paid tool has a value test), P2 (monthly cost-versus-outcome report), P3 (per-SKU or per-service contribution margin tracked) · **Depends on:** M01, M02, M03, M04, M05 · **Framework version:** 1.0.0

## 1. Purpose

Keep every price set by the founder and backed by real costs, and keep every paid tool, subscription and AI plan accountable for a business result. The module stops: prices the AI invented or computed unchecked; margins that disappear once all costs are counted; tools that renew without proof of value; and AI or build spending that grows with no working result.

## 2. When it applies

Always. Parts differ by model:

| Model | Pricing part | Cost part |
|---|---|---|
| E-commerce, clothing | Landed cost per unit, margin floor per SKU, discount rules, payment fees, returns allowance | App and tool stack, ad spend (M14), AI plan |
| Local or field service | Internal floor per hour including travel, parts markup on landed cost, minimum visit | Tools, vehicles, subscriptions, AI plan |
| B2B, professional service | Floor per day or project, scope-based quote, written assumptions | Tools, AI plan |
| SaaS or app | Plan pricing, cost to serve per customer, support and engineering hours | Hosting, vendors, AI usage, CI |
| Creator | Rate card, sponsorship floor | Tools |

Stage and constraint branches:
- **From zero:** write the pricing method before the first price is published. Costs may be estimates; label each estimate `hypothesis` and replace it with an actual after the first orders.
- **Existing:** audit the current prices against landed cost and the current tool list against value; start with the tools that cost the most.
- **Constraint: cash:** run the cost watch (R08) weekly; value tests (R06) with short windows.
- **Constraint: capacity or inventory:** compute contribution per scarce unit (M15-R02) before discounting.
- **Constraint: founder attention:** one value test at a time; one monthly report.

If the business sells nothing yet, still run the tool and AI-usage parts (R05 to R09).

## 3. Rules

### M16-R01 — The founder sets every price; the AI never publishes or quotes a price
`[D-IMPLEMENTED]` Only the founder sets prices, discounts and offers. The AI never quotes, publishes or changes a price, discount or fee. Internal reference numbers are not tariffs. Every public price or promotion traces to a decision row (`DEC-xxxx`) that quotes the founder and names the exact price list version.
- **Why:** Price is the highest-stakes outward claim. A wrong price creates a customer dispute or a loss.
- **Evidence:** Source business (a local mobile service business, 2026): agent-built quotes for unusual jobs were judged "not reliable enough to send", and the founder kept sole price authority. Built and used as a rule; no outcome measured.

### M16-R02 — Price from landed cost, floors and stable plans
`[D-IMPLEMENTED]` Write the pricing method in `knowledge/pricing-method.md` (`templates/pricing-method.md`). Compute cost on a landed basis: product or part cost plus tax where it is not recoverable, shipping, duty, packaging, payment fee and an allowance for returns. Set an internal floor for each SKU or service that covers the scarce resource (inventory capital, or hours including travel) and a minimum order or visit. Never quote until the plan is stable (the work or product is defined and costs are known); keep any contingency internal. Customer documents show plain item names and one clear total; they carry no speculative contingency lines. Keep internal costs and part numbers off customer documents.
- **Why:** Prices set from list cost or hours alone lose money once freight, fees and returns are added. A visible contingency line damages trust.
- **Evidence:** Source business (a local mobile service business, 2026): the method was written as floors, landed-cost markup bands and stable-plan rules. One job priced by hours earned about half the founder's internal floor, which prompted the floor; the founder rejected a speculative third-party contingency line on customer estimates. Built and used; no outcome measured.

### M16-R03 — The AI never computes final money in free text
`[D-IMPLEMENTED]` Compute prices, margins, totals and fees with a script or a spreadsheet formula that the founder can inspect, not with arithmetic written in prose. A second check recomputes from the source numbers (`skills/price-verification`). Show every input and its source. A number written by the AI without its inputs is invalid.
- **Why:** Language models make arithmetic and unit errors and can state them confidently.
- **Evidence:** Source business (a local mobile service business, 2026): proxy-based prices for an unusual job were stopped as not invoice-grade; a price-verification step was added. Built and used; no outcome measured.

### M16-R04 — Underpricing against the scarce resource is a real loss
`[D-OBSERVED]` Check every price against the contribution per unit of the scarce resource (M15-R02). Track real hours, landed costs and returns so that the floor is replaced by measured numbers. Where hours or costs are missing, write `not-measured` and a fix date.
- **Why:** A job or SKU can show revenue and lose money once the scarce resource is counted.
- **Evidence:** Source business (a local mobile service business, 2026): hours were recorded for only 2 of 178 jobs, and parts cost was missing on 6 of 21 invoices, so most per-job profit figures were estimates; one job earned about half the internal hourly floor.

### M16-R05 — Every tool and AI plan must earn its keep
`[D-IMPLEMENTED]` Give every paid tool, subscription and AI plan a stated business outcome, an owner, a renewal date and a downgrade default. Produce a value report with numbers before renewal. If the report cannot show the outcome, the default is to downgrade or cancel. Nothing is cancelled without the founder.
- **Why:** Subscriptions renew silently and cost more than they return.
- **Evidence:** Source business (a local mobile service business, 2026): the founder required that an upgraded AI plan be "put to work" and downgraded before the next bill otherwise; a value report with numbers was due before renewal. The rule was built; no value report was found in the record before the audit.

### M16-R06 — Tool value test: keep conditions before the trial, a flip rule after
`[D-OBSERVED]` Run a dated value test for each tool (`templates/tool-value-test.md`, `skills/tool-value-test`): (1) write 3 to 4 keep conditions before the trial starts, each measurable in the tool's window; (2) log a weekly value line of what the tool showed or enabled versus what free tools gave; (3) at the end, count conditions met; (4) if none or too few are met, the default is cancel, with what is lost, the free replacement, an export-before-cancel step and a flip rule (keep one more month only if named thresholds are hit in the last weekly reading).
- **Why:** After the result is known, people argue for keeping the tool. Conditions written first remove that.
- **Evidence:** Source business (a local mobile service business, 2026): a local SEO suite met 0 of 4 keep conditions in six weeks (map-grid average rank flat at about 20, profile views and interactions flat, reviews unchanged); organic gains were attributed to the site's own changes measured in search console, not to the suite.

### M16-R07 — Payment cost model: find the real cost driver, never trade checkout ease for small fees
`[D-IMPLEMENTED]` Model the total payment cost per sale across providers: processing fee, payout fee, instant-transfer fee, chargeback fee, currency fee, and payout timing. Label each number `verified` (provider's own page), `reported` or `estimate`. Set a switch threshold (a monthly volume or yearly saving below which you stay). Never adopt a cheaper option that adds friction to the customer's checkout.
- **Why:** The avoidable cost is often not the processor. The founder rejected a bank-transfer-first route for adding customer friction.
- **Evidence:** Source business (a local mobile service business, 2026): modelled about 15 providers; the finding was that the payout method, not the processor, drove the avoidable cost (paying for instant transfers out of habit); switching processors saved little. The change is parked; no outcome measured.

### M16-R08 — Subscription and cost watch; cancel replaced tools
`[D-IMPLEMENTED]` Keep one table of every subscription (`templates/cost-watch.md`): vendor, purpose, monthly cost, renewal date, owner, use, keep or cancel recommendation, evidence status. When a tool is replaced, cancel the old one the same week. Record a dated recurring-cost calendar and "what changed since the last review". Ask the founder for one statement export (merchant, date, amount only) to complete the table.
- **Why:** Costs are scattered and partly unknown; replaced tools keep billing.
- **Evidence:** Source business (a local mobile service business, 2026): a business review found the cuttable total small relative to one extra sale a month, while costs rose after the review (the AI plan doubled; build-pipeline spend grew); a replaced small subscription was still billing.

### M16-R09 — AI and build usage budgets: state expected usage first, stop when the result does not work
`[D-OBSERVED]` Before any effort that could use more than about 10% of the weekly AI allowance or a set build-pipeline cost, state the expected usage and the business result it buys (`templates/ai-usage-budget.md`). Set hard budgets with stop-at-limit and warn at 50% and 80%. After each step, stop if the founder-facing result does not work. For build pipelines: quick checks per push, the full suite once per batch, cancel superseded runs, and skip builds for documentation-only changes (`skills/ci-cost-control`).
- **Why:** Capacity spent on projects with no working result is the most expensive waste.
- **Evidence:** Source business (a local mobile service business, 2026): a build-pipeline budget was raised six times in ten days; about 40% of pipeline minutes in one period went to runs that a newer push cancelled; a voice project used about a quarter of a week's AI usage for a result the founder called "not even 10% working".

### M16-R10 — Price comparisons and sale prices must be truthful
`[EXT]` Show a "was" or "compare at" price only if it was a real price at which the item was offered for a reasonable period. Show all mandatory charges in the displayed price where the law requires. Do not advertise a discount you cannot document.
- **Why:** Fake "was" prices and hidden mandatory charges are deceptive pricing under consumer-protection rules. Documented real prior prices keep discounts defensible.
- **Source:** U.S. Federal Trade Commission, Guides Against Deceptive Pricing, 16 CFR Part 233 (https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233); for other regions, the national consumer-protection regulator's price-indication rules · **Verify by:** 2027-05-31

### M16-R11 — Take duty and landed-cost inputs from the official tariff schedule
`[EXT]` For imported goods, take duty rates from the official tariff schedule of the importing country for the exact classification, and confirm the current rules (including any threshold for duty-free small shipments) with the customs authority before pricing. Record the source and date beside each rate.
- **Why:** Duty is a real part of landed cost and rates depend on exact classification and current rules. Taking them from the official schedule avoids a margin that disappears at the border.
- **Source:** U.S. International Trade Commission, Harmonized Tariff Schedule (https://hts.usitc.gov/); the importing country's customs authority guidance · **Verify by:** 2027-05-31

### M16-R12 — Use the provider's published fee schedule as the verified source
`[EXT]` For every payment and platform fee in the cost model, copy the number from the provider's own current published fee page or contract and record the date; do not use a third-party blog as the verified source.
- **Why:** Third-party summaries of fees are often outdated or for other plans. The provider's own page or contract is the only source that matches what you will be charged.
- **Source:** Each payment provider's published pricing and fees page (publisher: the provider; open the page for your region and plan) · **Verify by:** 2027-05-31

## 4. Procedure

### Part A — Write the pricing method (`knowledge/pricing-method.md`)
1. Fill `templates/pricing-method.md`: price authority, the scarce resource, cost components, landed-cost formula, floors, discount rules, who may approve exceptions.
2. For each SKU or service, build a row in `templates/unit-economics-sheet.md` with inputs and sources. Mark each input `actual`, `supplier quote` or `hypothesis`.
3. Compute outputs with a script or a formula (R03). Keep the inputs and the formula file beside the result.
4. A second reviewer recomputes from the inputs (fresh context, `prompts/price-check-reviewer.md`).
5. Present the floors and a recommended range to the founder in a decision card (`skills/founder-decision-cards`). The founder sets the retail price (R01). Record the decision.
6. Apply the price list version to the store or documents. Verify the live price against the approved list (live-check).

### Part B — Quote or price a one-off job (services)
1. Check the plan is stable (work defined, costs known). If not, stop and ask.
2. Compute the internal floor: parts at landed cost plus hours including travel times the floor rate, never below the minimum visit.
3. Keep any worst-case contingency internal. Customer estimate: plain item names, one labour line, no hours, no part numbers.
4. Founder approves the number. The AI never sends a figure on its own.

### Part C — Tool value test
1. At purchase or at the next renewal, fill `templates/tool-value-test.md` (also `core/templates/tool-value-test.md`). Write the 3 to 4 keep conditions before looking at any result.
2. Set the dates: trial start, weekly value line days, decision date, renewal date.
3. Each week add one value line: what the tool showed or enabled, what a free tool gave, any metric moved.
4. At the decision date count conditions met. Apply the default (cancel) unless the flip rule triggers.
5. Before cancelling: export data, record what is lost and the replacement.
6. The founder decides; record the decision.

### Part D — Monthly cost watch
1. Update `templates/cost-watch.md`: each subscription, cost, renewal, use, status.
2. Compute total tool and AI spend and compare with outcomes (orders, leads, contribution) in `templates/monthly-cost-report.md`.
3. List renewals in the next 45 days with their value test status.
4. Cancel replaced tools (R08). Ask the founder only for cancellations.

### Part E — AI and build usage budget
1. Before a large effort, fill `templates/ai-usage-budget.md`: expected usage, result bought, stop rule.
2. Check the budget at 50% and 80%. At the limit, stop.
3. After the effort, write one line: result achieved or not, usage used.
4. Apply CI tiering and cancel superseded runs (R09).

### Part F — Per-SKU or per-service contribution (P3)
1. Join orders, costs and returns by SKU or service ID monthly.
2. Report contribution per unit and per unit of the scarce resource (M15-R02).
3. Send the bottom and top ten to the business review (M17).

## 5. Templates and prompts

Templates:
- [`templates/pricing-method.md`](templates/pricing-method.md)
- [`templates/unit-economics-sheet.md`](templates/unit-economics-sheet.md)
- [`templates/tool-value-test.md`](templates/tool-value-test.md)
- [`templates/cost-watch.md`](templates/cost-watch.md)
- [`templates/monthly-cost-report.md`](templates/monthly-cost-report.md)
- [`templates/ai-usage-budget.md`](templates/ai-usage-budget.md)

Prompts:
- [`prompts/price-check-reviewer.md`](prompts/price-check-reviewer.md)
- [`prompts/tool-value-report-writer.md`](prompts/tool-value-report-writer.md)

Skills: [`price-verification`](../../skills/price-verification/SKILL.md) · [`tool-value-test`](../../skills/tool-value-test/SKILL.md) · [`ci-cost-control`](../../skills/ci-cost-control/SKILL.md) · [`founder-decision-cards`](../../skills/founder-decision-cards/SKILL.md) · [`model-routing`](../../skills/model-routing/SKILL.md)

## 6. Reference implementations

- [RI11 — ledger lint and privacy guard](../../reference-implementations/RI11-ledger-lint-privacy-guard/SPEC.md): capability needed: every price decision row quotes the founder and the exact version; the guard stops internal costs from entering public files.
- [RI12 — safety gate for irreversible actions](../../reference-implementations/RI12-safety-gate-irreversible-actions/SPEC.md): capability needed: block price or payment changes without a matching approval.

## 7. Worked example

*Synthetic example.* Kestrel Apparel prices the linen shirt, then runs a value test on an email-and-reviews app.

1. **Landed cost (R02).** Product 9.40, freight 1.90, duty 1.10, packaging 0.70, payment fee 1.30 (at the founder's price), returns allowance 0.90 (7% of units returned, half resalable) = 15.30 per unit. Inputs marked `supplier quote` except the returns rate (`hypothesis`, replaced at 90 days).
2. **Floor.** Margin floor 55% of the retail price means retail price at least 34.00. The script prints inputs and output; the reviewer recomputes the same numbers.
3. **Founder decision.** The founder sets 39.00 and a launch discount floor of 34.00 (DEC-0030). The AI publishes nothing until the price list v1 hash is approved; after publishing, the live page is checked against v1.
4. **Value test (R06).** The app costs a monthly fee. Keep conditions written before the trial: (a) a welcome email flow produces at least 15 recorded orders in 6 weeks; (b) review requests reach a 4% review rate; (c) it replaces the old email tool so total tool cost does not rise; (d) unsubscribe rate stays under 0.5%.
5. **Result at week 6.** (a) 22 orders, met; (b) 1.8%, not met; (c) old tool not yet cancelled, not met; (d) 0.3%, met. 2 of 4 met. The decision rule said keep at 3 or more; flip rule: keep one more month only if (b) reaches 3.5% in the last weekly reading, and the old tool is cancelled within a week. The founder decides to keep one month with the flip rule; cancel the old tool (R08).

See [`examples/example-landed-cost-and-floor.md`](examples/example-landed-cost-and-floor.md) and [`examples/example-tool-value-test.md`](examples/example-tool-value-test.md).

## 8. Failure modes and anti-patterns

| Failure | Detect early | Fix |
|---|---|---|
| The AI quotes or edits a price | A price with no DEC row | Revert; R01 |
| Margin computed on product cost only | Unit sheet lacks freight, duty, fees or returns | R02 |
| Arithmetic written in prose | A total with no inputs or script | R03; recompute |
| Estimates presented as actuals | Inputs not marked | Mark each input; R04 |
| Tool renews with no value report | Renewal in 45 days with no test | R05, R06 |
| Keep conditions written after the result | Test file dated after the trial end | Restart the test with new conditions |
| Cheaper processor that adds checkout friction | Conversion at checkout falls | R07: revert |
| Replaced tool still billing | Statement shows both | R08 |
| Big AI or build effort with no stated budget | No budget note | R09: stop and write it |

## 9. Metrics

| Metric | How | How often | A result is |
|---|---|---|---|
| Landed cost and margin per SKU or floor per service | unit economics sheet from actuals | monthly | actual or `hypothesis` marked |
| Prices published without a DEC row | live price check vs approved list | weekly | 0 |
| Tools with a value test | cost watch table | monthly | 100% of paid tools |
| Total tool and AI spend vs outcomes | monthly cost report | monthly | reported with orders, leads and contribution |
| AI and build usage vs budget | usage page or export | per large effort and monthly | at or under the budget |
| Replaced tools still billing | statement vs table | monthly | 0 |

## 10. Done criteria

### P1
- [ ] **M16-P1-01** `knowledge/pricing-method.md` exists with price authority, scarce resource, landed-cost components and floors, approved by a decision row naming its content hash. *Evidence:* approval
- [ ] **M16-P1-02** Every price live on a public surface matches the approved price list version (live check of each price against the list), and each price traces to a DEC row. *Evidence:* live-check
- [ ] **M16-P1-03** Every paid tool and AI plan appears in the cost-watch table with an owner, renewal date and a value test file whose keep conditions are dated before the trial or renewal. *Evidence:* export
- [ ] **M16-P1-04** Unit-economics inputs are marked `actual`, `supplier quote` or `hypothesis`; none is unmarked. *Evidence:* file

### P2
- [ ] **M16-P2-01** A monthly cost-versus-outcome report exists for the last 2 months, each with total spend, spend per outcome and the renewals in the next 45 days. *Evidence:* export
- [ ] **M16-P2-02** At least one value test has reached its decision date with conditions counted, a decision row, and an export-before-cancel record if cancelled. *Evidence:* read-back
- [ ] **M16-P2-03** Every AI or build effort over the stated threshold in the last 30 days has a usage budget note and a result line. *Evidence:* file
- [ ] **M16-P2-04** The price check reviewer ran on every price change in the last 30 days and the reviewer is not the author. *Evidence:* review

### P3
- [ ] **M16-P3-01** Contribution margin per SKU or per service is reported monthly for the last 2 months from orders, costs and returns, with `not-measured` rows carrying fix dates. *Evidence:* export
- [ ] **M16-P3-02** A payment cost model exists with each number labelled verified, reported or estimate, and a switch threshold. *Evidence:* file

## 11. Dependencies, cost and effort

- Depends on M01 (decisions), M03 (orders and costs by source), M04 (price changes through briefs), M05 (claims and authority), M18 (usage and registry).
- Cash: none beyond the tools reviewed. Effort: pricing method about 3 hours with the founder; each value test about 1 hour at set-up and 15 minutes a week; monthly report about 1 hour.
- Tools: a spreadsheet or a small script; the instance files.

## 12. Adapters

See [`../../adapters/site/README.md`](../../adapters/site/README.md) for how price lists map to a store and [`../../adapters/analytics/README.md`](../../adapters/analytics/README.md) for outcome exports used in the monthly report.

## 13. Review date

Re-verify every `[EXT]` rule by **2027-05-31**: FTC pricing guides, tariff schedule and customs rules, and each payment provider's fee page.
