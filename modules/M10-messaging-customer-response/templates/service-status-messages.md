# Service status messages (M10-R09, M10-R15)

For service, service-area and professional businesses. The person sends each message from a prefilled composer; the system records "composer opened" and the person's own "I sent it", never "sent" or "delivered" (M10-R09). Repeat messages of the same kind fall in a 3-day quiet period (time-critical ones excepted). Marketing-type messages (review ask) need recorded consent and the recipient's local 8 AM to 9 PM. Refuse numbers marked no-texts.

Approved set (placeholders in `{{ }}`; if a value is missing, use the fallback in brackets):

1. **On the way (time-critical):** "Hi {{first_name}}, this is {{business_name}}. We are on our way and expect to arrive around {{time}}."
2. **Running late (time-critical):** "Hi {{first_name}}, {{business_name}} here. We are running about {{minutes}} minutes late. Sorry about that. New arrival time: {{time}}."
3. **Intake request (link-first):** "Hi {{first_name}}, here is the form so we can look at your request:\n{{intake_link}}"
4. **Lead follow-up:** "Hi {{first_name}}, following up on your request{{ about {{item_or_problem}} [fallback: omit]}}. Whenever you are ready:\n{{intake_link}}" (counts toward the 2-nudge cap).
5. **Quote or estimate reminder:** "Hi {{first_name}}, a quick reminder about the quote we sent. Questions? Reply here.\n{{quote_link}}"
6. **Payment reminder:** "Hi {{first_name}}, a friendly reminder that invoice {{invoice_number}} is open.\n{{payment_link}}"
7. **Appointment confirmation or change:** "Hi {{first_name}}, confirming your appointment on {{date}} at {{time}}. Reply here if you need to change it."
8. **Review request (marketing type):** use the text in [M11 review-ask-service](../../M11-reviews-reputation/templates/review-ask-service.md).

Rules:
- Time-critical messages (1, 2, 7) may skip the quiet period, but not the quiet hours unless the job is in progress.
- Never write prices, diagnoses or promises in a status message.
- After 2 unanswered messages of types 3 to 6, the card offers "Call" instead of "Follow up".
- Check the line-break separator in the prefilled link on the real phone model before relying on it.
