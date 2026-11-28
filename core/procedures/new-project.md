# Procedure: new-project

## Purpose
Open a unit of work with a locked goal, a place for its status and its evidence, so any session can find and continue it.

## When
- The founder describes real work that matches no project in `projects/`.
- An idea from `inbox/` is triaged as `do`.
- A change brief, offer or launch grows beyond one session.
Not for: a single quick edit with no public effect; log it in the current project.

## Steps
1. **Search first.** Match the founder's words against titles and aliases in `projects/*/PROJECT.md`. If one matches, resume it instead. *Why:* duplicate projects split the evidence. `[D-IMPLEMENTED]`
2. **Check the limit.** Count projects with state other than `outcome-accepted` or closed. If at the limit in `knowledge/authority-matrix.md`, ask the founder which one pauses, in one card. Record any exception as a `decision` row, and list exceptions in the weekly review. *Why:* a work-in-progress limit enforced only by rule was bypassed by owner exceptions in the source business, so exceptions are made visible. `[D-REJECTED]` **Do instead:** keep the limit, report every exception in the weekly review.
3. **Pick the ID and folder.** Next ID `PRJ-NNN` (three digits, next after the highest), slug of two to four lowercase words: `projects/PRJ-NNN-<slug>/`. Create `log/` and `research/` inside.
4. **Draft `GOAL.md`** from `templates/GOAL.md`: one-sentence outcome, metric with baseline and source (or `not-measured` with a fix date), scope in and out, objective done-when criteria, constraints. *Why:* a goal without a checkable end is never finished. `[D-PROVEN]`
5. **Get the goal approved.** Send one card (`templates/approval-card.md`) with the draft goal. Write the founder's words to `log/`, then append a `decision` row ("Goal of PRJ-NNN set to: ..."). Put the DEC ID and date in GOAL.md ("Locked on"). *Why:* the goal is locked by a recorded decision, and only a recorded decision changes it. `[D-PROVEN]`
6. **Create `PROJECT.md`** from `templates/PROJECT.md`: frontmatter (`id, title, owner, state: proposed, updated, stale_after_days: 14, level, modules`), aliases, live-state sources, the eight stages unchecked.
7. **Write the brief as evidence.** Add an `EV` row, state `proposed`, type `brief`, artefact the GOAL.md path. Check `- [x] proposed — EV-xxxx`.
8. **Decide which modules apply** and list them in `modules`. Read only those `MODULE.md` files and the skills the task needs.
9. **Write the first checkpoint** (`procedures/checkpoint.md`) with one next action.

## Checks
- [ ] Folder name matches `id` and slug; frontmatter has all eight keys.
- [ ] GOAL.md has a decision row and a measurable done-when.
- [ ] `proposed` stage cites an EV row of type `brief`.
- [ ] Project count is within the limit, or an exception row exists.

## Evidence produced
`projects/PRJ-NNN-<slug>/{PROJECT.md,GOAL.md,log/,research/}`; EV row (`proposed`); decision row (goal approved); checkpoint.
