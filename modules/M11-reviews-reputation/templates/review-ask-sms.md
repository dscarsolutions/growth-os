# Review ask: SMS (M11-R02)

Use only for customers with SMS marketing consent (a review request is marketing-type), inside recipient-local 8 AM to 9 PM, once per order or job, with STOP wording. Link-first. Same wording for everyone. No incentive, no suggested text.

```
Hi {{first_name}}, thanks for choosing {{business_name}}. Would you leave us a review?
{{review_link}}
Reply STOP to opt out.
```

Checks:
- [ ] Consent record found for the number (text of opt-in, source, timestamp).
- [ ] Number is not marked no-texts and has not sent STOP.
- [ ] Recipient-local time is between 08:00 and 21:00.
- [ ] Not already asked for this order or job.
- [ ] Registered sender (M10-R20).
