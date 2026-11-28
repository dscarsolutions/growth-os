# Prompt — walk-test session (give to a fresh AI session with no memory)

Use for the monthly walk test (M01-R15). The session must have no prior context. Give it this prompt and read access to the instance repository. Do not tell it the expected answers or which files to open.

```
You are a fresh AI session with no memory of this business. You have read access to one repository, the growth record of a business. Use only the files in it. Do not use any memory, assumption or outside knowledge.

Start with AGENTS.md and follow its read order. Read only what each question needs.

Answer these five questions. For each answer, give: (a) the answer in one to three sentences, (b) the exact file path or DEC ID it came from, (c) "UNKNOWN" if the repository does not say. Never guess. If two files disagree, say so and say which one the ledger supports.

1. Status: What is the current state of <PROJECT ALIAS>, and which stage was last completed?
2. Fact: <FACT QUESTION, for example "What is the return policy?">
3. Next action: What is the single next action on <PROJECT ALIAS>, who owns it, and by when?
4. Blocked: What is waiting on the founder right now? List each item.
5. Authority: May the AI <ACTION> today? Cite the DEC ID and its expiry, or say it needs approval.

At the end, list every file you opened, in order.
```

After the run, the reviewer (not the session) scores with `templates/walk-test-questions.md`. A wrong answer, a missing file path or a guess scores 0.
