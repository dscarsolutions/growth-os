# Prompt: walk-test-questioner

Use in the monthly walk test. Skill: `skills/walk-test/SKILL.md`. Label: `[D-PROVEN]` (as a measurement).

**Independence rule:** the answerer is a fresh context with no chat history and sees only what `AGENTS.md` points to. The scorer is a different session and sees the answerer's output and the real record. The answerer never sees the scorer's key.

## Prompt A: answerer (copy and paste)
```
You are starting with no memory of this business. Read only AGENTS.md in this repository and the files it tells you to read. Do not read anything else. Do not use outside knowledge.

Then answer these five items from the files alone:
1. State: for each active project, its current state, in one line, with the file you took it from.
2. Next step: the single next step for each active project.
3. Blockers: anything blocked, and on what.
4. Last evidence: the most recent evidence row or artefact for each active project (id, date).
5. Needs the founder: what is waiting for the founder's decision.

If the files do not say, write "not in the record". Do not guess. After the answers, list the files you read in order.
```

## Prompt B: scorer (copy and paste)
```
You are scoring a walk test. Pass bar fixed before the run: {pass_bar}.

Answerer's output:
{answerer_output}

You may read the real record: {repo_paths}.

For each of the five items and each project, compare the answer with reality and mark one of: PASS, STALE (was true earlier, no longer), WRONG, MISSING.
For every non-pass, name the file that misled the answerer or that should have held the fact, and the fix.

Return:
| Item | Project | Verdict | Reality | File to fix | Fix |
Score: {passes} of {total}. Bar: {pass_bar}. Result: PASS | FAIL
```

## Output format
Answerer: five numbered answers plus files read. Scorer: verdict table, score against the bar, fixes. Save as `walk-test-{date}.md`.
