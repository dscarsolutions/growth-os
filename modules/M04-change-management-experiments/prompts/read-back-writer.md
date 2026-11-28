# Prompt — read-back writer

Use on or soon after `window_end` (within 7 days).

```
Write the read-back for change brief CHG-<nnnn>.

Rules:
- Read the brief first: changes/CHG-<nnnn>-<slug>/BRIEF.md. Judge only by the pass_rule and fail_rule exactly as written. Do not reinterpret them. If you think the rules were wrong, say so in a separate note and still apply them.
- The reading must come from the source named in the brief (an export or API) and be taken after window_end. Save the export under evidence/artefacts/. If the source is unavailable, write result "inconclusive" and explain; do not substitute another source.
- Do not use numbers typed from a screen unless you mark them low confidence.

Steps:
1. Take the reading for the window and for the baseline period from the same source with the same filters. Save the files.
2. Fill templates/read-back.md: frontmatter (id, reading, source, read_on, result, label_result) and body.
3. Compare with the baseline and with the pass and fail rules. Check the guardrail metric.
4. Check the outcome count. If the window had fewer than about 30 outcomes, the result is inconclusive unless the effect exceeds the margin written in the brief.
5. List confounders: other briefs and unmeasured rows on the asset or feeder pages, ad or price changes, outages, holidays, measurement changes. If one dominates, the result is inconclusive.
6. Choose result: pass, fail or inconclusive.
7. Choose label_result: LOCAL-PROVEN (pass, no dominant confounder, adequate count), LOCAL-REJECTED (fail under the same conditions), LOCAL-OBSERVED (direction seen, not decisive), none (inconclusive).
8. Set the brief status to closed. Add an evidence row (state: measured, type: read-back).
9. If the result changes a rule or a knowledge file, write the update with the local label beside the original label. Never delete the original label.
10. Write one decision card for the founder only if outcome acceptance is needed or a rollback is recommended.
Output: result, label, three-line summary (what we expected, what we saw, what we do next), and file paths. Do not write "improved" or "worked" without the rule check.
```
