# Worked example: Ledgerline runs its first AI-answer panel

*Synthetic example.* Ledgerline is a B2B SaaS company (invoice reconciliation software for small finance teams). It has a site, a pricing page and a docs site. Domain `example.com`, contact `sales@example.com`. The founder asked: "Are AI assistants recommending us?"

## 1. Setup
Prompt list (v1, 10 prompts), for example:
1. What is Ledgerline?
2. Best invoice reconciliation software for a small finance team
3. Ledgerline vs <competitor A>
4. Software to match bank transactions to invoices automatically
5. Does Ledgerline integrate with <accounting package>?
6. Ledgerline pricing
Engines: two chat assistants, one answer engine with citations, one search engine AI feature; all signed out, new session per prompt, US location.

## 2. First run (40 answers)
| Metric | Result |
|---|---|
| Runs completed / planned | 40 / 40 (one engine refused two prompts: recorded `not-measured` for those rows, 38 measured) |
| Brand mentioned | 9 of 38 |
| Mentioned with accuracy 4 or 5 | 4 of 38 |
| Wrong facts found | 5 |

Wrong facts (exact words, truth, likely source):
- "Ledgerline is a payroll tool" (accuracy 0: a different entity). Likely source: a directory listing categorised under payroll.
- "Pricing starts at a free plan" (wrong: no free plan; truth file says 14-day trial). Likely source: an old comparison blog post and a review-site profile.
- "Integrates with <accounting package>" (answer says yes; truth: integration is on the roadmap, not live). Likely source: the company's own roadmap page, which reads like a feature page.

## 3. Actions (owner and module)
1. Directory category fixed through the listing owner (M08/M07, entity audit).
2. Review-site profile updated to the 14-day trial wording (M13, with the claims register row CLAIM-004: "14-day free trial, no card required").
3. The roadmap page gets a clear "Planned, not available" heading, and the integration page structured data and summary file state "planned" (M06, M05).
4. The old blog post: contact request for a correction; recheck in 4 weeks.
No claim is added to the website that is not in the register; no change is made without a brief (M04): CHG-0012 covers the roadmap page text with the metric "wrong-integration answers in the panel".

## 4. What the founder reads (3 lines)
- 9 of 38 answers mention Ledgerline; 4 are fully accurate. Five wrong facts found, all traced to sources we can fix.
- We will fix the sources and re-run next month; one run is not a trend.
- Mentions are awareness, not visits: sign-ups from assistants are tracked separately (M03).

## 5. Month 2 and 3
Run 2: mentioned 12 of 40, accurate 8; Run 3: mentioned 11 of 40, accurate 9. The panel is recorded in 3 of 3 runs, every wrong fact had an owner, and the pricing correction is cited in DEC-0027. M07-P2 criterion "panel ran 3 times" is met. Whether the accuracy gain came from the fixes is not proven (inconclusive read-back: other changes happened).

## What to copy
Fixed prompts and engines; exact quotes of wrong facts; trace each wrong fact to its source; fix at the source; do not claim a trend from one run; keep mention counts apart from visits.
