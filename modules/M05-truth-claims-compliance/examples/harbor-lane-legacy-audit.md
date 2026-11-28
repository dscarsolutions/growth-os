# Worked example: Harbor Lane Plumbing audits legacy content and runs a freeze

*Synthetic example.* Harbor Lane Plumbing is an established local service business with a website, a pinned social video, 14 directory listings and a saved-reply set. The founder asked the AI to put Growth OS in place. Phone `555-0100`, domain `example.com`.

## Audit order and findings

The AI builds the audit list in the order of `prompts/legacy-audit.md`: pinned video, top ten posts, home page, oldest listings, live ads, saved replies, directory copies.

| # | Surface | Quote | Rule broken | Severity | Action |
|---|---|---|---|---|---|
| 1 | Pinned video caption | "Licensed and certified master plumbers, 24/7, guaranteed" | Never say: certified (only a licence exists), 24/7, guaranteed | S1 | Take down the caption; founder approves replacement from the register |
| 2 | Home page hero | "Same-day service, always" | Time promise with no basis; "always" universal | S2 | Replace with "Call for the next available time" |
| 3 | Directory listing (oldest) | Old street address | Truth file: address not published | S1 | Update each directory; log in citation sheet (M08) |
| 4 | Saved reply 3 | "We will beat any quote" | Never invent / unsupported comparative | S2 | Remove; founder decides on a price-match policy |
| 5 | Social post (top 3) | Customer photo showing a house number and the van plate | Keep-out items 1 and 10 | S1 | Hold: take post down, ask the founder |
| 6 | Footer | "Over 500 five-star reviews" | Review system shows 41 reviews | S1 | Remove the claim |

Summary: 22 surfaces listed, 22 scanned (100%), S1: 4, S2: 2, S3: 3.

## The decision card the founder saw (3 lines)
- 4 items are false or show private information; the biggest is a video that says "certified" and "guaranteed".
- Proposed: take those 4 down now, replace with approved wording within 24 hours.
- Decision: take down now? yes / no.
The founder said yes. DEC-0011 records the quote.

## Freeze after an unexplained change
Two weeks later a customer reports that the website shows a phone number the founder does not recognise. The AI:
1. Writes DEC-0020 quoting the founder's "stop everything", and pauses the two automations that can post (registry rows set to `paused`).
2. Captures the home page, the contact page, the platform's change history and the approval trail into `evidence/artefacts/freeze-0001/`.
3. Read-only audit: the platform change history shows an edit made by a plugin updater, with no row in the approval trail. The number belongs to the plugin's default "call tracking" feature.
4. Reports to the founder; on the founder's recorded word, the AI turns the feature off, rebuilds the page from the approved version, and records a live-check row.
5. Adds a rule: plugin auto-updates off; a monthly approval-trail audit compares the platform change history with the log.

## What to copy
The audit order, the three-line card, severity rules, and the freeze sequence stop, preserve, audit, report, fix.
