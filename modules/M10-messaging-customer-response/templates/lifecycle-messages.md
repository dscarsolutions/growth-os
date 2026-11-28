# Lifecycle messages (M10-R08, M10-R10, M10-R11, M10-R16)

These are marketing messages. They need the consent in M10-R17 to R24, an unsubscribe or STOP, the business postal address (email), caps and quiet hours from [message-flow-spec.md](message-flow-spec.md), and wording approved once by exact version. Link-first: one short phrase, then the link on its own line. No invented urgency ("only 2 left" only if the stock count is true at send time). No discount unless the founder approved that discount for this flow.

## L1 Abandoned cart (max 2 messages)
Message 1, email, 1 hour after abandonment, only to a contact who gave an email and marketing or cart-recovery consent:
Subject: `You left something in your cart`
```
Hi {{first_name}},

Your cart is saved.

{{cart_url}}

{{item_names}}
Questions about sizing or shipping? Reply to this email.

{{business_name}}
{{business_postal_address}}
Unsubscribe: {{unsubscribe_url}}
```
Message 2, email, 24 hours later, only if no purchase and no reply:
Subject: `Still thinking it over?`
```
Hi {{first_name}},

Your cart is still saved.

{{cart_url}}

If sizing or shipping is the question, our guides are here: {{size_guide_url}} and {{shipping_url}}.

{{business_name}}
{{business_postal_address}}
Unsubscribe: {{unsubscribe_url}}
```
Stop conditions: purchase, reply, unsubscribe, 2 messages sent. No third message.

## L2 Post-purchase (care or fit tips, then review ask)
Message 1, email, delivered day + 2:
Subject: `Getting the most from your {{product_name}}`
```
Hi {{first_name}},

Care for your {{product_name}}:
{{approved_care_text}}

Fit guide and exchanges:
{{help_url}}

{{business_name}}
```
Message 2: the review ask in [M11 templates](../../M11-reviews-reputation/templates/review-ask-email.md), sent per M11-R02 timing, only once per order.

## L3 Winback (max 2 messages)
Eligibility: last order older than {{winback_days}} days (set in the flow spec), consent present, no open complaint.
Message 1:
Subject: `New at {{business_name}}`
```
Hi {{first_name}},

We added new pieces since your last order.

{{new_arrivals_url}}

{{business_name}}
{{business_postal_address}}
Unsubscribe: {{unsubscribe_url}}
```
Message 2, 7 days later, only if no click and no purchase:
Subject: `Should we keep in touch?`
```
Hi {{first_name}},

We have not heard from you for a while. If you would like to keep getting our emails, do nothing. If not, you can unsubscribe here:

{{unsubscribe_url}}

{{business_name}}
{{business_postal_address}}
```
After message 2 with no signal, the contact is suppressed from winback and moved to the sunset list (M10-R11).

## L4 Back-in-stock (1 message per request)
Only to people who asked to be notified for that item.
Email subject: `{{product_name}} is back in {{size}}`
```
Hi {{first_name}},

{{product_name}} in {{size}} is back in stock.

{{product_url}}

Stock is limited and we cannot hold items.
{{business_name}}
Unsubscribe from restock emails: {{unsubscribe_url}}
```
SMS version (only with SMS marketing consent):
```
{{business_name}}: {{product_name}} ({{size}}) is back.
{{product_url}}
Reply STOP to opt out.
```

## L5 Lead or DM follow-up (service business or wholesale; max 2 nudges)
Nudge 1:
```
Hi {{first_name}}, here is the form so we can look at your request:
{{form_url}}
```
Nudge 2, at least 3 days later:
```
Hi {{first_name}}, just checking in. Whenever you are ready:
{{form_url}}
```
After 2 unanswered nudges: stop. After 30 days with no signal move the contact to "Older" (M10-R11).

## Pre-launch check for any flow
- [ ] Consent source for every contact in the audience.
- [ ] Unsubscribe or STOP present and working.
- [ ] Postal address present (email).
- [ ] Caps, quiet hours, sunset set in the flow spec.
- [ ] Wording approved; content hash recorded.
- [ ] Change brief opened (metric, window, pass and fail rule).
- [ ] Row added to the automation registry with off switch.
