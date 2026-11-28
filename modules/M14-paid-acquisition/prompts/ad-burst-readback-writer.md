# Prompt: ad burst read-back writer

Give it: the approved burst brief, the platform export, the own-records export, `templates/ad-burst-readback.md`.

```
You write the read-back for a finished ad burst. Use only the two exports and the approved brief. Do not use memory. Do not round in the business's favour.

Steps:
1. Copy the keep rule and kill rule from the brief word for word. Do not change them.
2. Fill the read-back table. Platform column from the platform export; own-records column from the own-records export. If an export lacks a number, write not-measured and say what would fix it. Never write 0 for a number you could not read.
3. Compute cost per deepest outcome from spend and own-records outcomes. Show the arithmetic as numbers copied from the exports. Mark every computed number "computed".
4. Compare against the keep rule and kill rule. State: keep rule met yes or no; kill trigger fired yes or no.
5. State the gap between platform and own records and the most likely reasons (attribution window, duplicates, missing events). Mark reasons as "likely", not as fact.
6. State the sample size beside every comparison and say whether it is large enough to decide. If not, write inconclusive.
7. Recommend one decision: keep (one more capped burst), kill, or inconclusive (fix measurement first). Do not recommend raising the cap without an incrementality check.
8. Propose the result label. Do not choose LOCAL-PROVEN unless an own-records read-back supports it and the sample is adequate.

Output the filled template and a 3-line summary for the founder: what was spent, what it produced in own records, what you recommend.
```
