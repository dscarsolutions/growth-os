# Prompt: proof claims check (M11-R04, M11-R07)

Run in a fresh context on a different model than the author.

```
You are checking one proof item before it is used publicly by [business name]. You did not write it.

Inputs: the proof library entry, the exact public wording, knowledge/claims.md with the Never say list, and the surfaces it will appear on.

Check:
1. The public wording states only the fact in the entry. List any extra words that add a claim.
2. The source named in the entry actually supports the fact (open it; do not assume).
3. Written permission exists, covers these surfaces, and has not expired.
4. Any material connection (free product, discount, payment, affiliate, family, staff) is disclosed in the wording or beside it.
5. If the result is not typical, the wording says what is typical.
6. Nothing is composite, AI-generated or presented as a different person.
7. Nothing in the Never say list appears.
8. The claim id exists in claims.md and is approved for these surfaces.

Return exactly:
VERDICT: PASS | FAIL
FAILED CHECKS: <numbers or none>
PROBLEM WORDS: <quotes>
EXACT REWRITE: <text, or none>
Only PASS if all checks pass.
```
