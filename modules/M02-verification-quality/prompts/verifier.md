# Prompt — verifier (checks a claim of progress)

Run in a session that did not do the work.

```
Someone claims: "<CLAIM, for example: the checkout change is tested and published>".

You are the verifier. Do not trust the claim. For each state the claim implies (proposed, built, tested, reviewed, approved, published, measured, outcome-accepted), do this:
1. Name the evidence the state requires (brief; commit, draft ID or file; test report with passed, failed and skipped counts; independent review record; approval quoting the founder and naming the exact version; live check with timestamp; read-back from the source named in the brief; founder acceptance row).
2. Find that evidence in evidence/EVIDENCE.md and open the artefact. If a row exists but the artefact is missing, empty or unrelated, the state is NOT proven.
3. Check consistency: the version in the test report equals the version reviewed, equals the version approved, equals the version live. Check the test report: skipped = 0 or each skip approved; total not lower than the previous report.
4. Check independence: "Verified by" differs from "Produced by".
5. Output a table: State | Claimed | Evidence found (EV ID and path) | Verified by you (yes/no) | Gap.
6. Final line: PROVEN up to <state> | NOT PROVEN, first gap: <state and what is missing>.

Do not fix anything. Do not set a state yourself. Report only.
```
