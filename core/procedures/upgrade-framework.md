# Procedure: upgrade-framework

## Purpose
Move an instance to a newer Growth OS version without losing the business's data or silently changing its rules.

## When
The framework publishes a new version (see its `VERSION` and changelog), or the founder asks for an update. Check quarterly even if nothing was announced.

## Steps
1. **Read the changelog** of the framework from the version in `FRAMEWORK.lock` to the target. List changes to: record formats (tables, frontmatter), procedures, templates, levels and any rule whose label changed. *Why:* formats are parsed by tools; a format change must be migrated, not discovered. `[D-IMPLEMENTED]`
2. **Get a decision.** Send one card: current version, target version, what changes for this business, risk, rollback. Purchases do not apply. The founder approves; record a `decision` row. Never upgrade during a freeze or with an open S1 incident.
3. **Make the instance clean.** Checkpoint and push first. `FRAMEWORK.lock` is the only thing the upgrade changes until the migration is verified. Work on a branch.
4. **Run verify before** and save the output (baseline). If it fails, fix first.
5. **Diff the core.** Compare framework `core/templates/` and `core/procedures/` at the target version with the instance's `templates/` and `procedures/` (these are copies of the old versions). For each differing file, decide: take the new version (unmodified copy), or merge (the business edited its copy). Never overwrite a local edit without reading it.
6. **Migrate data formats** only where the changelog says the format changed. Append-only files are migrated by adding rows or columns with a documented note, never by rewriting history. If a tool must rewrite an append-only file for a format change, record why in a `decision` row and keep the old file in `evidence/artefacts/`.
7. **Do not touch** `knowledge/` content, decisions, evidence, readings or change briefs, except where the changelog adds a new knowledge file (copy the new template, fill it in a later project) or a required field.
8. **Check rule labels.** For rules the business cites locally (`[LOCAL-…]` results beside original labels), confirm the original labels still match the framework's `provenance/WHY.md`; never upgrade a `D-` label.
9. **Update `FRAMEWORK.lock`** to `growth-os <target>`. Run verify after; compare with the baseline. Run the walk test (`procedures/monthly-walk-test.md`) if the router or record layout changed.
10. **Record and save:** EV row (`tested`, test-report of verify), `decision` row, checkpoint, push, confirm SHA. Merge the branch only when verify is clean.

## Checks
- [ ] `FRAMEWORK.lock` equals the target version.
- [ ] verify output after the upgrade has no new failures compared with before.
- [ ] No row of an append-only file was edited or removed.
- [ ] Local edits to templates and procedures are preserved or deliberately replaced with a note.

## Evidence produced
Changelog summary in a log; decision row; before and after verify outputs; migrated files list; checkpoint.
