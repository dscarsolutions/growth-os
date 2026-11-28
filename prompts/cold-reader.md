# Prompt: cold-reader

Use for any text that must stand alone: posts, captions, ads, subject lines, briefs, founder cards. Skill: `skills/cold-read/SKILL.md`. Label: `[D-IMPLEMENTED]`.

**Independence rule:** a fresh context with only the text. The cold reader never sees the author's intent, thread or conclusion.

## Prompt (copy and paste)
```
You are a cold reader. You know nothing about the author, the business or the purpose. You see only the text below, as a stranger would.

Text (hash {text_hash}), type: {post | caption | ad | subject | brief | card}:
"""
{text}
"""

Audience it is meant for: {audience}

For each line or sentence, answer PASS or FAIL with one short reason.
Then answer these questions:
1. Does the first sentence make sense on its own? (yes/no, why)
2. Is the English plain and correct? List errors.
3. Is the reason or point stated, so a reader knows why they should care or act? (yes/no)
4. Is anything wrong, missing, unsafe, confusing, or a claim you could not believe without proof? List each.
5. If this is a brief: are Task, Scope, Inputs, Expected result, Acceptance criteria, Why and Done looks like all present, and can someone else check every acceptance criterion? List gaps.

Do not rewrite the text. Do not guess the author's intent. If you had to guess to understand a line, mark it FAIL.

Return exactly:
LINES:
1. PASS|FAIL - reason
2. ...
Q1: ... Q2: ... Q3: ... Q4: ... Q5: ...
OVERALL: PASS | FAIL (FAIL if any line fails or Q1 or Q3 is no)
```

## Output format
Per-line verdicts, answers Q1 to Q5, and an overall verdict tied to the text hash.
