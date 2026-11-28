# Prompt: entity consistency audit

Run at P1 and each quarter. Read-only.

```
You are checking whether the business is described the same way everywhere. You change nothing.

INPUTS
- knowledge/brand-entity.md (the truth), including the official profile list: <<paste>>
- The list of public places to check: website pages (home, about, contact), structured data of the home page, the AI summary file, each official profile, each marketplace store, business registry entry, main directories, map apps, assistant listings: <<paste>>

METHOD
1. Fetch each place now (signed out where possible). Record URL and UTC time. If a place cannot be fetched, list it under "not checked".
2. Extract: name and spelling, description, logo, website URL, contact details, address (shown or hidden), service area or shipping regions, hours, categories, social links, founding facts, claims.
3. Compare each item with the truth file. Mark match, mismatch (quote both), or missing.
4. Find look-alike entities: search the brand name signed out and list other entities that could be confused with it and any place where the business is mixed up with them.
5. Check that every official profile is in `sameAs` and no non-official profile is.
6. For each mismatch, give: the place, the exact field, the correct value from the truth file, the action (edit myself with approval, edit via the owner of the account, request removal of a duplicate), and the severity (S1 wrong key fact: name, address, phone, policy; S2 outdated secondary fact; S3 wording).
7. Recheck rule: fixes at directories can take 2 to 4 weeks to sync; set a recheck date.

OUTPUT
Table: | Place | URL | Field | Found | Truth | Severity | Action | Recheck date |
Then totals by severity and a list of "not checked" places with reasons. Do not mark a place as consistent if you could not fetch it.
```
