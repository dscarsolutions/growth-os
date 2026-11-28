# Outreach copy linter: checks C0–C8

Implement as a script (any language) or run by hand as a checklist. A draft passes only when every check passes. A failed check is fixed in the draft; never override. Output: one line per draft, `PASS` or `FAIL Cn: reason`.

| ID | Check | Fail when |
|---|---|---|
| C0 | File format | The draft file has no recipient ID, template ID, subject, body or footer block, or any `[` `]` placeholder remains |
| C1 | Greeting | The greeting is not one of the approved forms in the template ("Hello [name]," or "Hello team,") |
| C2 | Opening line rule | The opening line is missing, is longer than 30 words, or contains a first-person claim about our business ("we are the best", "we guarantee") |
| C3 | Evidence for every service word | A product or service word in the body is not on the approved list for the segment (`knowledge/claims.md` and the template) |
| C4 | Exact approved text | Text outside the opening line differs from the approved template version, or the footer differs from the approved footer |
| C5 | Subject pattern | The subject does not match the approved subject family pattern for the template |
| C6 | No money or forbidden words | The body contains a currency symbol, "price", "cost", "discount", "free quote", "percent off", "guarantee", or any term in `knowledge/claims.md` "Never say" |
| C7 | No personal data leak | The body contains an email address, phone number or personal name that is not the recipient's public business contact or the founder |
| C8 | Flags | The recipient is flagged in the CRM as do-not-contact, opted out, bounced, or already contacted in the last 90 days; or the recipient's region needs prior consent (see M13-R14) |

Notes:
- Keep the money-word list in a file and extend it whenever a reviewer finds a word the linter missed.
- The linter reads; it never sends.
