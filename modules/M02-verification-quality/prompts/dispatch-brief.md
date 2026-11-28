# Prompt — dispatch brief for a small task (agentic block)

Use when giving work to another AI session or agent (M02-R03). Fill every field. A brief with a missing field is not sent.

```
TASK: <one sentence, one outcome>
SCOPE: <what you may touch (paths, pages, accounts) and what you may NOT touch>
INPUTS: <files, URLs, data, with paths. Say "none" if none.>
EXPECTED RESULT: <the artefact you must produce and where to save it>
ACCEPTANCE CRITERIA (each must be checkable by code or by a reader with no context):
 1. <for example: the test suite runs after the build and shows skipped = 0>
 2. <for example: every claim on the page appears in knowledge/claims.md>
 3. <for example: output file validates against the schema at <path>>
AUTHORITY: <what you may do alone (draft, test) and what needs approval (publish, send, spend). Cite DEC IDs.>
STOP CONDITIONS: <when to stop and ask: missing input, a criterion cannot be met, scope would be exceeded>
LIMITS: at most 2 automatic fix rounds. After that, stop and report what is failing.
REPORT BACK: what you did, evidence (file paths, command output), what you did not do, and any criterion you could not meet. Do not report "done" without the evidence.
```

After the result returns: re-check each acceptance criterion yourself by code where possible, or with a fresh-context judge where it cannot be coded. Record the re-check as an evidence row.
