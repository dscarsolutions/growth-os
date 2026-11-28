# Manual twin: build-why

Same checks as [`tools/build-why.mjs`](../build-why.mjs), done by hand. Use it when you cannot run code and a rule was added or changed. `provenance/WHY.md` is a table of every rule; it must match the modules.

Date: ________  Checked by: ________

1. [ ] Open each `modules/*/MODULE.md`, section `## 3. Rules`. List every rule heading of the form `### M03-R07 — Title`.
2. [ ] Open `provenance/WHY.md`. It has one row per rule, in module order and then rule order, with the columns Rule, Module, Title, Label, Why, Evidence / source / test.
3. [ ] For every rule, the row matches the module text exactly:
   - Rule ID and Title as in the heading.
   - Label as in the backticked label on the line after the heading.
   - Why as in the `- **Why:**` line.
   - The last cell starts with `Evidence:` (the `- **Evidence:**` line), `Source:` (for an external rule) or `Test it:` (for an experiment), and for a rejected rule also ends with the `Do instead:` text.
   - A `|` inside text is written `\|`.
4. [ ] The count line `Rules: N` equals the number of rows, and N equals the number of rules in all modules.
5. [ ] No row exists for a rule that is no longer in a module, and no rule is missing a row.
6. [ ] Nobody edited the file by hand: if a row differs from its module, change the module (the source) and rewrite the row, never the reverse.

Result: up to date / out of date. Rules missing or wrong: ____________________
