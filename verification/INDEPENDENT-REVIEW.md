# Independent review

1. **Who reviews:** a different AI model, or the same model in a fresh context that has not seen the author's reasoning. The founder may also review; a founder review is recorded as such.
2. **What is reviewed:** anything public (pages, posts, emails, listings, ads, claims, prices shown) and every code change.
3. **What the reviewer sees:** the work, the brief and the rules (claims file, never-say list, the relevant module). **Never the author's conclusion** ("this is ready", "I checked it").
4. **How:** with review lenses (`prompts/review-lenses.md`): truth and claims, customer reading it cold, compliance, measurement, failure paths, privacy. `[D-PROVEN]` Source business (a local mobile service business, 2026), small sample: a reviewer using lenses found 2 of 3 planted defects; the same reviewer without lenses found 0 of 3.
5. **Rounds:** at most 2 fix rounds. If the reviewer still fails the work, escalate to the founder with both positions.
6. **Record:** an evidence row of type `review` with the verdict and findings, Produced by ≠ Verified by.

Prompts: `prompts/independent-reviewer.md`, `prompts/review-lenses.md`, `prompts/cold-reader.md`. Skill: `skills/independent-review/SKILL.md`.
