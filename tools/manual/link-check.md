# Manual twin: link check

Same checks as [`tools/link-check.mjs`](../link-check.mjs), done by hand.

Date: ________  Checked by: ________

## Relative links (files in this repository)
1. [ ] Open each `.md` file you changed (or all of them for a release). Skip folders named `fixtures`.
2. [ ] For every link written `[text](path)` that does not start with `http`, `mailto:` or `#`: click it in your Markdown viewer, or follow the path from the folder the file sits in. The file or folder must open.
3. [ ] A path that starts with `/` is read from the top folder of the repository.
4. [ ] Ignore anything inside code blocks and backticks: those are examples, not links.
5. [ ] You do not need to check the part after `#` (the section anchor).
6. [ ] Record each broken link as: file, line, link, fix (correct the path, create the missing file, or remove the link).

## External links (web addresses), when you have a connection
6b. [ ] Also look for web addresses written out in plain text (for example on "Source:" lines), not only in `[text](url)` links, and check them like the others. Skip example.com, example.org, local addresses and anything with {placeholders}, and any address the repository lists in `.growth-os/link-check-skip.txt`.
7. [ ] For every link starting with `http`, open it in a browser. A page that loads is fine. A "not found", "gone", server error, or a page that never loads within about 10 seconds is a fail.
8. [ ] If a page moved, update the link to the new address, and if it was a source for a rule marked `[EXT]`, re-read the page and update the rule's `Verify by` date.
9. [ ] Never open addresses that point to your own network (localhost, 10.x, 192.168.x, 172.16 to 172.31, 169.254.x): the script refuses them; if you find one in a file, replace it with a public address. Only check links in repositories you trust.
9b. [ ] A site that blocks automated tools but opens in a browser counts as fine; write "opens in browser" in the notes.

Result: pass / fail. Broken links: ____________________
