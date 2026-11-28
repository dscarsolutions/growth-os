# Example — Harbor Lane Plumbing measures leads to customers

*Synthetic example.* Harbor Lane Plumbing is an established local service business with three technicians. Website at `harborlane.example.com`, phone 555-0142, a map profile and a messaging inbox. Main constraint: capacity (technician hours). The founder thinks Facebook posts bring most work.

## Starting state (existing business audit)
- Contact form exists; nobody has tested it on the live site.
- Phone number is a plain link on the site. No call-tap event.
- Leads are kept in a spreadsheet with a free-text "source" column; 62% of the last 80 rows are blank.
- A map profile exists; its website link has no tags.

## Plan and fixes
1. **Form:** hidden fields `utm_source`, `utm_medium`, `utm_campaign`, `gclid`-style click ID, `landing_page`; the server stores them with the lead. Optional dropdown "How did you hear about us?" (Customer-said).
2. **Call:** `call_tap` event on the header and mobile bar; a call log asks "How did you hear about us?" at the end of each call (Customer-said) and the front desk enters a source if the caller names a flyer or a referral (Entered). The business keeps one number, so no call is Verified yet except through the tap event on a tagged session.
3. **Message:** the messaging inbox thread gets a `source` set from the link they clicked (a tagged link in the profile and in ads) and a `channel`.
4. **Map profile:** website link tagged `?utm_source=google&utm_medium=listing&utm_campaign=202704-profile`.
5. **Lead list:** columns `verified_source`, `entered_source`, `customer_said_source`, `channel`, `became_customer`, `revenue`, `first_response_minutes`.

## Path tests (live)
| Route | Result | Finding |
|---|---|---|
| Form | FAIL | The form confirmation appears but the lead email goes to an old address; no record created. Fix: update the destination and add a delivery log (RI06). Re-test: PASS. |
| Call tap | PASS | Event seen once per tap in the debug view. |
| Message | PASS | Thread created with source `google / listing`. |

Before the fix, form leads had been disappearing for an unknown period. That period cannot be recovered; it is recorded as `not-measured` with the reason.

## Eight weeks later — the monthly roll-up
| Source | Leads | Became customers | Lead-to-customer |
|---|---|---|---|
| Organic search | 31 | 12 | 39% |
| Map or directory listing | 24 | 11 | 46% |
| Repeat customer | 18 | 14 | 78% |
| Referral (Customer-said) | 9 | 6 | 67% |
| Organic social | 12 | 2 | 17% |
| AI answer tool | 3 | 1 | 33% |
| Unknown | 17 | 4 | 24% |

(Numbers are invented for this example.) Unknown share is 17 of 114 leads, or 15%, down from 62%. Social made 12 leads and 2 customers, so the founder's belief in Facebook posts is checked against the roll-up: it is a small source, and the data does not support moving technician hours there. The AI sees that capacity is the constraint and that repeat customers and map listing leads convert best, and proposes protecting response time for those first (M10, M12). The proposal is a decision card, not an action.

## What this shows
- A lead-based model needs the same three classes and an Unknown row.
- A path test found a broken form that no report showed.
- Lead-to-customer rate by source, not lead count, drives the decision.
