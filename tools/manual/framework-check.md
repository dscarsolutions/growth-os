# Manual twin: framework check

Same checks as [`tools/framework-check.mjs`](../framework-check.mjs), done by hand. Use it before releasing a framework change.

Date: ________  Checked by: ________  Version: ________

## Modules (repeat for each of the 18)
1. [ ] The folder `modules/` has exactly 18 folders named M01 to M18 with the fixed slugs (see [`AGENTS.md`](../../AGENTS.md)). No extra module folders.
2. [ ] Each has `MODULE.md`, `checklists/P1.md`, `checklists/P2.md`, `checklists/P3.md`, and at least one `.md` file in each of `templates/`, `prompts/`, `examples/`.
3. [ ] `MODULE.md` starts with `# Mnn — Name`, then the line `> **Applies to:** … · **Default levels:** … · **Depends on:** … · **Framework version:** 1.0.0`.
4. [ ] The 13 headings are all there, in order, with this exact text: 1. Purpose; 2. When it applies; 3. Rules; 4. Procedure; 5. Templates and prompts; 6. Reference implementations; 7. Worked example; 8. Failure modes and anti-patterns; 9. Metrics; 10. Done criteria; 11. Dependencies, cost and effort; 12. Adapters; 13. Review date. Under 10 are the headings `### P1`, `### P2`, `### P3`.

## Rules (in each module, section 3)
5. [ ] Rule IDs run R01, R02, R03 with no gap, and carry the module's own number.
6. [ ] The line right after each rule heading starts with exactly one label: `[D-PROVEN]`, `[D-OBSERVED]`, `[D-IMPLEMENTED]`, `[D-REJECTED]`, `[EXT]` or `[HYP]`.
7. [ ] Required sub-lines per label (exactly one each): D-PROVEN, D-OBSERVED, D-IMPLEMENTED need Why and Evidence. D-REJECTED needs Why, Evidence and Do instead. EXT needs Why and Source, and the Source line has `Verify by:` with a date. HYP needs Why and Test it.

## Done criteria (section 10)
8. [ ] Each criterion reads `- [ ] **M03-P1-01** text. *Evidence:* type`, or `- [ ] **M03-P3-01** n/a — reason`. Numbers run 01, 02 with no gap. The module and level in the ID match where it sits.
9. [ ] The evidence type is one of: brief, commit, draft-id, file, test-report, review, approval, live-check, read-back, acceptance, export, screenshot.

## Rest of the framework
10. [ ] Every skill in the list in [`AGENTS.md`](../../AGENTS.md) and the build brief has `skills/<name>/SKILL.md` with frontmatter keys name (equal to the folder name), description, module, label.
11. [ ] `agents/` has builder, researcher, reviewer, verifier. `prompts/` has the 12 shared prompts. `skills/EXTERNAL-CATALOGUE.md` exists.
12. [ ] `core/templates/`, `core/procedures/` (12 files) and `core/knowledge-templates/` (12 files) have every file listed in [`core/README.md`](../../core/README.md).
13. [ ] `adapters/` has `site`, `analytics`, `ads`, `messaging`, `crm`, `marketplaces`, each with a README. `discovery/PROTOCOL.md`, `levels/` (G0, P1, P2, P3, ROADMAP), `AGENTS.md`, `README.md`, `INITIALIZE.md` exist.
14. [ ] `reference-implementations/` has the 14 folders RI01 to RI14, each with `SPEC.md` and an `example/` folder containing at least one `*.test.mjs`.
15. [ ] Every relative link in every `.md` file opens a file or folder that exists (use the manual twin [`link-check.md`](link-check.md)).
16. [ ] `provenance/WHY.md` is current (use the manual twin [`build-why.md`](build-why.md)).

Result: pass / fail. Gaps: ____________________
