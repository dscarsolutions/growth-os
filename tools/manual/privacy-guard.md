# Manual twin: privacy guard

Same checks as [`tools/privacy-guard.mjs`](../privacy-guard.mjs), done by hand. Do it before every push. Use your editor's "search in all files".

Date: ________  Checked by: ________

1. [ ] **Secrets.** Search for: `BEGIN PRIVATE KEY`, `AKIA`, `ghp_`, `github_pat_`, `xox`, `AIza`, `sk_live`, `sk-`, `Bearer `, `eyJ`. Search for the words `password`, `passwd`, `secret`, `api_key`, `api-key`, `token`, `client_secret` followed by `=` or `:`. Search for `://` followed by a name, a colon and a password before an `@`. Any real value is a fail: remove it and change the credential at its source.
2. [ ] **Emails.** Search for `@`. Every address must be on `example.com`, `example.org`, end in `.test`, or be listed in `.growth-os/privacy-allow.txt` (the business's own public addresses). Anyone else's address is a fail.
3. [ ] **Phone numbers.** Search for runs of 10 digits with dashes, dots, spaces or brackets, and for `+` followed by digits. Allowed: the numbers in `.growth-os/privacy-allow.txt` and the sample range 555-0100 to 555-0199. Any other is a fail.
4. [ ] **Vehicle identification numbers.** Search for 17 letters and digits in a row (no I, O or Q). A real one is a fail.
5. [ ] **Card numbers.** Search for 13 to 19 digits, with or without spaces or dashes. A real card number is a fail. (The script also runs the Luhn check; by hand, any number that looks like a card is a fail.)
6. [ ] **Government ID numbers.** Search for the pattern three digits, dash, two digits, dash, four digits. A real one is a fail.
7. [ ] **Look-alike and hidden characters.** Search for non-English letters inside English words, and for invisible characters. Paste suspicious lines into a tool that shows invisible characters, or open the file in an editor that highlights them. Any hidden character is a fail.
8. [ ] **Banned terms.** If the business has a denylist file, search for each term (any capitals, whole word) in every file. Lines starting with `re:` are patterns that must match capitals exactly. A hit is a fail, except in a file the founder exempted by exact path (this exemption covers banned terms only, never secrets or personal data).
9. [ ] **Pushed commits.** Do steps 1 to 8 on the files that changed since the last push, not only on today's version of the folder.
10. [ ] **Hook (optional).** `.git/hooks/pre-push` exists and runs the guard. If not, install it with `node tools/privacy-guard.mjs --install-hook` or note that the manual check is the control.

Result: pass / fail. What was removed: ____________________
