# RI11 — Ledger lint and privacy guard

`[D-IMPLEMENTED]` Built and used in the source business; no outcome measured. Stack-neutral spec. One example implementation: [`example/record-check.mjs`](example/record-check.mjs), built on [`tools/ledger-lint.mjs`](../../tools/ledger-lint.mjs) and [`tools/privacy-guard.mjs`](../../tools/privacy-guard.mjs).

## Capability
Before anything is saved or pushed, a script checks that (1) the decision and evidence ledgers are still append-only and well formed, and (2) no secret, personal data or banned term is about to leave the machine. A failing check blocks the push.

## Inputs
- `memory/DECISIONS.md` and `evidence/EVIDENCE.md` in the fixed formats ([`core/README.md`](../../core/README.md)).
- The previous committed version of each ledger (from version control) or a saved copy.
- `.growth-os/privacy-allow.txt`: the business's own public emails, phones and domains.
- Optional denylist file (one term per line; `re:` lines are case-sensitive regular expressions, other lines are case-insensitive whole words) and a list of exact file paths exempt from the denylist.
- The date "today" (injectable for tests).

## Outputs
- A list of findings, each with a level (ERROR or WARNING), a check name, a file and line, and a plain-English message.
- Exit code 0 when there are no ERRORs, 1 otherwise. WARNINGs never fail the run.
- Optionally a version-control hook that runs the check on every commit in a push.

## Rules
1. **Ledger format.** Five sections with the eight fixed columns. IDs are `DEC-0001…`, unique, no gaps, one sequence across sections. Type is one of `decision|rule|permission|authority|missed` and matches its section. Dates are valid. Expires is a date, `standing` or `-`. Status is `current`, `withdrawn`, `expired` or `superseded by DEC-nnnn` (the target must exist).
2. **Permission rows** need a Source and an Expires. A permission whose Expires date has passed while Status is still `current` is an error.
3. **Append-only.** Compared with the last committed version: no row removed, no cell edited. The only allowed change is a Status cell moving from `current` to another value. The evidence ledger allows no edits at all. If the previous version cannot be read (no repository, no commit yet), the check is skipped with a visible WARNING, never silently.
4. **Secrets.** Block known key shapes, private-key blocks, tokens, credentials inside URLs, and passwords or tokens assigned in text. Never print the full secret in the message.
5. **Personal data.** Block emails and phone numbers not on the allow-list (always allow `example.com`, `example.org`, `.test` emails and `555-0100` to `555-0199` phones), vehicle-identification-like strings, card numbers that pass the Luhn check, and US social security number patterns.
6. **Look-alikes.** Block hidden characters (zero-width, text-direction controls), full-width letters, and words that mix Latin with Cyrillic or Greek letters.
7. **Denylist.** Block listed terms. The exemption list is exact paths only and removes denylist hits only. It never hides a secret or personal-data hit.
8. **Hook.** The hook scans every commit in the push, not only the working tree. It refuses to overwrite a hook it did not write unless forced.
9. Binary files are skipped. The allow-list file itself is not scanned.

## Acceptance tests
1. A clean record passes with exit 0.
2. Editing a committed ledger row, or deleting one, fails with a message naming the row.
3. Moving a Status from `current` to `withdrawn` passes; moving it back fails.
4. Duplicate ID, a gap in IDs, a bad Type, a permission with no Expires or no Source, and an expired permission each fail.
5. Outside a repository the append check prints a WARNING and the run can still pass.
6. A planted fake key, a non-allow-listed email, a non-allow-listed phone, a VIN-like string, a Luhn-valid card number, an SSN-pattern and a look-alike word are each caught. The allow-listed contact details are not.
7. A denylist term is caught in a pushed commit; the same term in an exempt path passes; a secret in an exempt path still fails.
8. Installing the hook twice is safe; a foreign hook is not overwritten.

## Adapting to other stacks
Any language works: the checks are text and table parsing. Keep the messages in plain English and keep the exit codes. Run it in CI as well as locally, so a push that skipped the hook is still caught.
