# Worked example: Harbor Lane Plumbing, leads, intake and work inbox (M12)

*Synthetic example.* Harbor Lane Plumbing is an established local service business with a booking tool, a phone line and a shared inbox. Main constraint: capacity (booked about two weeks ahead).

1. **One system (R14).** The booking tool's lead and customer records are the system of record. A spreadsheet of "possible jobs" is imported once with the import checklist: 212 rows in, 188 created, 14 merged by phone, 6 skipped (no contact), 4 ambiguous for a human; all labelled "imported" with the date; imported history is reported separately.
2. **Lead versus customer (R01).** A caller who has not booked is a lead. A customer is created by booking a job. Close reasons: not interested, no response, outside service area, duplicate, entered in error.
3. **Intake form (R03).** Fields: name, phone or email, what is wrong, address area, photos, required "How did you hear about us?", separate consent to be contacted by text. Link valid 7 days, 5 submissions.
4. **Entry points (R07).** Website form, Facebook messages, phone, referrals. The monthly synthetic test finds the website form delivers to the booking tool with the source "website form".
5. **Missed calls (R08, phone-led).** Unanswered calls forward to a number that plays a greeting, creates a lead and sends one disclosed informational text with the intake link; STOP sets no-texts. Registration and consent are in M10-R19 and M10-R20.
6. **Work inbox (R04, R05).** Views: obligations first, then leads. Categories: reschedule now, ready to book (form in), needs follow-up, waiting on customer, older. Each card shows why. Counts equal query counts.
7. **Obligations (R06).** Rule: a paid deposit or a paid diagnostic visit with no quote or follow-up job after 3 days is an obligation. First sweep: 5 items over threshold, 2 older than 3 weeks. The office manager takes the oldest two the same day.
8. **Issued documents (R11).** Quotes and invoices are frozen at issue, numbered, and sent as documents; "sent" is recorded only when the person marks it or the provider confirms.
9. **Agents (R12).** A reporting agent reads counts through masked tools; no contact details reach its context.

What this shows: capacity-branch behaviour (obligations before prospects), one-time import with reconciliation, honest states and counts.
