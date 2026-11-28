---
name: cold-read
description: Use before sending any brief, spec, card or public text. A reader with no context checks that it makes sense on its own, in plain correct English, with the reason stated.
module: M02
label: D-IMPLEMENTED
---
# Cold read (short-spec check)

## When to use
- Before a brief goes to an agent or freelancer, a card goes to the founder, or copy goes public.
- When a message must stand alone (an ad, a caption, a first sentence, a subject line).

## Inputs
- The text only, frozen.
- `prompts/cold-reader.md`.
- For a brief: the required fields (Task, Scope, Inputs, Expected result, measurable Acceptance criteria, Why, Done looks like).

## Steps
1. Freeze the text and hash it. **Why:** the read must apply to the version that ships.
2. Give a fresh context only the text and `prompts/cold-reader.md`. Not the author's intent, thread or files. **Why:** a reader who knows the intent will fill in what the text fails to say.
3. Ask the reader: does the first sentence make sense alone; is it plain correct English; is the reason (why) stated; is anything wrong, missing, unsafe or unmeasurable? **Why:** each is a failure real readers hit.
4. For briefs also run the field check: every required field present, acceptance criteria countable or checkable by someone else, no risky action without a recorded authorization. **Why:** a vague brief produces unverifiable work.
5. Treat any FAIL line as a required fix; rewrite and re-read in a fresh context. At most 2 rounds, then ask the founder. **Why:** repeated failure means the idea, not the wording, is unclear.
6. Save the verdict with the text hash. **Why:** the proof of the read is the record.

## Pitfalls
- Source business (a local mobile service business, 2026): a published video opened with a phrase that made no sense and gave no reason; the owner had it replaced. A cold read of the first line would have caught it. In replays, the automated field check agreed with every recorded human pass or fail (26 tests).
- Letting the reader see drafts or the author's reasoning.
- Accepting "reads fine" with no per-line verdict.
- Passing a brief whose "done" cannot be checked.

## Checks before done or sending
- [ ] Reader was a fresh context with only the text.
- [ ] Per-line PASS or FAIL returned.
- [ ] First sentence stands alone; reason stated.
- [ ] Brief fields complete; acceptance criteria checkable.
- [ ] Verdict saved with the text hash.

## Scope limits
- Checks clarity and completeness. It does not check facts or claims (use `skills/claims-check/SKILL.md`) or replace `skills/independent-review/SKILL.md`.

## Output
Per-line PASS or FAIL with a one-line reason each, an overall verdict, and the text hash.
