# Worked example: Harbor Lane Plumbing finds a form that never delivered

*Synthetic example.* Harbor Lane Plumbing is an established local service business. Its website has a "request a visit" form. The founder believes the site "brings in a few enquiries a month". Phone `555-0100`, domain `example.com`.

## 1. The honesty pass (existing business, P1)
The AI starts with the existing-business path: it does not propose a redesign. It lists what the site claims to do and tests each claim.

## 2. Form test (production)
`prompts/form-end-to-end-test.md` on the "request a visit" form. Before testing: 0 test records; the destination is the customer list in the CRM. Results:

| # | Case | Result |
|---|---|---|
| 1 | Valid submission | Page says "Thank you, we will call you". No record in the CRM after 15 minutes. **FAIL** |
| 2 | Record content | not applicable (no record) |
| 3 | Notification | Email arrived at an old address nobody reads. **FAIL** |
| 6 | Failure state | With the destination blocked in a copy, the page still says "Thank you". **FAIL** |
| 4 | Duplicate submit | Two submits, two emails. **FAIL** |

The analytics export shows 31 form "thank you" page views in 14 days; the CRM has 0 records from the website source in that period; the old inbox holds 29 enquiries, none answered.

## 3. What the AI reports (founder card, 4 lines)
- The form says "sent" but does not reach your customer list; enquiries go to an old inbox that is not read.
- 29 enquiries in 14 days are waiting there. Proposed: I will list them for you to call today.
- Fix: send to your CRM with a record id and your phone; show success only after that.
- Decision: OK to change the notification address and switch the form to the new delivery? yes / no.

The founder says yes (DEC-0031).

## 4. Fix and retest
The AI changes the destination to the CRM using the platform's built-in integration (hosted path; no custom code), sets notifications to the founder's phone and email (`office@example.com`), and adds a fallback line under the form ("Prefer to talk? Call 555-0100"). Retest of all 13 cases passes; EV-0040 stores the export of the record id and notification. Real submissions in the next 14 days: 9; records at the destination: 9.

## 5. Follow-ups
- M03: form events labelled by placement (header, hero, footer); source captured into the CRM record (M12).
- M05: privacy notice added next to the form; policy matches the form fields.
- M04: the notification change is recorded as a change with the metric "web enquiries delivered per week" and a 4-week window.

## What to copy
Test the thing that "works" before improving anything around it. Compare thank-you page views with destination records. Present the loss in plain numbers and ask for one decision.
