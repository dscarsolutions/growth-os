---
name: change-impact-brief
description: Use before proposing any website, product page, listing, ad, email or profile change. States the measurable effect, the baseline and the window first, and drops changes that have no effect.
module: M04
label: D-IMPLEMENTED
---
# Change impact brief

## When to use
- Before proposing or starting any public or marketing change.
- When asked "should we change X?" for a page, product, price display, flow or ad.

## Inputs
- The live page or asset, fetched now.
- Baseline metric readings with source (`metrics/readings.csv`).
- `core/templates/change-brief.md`; module `modules/M04-change-management-experiments/MODULE.md`.

## Steps
1. Read the live asset first. **Why:** proposals made from memory change things that are already different.
2. Name the edit in one line. **Why:** vague edits cannot be measured.
3. Pick the effect type: more sessions, more add-to-cart, more orders or leads, higher order value, fewer returns, better-quality customers. **Why:** a change without a named effect cannot be judged.
4. Write the causal sentence: "Because {change}, {who} will {behaviour}, so {metric} moves." **Why:** it exposes a weak idea at once.
5. Give the expected effect as a labelled estimate: range plus basis (own data, an `[EXT]` source, or a guess marked as such). **Why:** estimates are not results.
6. Drop edits with no effect on a metric. If a change is required by a rule (law, platform policy, accuracy), label it "rule decision" and do it without a forecast. **Why:** effort belongs on changes that matter.
7. Keep at most 3 candidate edits and recommend one. One change per asset per window. **Why:** overlapping changes make the read-back meaningless.
8. Fill the brief: metric, baseline (value, source, date), window, pass rule, fail rule, rollback, approval, then ask yes or no per edit. **Why:** the brief is the gate in M04.
9. After the window write the read-back (`prompts/read-back-writer.md`). **Why:** only the read-back turns an estimate into evidence.

## Pitfalls
- Source business (a local mobile service business, 2026): the owner rejected a proposed removal of page content with "what is the benefit... no more leads, no SEO improvement, why waste time?" and the same edit was proposed again later because the refusal was not recorded. Ask for the effect and record the answer.
- Quoting a forecast as a result.
- Changing several things on one page at once.
- Counting an unmeasured change as progress; list it in `changes/UNMEASURED.md`.

## Checks before done or sending
- [ ] Live asset read this session.
- [ ] Metric, baseline with source, window, pass and fail rules, rollback present.
- [ ] Estimate labelled with basis.
- [ ] No overlapping live brief on the same asset.
- [ ] 3 candidate edits or fewer; one recommended.

## Scope limits
- Proposes and measures. Does not publish without approval.

## Output
A filled `BRIEF.md` per recommended edit and a short list of dropped edits with the reason.
