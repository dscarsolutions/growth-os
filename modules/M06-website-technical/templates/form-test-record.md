# Form test record (template)

One record per form. Test on the production site (or the exact production configuration). A form is not done until every row has a result.

```
form: <name and URL>
purpose: <contact | quote | order enquiry | newsletter | waitlist | other>
destination: <CRM, inbox, customer list, spreadsheet>
tested_by:
test_date_utc:
```

## Test cases
| # | Case | Steps | Expected | Actual | Evidence (id, screenshot or export) | Pass |
|---|---|---|---|---|---|---|
| 1 | Valid submission | Fill all required fields with test data marked "TEST" and submit | Success message appears only after the destination accepted; record exists at destination with a server-issued id | | | |
| 2 | Record content | Open the destination record | Every field present; source fields captured (UTM, click id, referrer, landing page) | | | |
| 3 | Notification | Check the notification channel | Notification received within 5 minutes | | | |
| 4 | Duplicate submit | Click submit twice quickly | One record only; button disabled after first click | | | |
| 5 | Retry | Submit, then repeat with the same submission id (resend) | No second record | | | |
| 6 | Failure state | Block the destination (disconnect, wrong credential in a copy) | Message says nothing was sent; entered data kept; fallback channel shown | | | |
| 7 | Validation | Submit with missing or invalid fields | Error summary is focused, fields marked invalid, data kept | | | |
| 8 | Spam | Fill the honeypot or submit instantly | Rejected or flagged; no notification | | | |
| 9 | Rate limit | Send 10 submissions in 10 seconds | Limit triggers; real users unaffected afterwards | | | |
| 10 | Privacy | Check the privacy notice at the form and what is stored | Notice present; only fields needed are stored | | | |
| 11 | Mobile | Submit on a phone-sized screen | Focused field is visible above any sticky bar | | | |
| 12 | Keyboard | Complete the form with keyboard only | All fields and the button reachable; focus visible | | | |
| 13 | Clean up | Delete test records at the destination | Test data removed (record the deletion) | | | |

## Result
- All pass: yes / no. Failing rows and fix owner and date:
- EV row id (state `tested`, evidence type `export`):
- Next scheduled re-test (at least after each form or destination change; quarterly otherwise):
- Real submissions in the last 14 days vs records at the destination: ___ vs ___ (must be equal)
