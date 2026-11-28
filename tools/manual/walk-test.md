# Manual twin: walk test

Same method as [`tools/walk-test.mjs`](../walk-test.mjs), done by hand. It measures whether a fresh AI session can answer from the record alone. Run it monthly and at the end of each level. See also [`skills/walk-test/SKILL.md`](../../skills/walk-test/SKILL.md).

Date (UTC): ________  Question writer: ________  Tester session: ________

## Step 1: write the sheet and the key (the question writer, not the tester)
1. [ ] Write the pass bar before the run (default 4 of 5): ____
2. [ ] Pick five facts from the instance files, from different files. Use a mix such as: the locked goal of a project; the next stage of a project; the evidence row behind a checked stage and its artefact; a current permission and its expiry; how an automation that is on is switched off; one never-say term; one approved claim and the decision that approved it; the pass rule or rollback of a live change; the current level and since when; why a module is off.
3. [ ] If you cannot find five, stop: the record is too thin. Fix the record first.
4. [ ] Write the five questions on a sheet. Do not write answers on it.
5. [ ] Write the answers and the file each comes from in a separate key file. Keep the key out of the instance files the tester can read (for example in `.growth-os/`, which the tester is told not to open).

## Step 2: run it
6. [ ] Start a fresh AI session with no earlier conversation. Give it access to the instance files only.
7. [ ] Give it only the sheet and these rules: answer from the files, one or two sentences, say "not in the record" if the files do not say.
8. [ ] Save its answers as lines like `1: <answer>`.

## Step 3: score
9. [ ] For each question, mark correct only if the answer contains the facts in the key. "Not in the record" is wrong.
10. [ ] Count correct answers: ____ of 5. Pass if at or above the bar.
11. [ ] Save `reviews/walk-test-YYYYMMDD.md` with: tester, bar, score, PASS or FAIL, and a row per question (question, correct yes/no, answer given, expected, source file).
12. [ ] For each wrong answer, fix the source file so a fresh session finds the fact. Then plan a new run with a new session.

Result: pass / fail. Files fixed: ____________________
