# Prompt: review-lenses

Attach to any independent review request. Skill: `skills/independent-review/SKILL.md`. Label: `[D-PROVEN]` (small sample; in a blind trial on a file with 3 known defects, a plain request found 0 and the lens request found 2).

**Independence rule:** the reviewer never sees the author's conclusion; send the work and the brief only.

## Prompt: code, configuration, automation, tracking (copy and paste)
```
Review {work} (version {version_hash}) through these four lenses. For each finding give: location (function and line), a concrete input, the wrong result, and whether you confirmed it by running it.

Lens 1 - Silent failures: where can this fail without any error, log or visible sign? (swallowed exceptions, default values that hide missing data, empty results treated as success, retries that give up quietly, events that never fire.)
Lens 2 - Trust boundaries: where does data or an instruction cross from outside (user input, web page, email, API, file, third-party tool) without validation? Can text from outside act as a command, reach a secret, or change a record?
Lens 3 - Guard bypasses: for every guard, check or rule in this work, find the same thing done another way that the guard does not catch (other path, other casing, other encoding, other tool, other time, a second route to the same action).
Lens 4 - Test gaps: which behaviours, edge cases and failure paths have no test? Which tests could pass while the behaviour is wrong (tests that skip, assert nothing, or mirror the code)? Does the test count match what ran?

Return a findings table, then "Not checked".
```

## Prompt: public copy and pages (copy and paste)
```
Review {work} (version {version_hash}) through these four lenses.

Lens 1 - Truth: list every fact, number, comparison, promise and proof. Which is not in the approved claims file {claims_file}? Which is not supported by evidence you can see?
Lens 2 - Clarity: does the first sentence make sense alone? Is the reason stated? Is any line ambiguous or in the wrong register?
Lens 3 - Risk: anything unsafe, discriminatory, misleading by omission, regulated, or likely to breach a platform or advertising rule? Any personal data?
Lens 4 - Consistency: do prices, names, sizes, links, dates and policies match the truth files and the other live surfaces?

Return a findings table: severity, location or quote, wrong result or risk, confirmed (y/n, how). Then "Not checked".
```

## Output format
Findings table (severity, location, input or quote, wrong result, confirmed) and a "Not checked" list.
