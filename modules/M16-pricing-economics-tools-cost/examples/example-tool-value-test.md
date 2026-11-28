# Example: tool value test with keep conditions set before the trial

*Synthetic example.* Ledgerline (B2B SaaS) tests a paid keyword-and-rank tracking suite.

```
Tool: rank tracking suite     Cost per month: 99 (monthly billing)     Owner: AI (reports), founder (decides)
Business outcome: more trial sign-ups from organic search
Trial start: week 1     Decision date: week 6     Renewal date: week 7
Conditions written: week 1, before any reading
Default if not met: cancel

KEEP CONDITIONS
1. A tracked keyword improves by at least 3 positions in Search Console average position over the window (source: Search Console export).
2. A change the tool surfaced is applied and moves a tracked metric (source: change brief and read-back).
3. Organic trial sign-ups rise by at least 10% against the previous 6 weeks (source: product database export by source class).
4. The tool finds one technical error that free tools missed, which is then fixed (source: ticket and fix commit).

WEEKLY VALUE LEDGER (excerpt)
Week 2: the tool showed a ranking drop on one page; Search Console showed the same drop earlier.
Week 4: no finding that free tools did not already give.

RESULT (week 6)
1. Not met: best keyword moved 1 position.
2. Not met: no applied change attributable to the tool.
3. Not met: organic sign-ups changed by +3%, within normal variation, and no change was linked to the tool.
4. Not met: no error found that free tools missed.
Conditions met: 0 of 4. Rule: keep if at least 2 are met. Default: cancel.
Lost if cancelled: daily rank history for 40 keywords. Replacement: a weekly Search Console export for the same queries. Export before cancel: done, `evidence/artefacts/rank-history.csv`.
Flip rule: keep one more month only if the last weekly reading shows condition 1 or 3 met.
Last weekly reading: neither met. Recommendation: cancel.
Founder decision: DEC-0071 cancel. Cancellation confirmed by the vendor's email (EV-0098).
```
