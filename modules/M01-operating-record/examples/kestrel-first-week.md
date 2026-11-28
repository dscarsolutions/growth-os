# Example — Kestrel Apparel, first week of the record

*Synthetic example.* Kestrel Apparel is a from-zero online clothing brand. The founder works alone and has about five hours a week. Main constraint: founder attention.

## Day 1 — set up (D0)
The AI creates the private repository `kestrel-growth`, writes `FRAMEWORK.lock` (`growth-os 1.0.0`), copies the templates, and writes `.growth-os/privacy-allow.txt` with `kestrel.example.com` and `hello@example.com`. It runs `verify` on the empty instance: 0 errors. It pushes and writes the first checkpoint.

`projects/001-record-setup/log/20270302T1410Z.md` ends with: `Saved SHA (pushed, 7 characters): 3f9a1c2`. The AI confirms with `git ls-remote` that the remote main head starts with `3f9a1c2` and only then tells the founder "saved, SHA 3f9a1c2".

## Day 2 — first ledger rows
During the interview the founder says, in chat: "You can draft the Instagram captions yourself, but nothing goes out without me seeing it. Do that for the next two weeks." The AI saves the chat to `projects/001-record-setup/log/20270303T0900Z.md` with the quote, then appends:

| ID | Date (UTC) | Type | Statement | Scope | Expires | Source | Status |
|---|---|---|---|---|---|---|---|
| DEC-0001 | 2027-03-03 | permission | The AI may draft Instagram captions. | Allowed: drafting captions into `inbox/drafts/`. Not allowed: posting, scheduling, paying for promotion. Version bound: yes | 2027-03-17 | projects/001-record-setup/log/20270303T0900Z.md | current |

The expiry is 14 days after the date because the founder said "two weeks", not "standing". On 2027-03-17 the AI changes only the Status cell to `expired`. It then asks one decision card: "Renew caption drafting for 14 days? YES / NO."

## Day 3 — Authority matrix and a Missed-log row
The founder sets the weekly card cap at 5 and the work-in-progress limit at 3 projects:

| DEC-0002 | 2027-03-04 | authority | Weekly founder-card cap is 5. | All AI work | standing | projects/001-record-setup/log/20270304T1000Z.md | current |
| DEC-0003 | 2027-03-04 | authority | At most 3 projects active at once. Any exception is listed in the weekly review with the founder's words. | All projects | standing | projects/001-record-setup/log/20270304T1000Z.md | current |

On day 5 the founder writes "I said the brand voice is dry and short, not chirpy." The AI finds the statement in the interview log but not in `knowledge/voice.md`. Cause (b): said but never written down. It writes the fact to `knowledge/voice.md`, and appends under `## Missed log`: `DEC-0004 | 2027-03-06 | missed | Repeated: brand voice is dry and short. Should have used knowledge/voice.md (was missing). Fixed in DEC-0005. | Content | - | projects/001-record-setup/log/20270306T1100Z.md | current`.

## Day 7 — first weekly review and one card
The weekly review file `reviews/weekly-2027-03-01.md` lists 4 ideas in the inbox: 1 start-now was refused because it would be a fourth active project; 2 parked; 1 dropped, each with a reason. It reports 3 cards sent of a cap of 5.

## What this shows
- Permissions carry a source path and an expiry.
- A Missed-log row ends in a fix row, not only an apology.
- The card cap and the project limit are numbers in the ledger, so a weekly review can check them.
