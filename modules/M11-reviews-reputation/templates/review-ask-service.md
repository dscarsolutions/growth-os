# Review ask: service business, one tap (M11-R02)

The person who did the job taps one button that opens their messages app with this text and the review link already filled in. They press send. The system records "ask opened" and the person's own "I sent it", never "sent" or "reviewed". Server-side conditions before the button works:

1. The job has started or is completed.
2. The customer's marketing consent is recorded (the first tap records the person's own word that the customer agreed).
3. A review link is set in settings (never hard-coded in the template).
4. The customer's local time is between 08:00 and 21:00.
5. Not asked before for this job ("Ask again" is hidden in a menu and counts in the log).

Text:
```
Hi {{first_name}}, thanks for choosing {{business_name}}. If you have a minute, we would appreciate a review:
{{review_link}}
```

Not allowed: any offer (discount, gift, entry), any suggestion of wording or rating, asking for a review on a staff device, asking only selected customers.

If the customer raised a problem on the job, resolve it first, then send the same ask.
