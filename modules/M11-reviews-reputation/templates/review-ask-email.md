# Review ask: email (M11-R02)

Sent once per order, to every customer, with identical wording. No incentive, no suggested text, no star or sentiment words, one link straight to the public review page. Delayed (not skipped) while a complaint is open. Marketing-type: needs consent where required, the business postal address and an unsubscribe link; send inside quiet hours rules in the M10 flow spec.

Timing (e-commerce): delivery confirmed + [N] days of use (set per product line; apparel suggestion: 7 days, a starting value to test).

Subject: `How was your {{product_name}}?`

```
Hi {{first_name}},

Thank you for your order. If you have a minute, your honest feedback helps other shoppers decide.

Leave a review:
{{review_link}}

Thank you,
{{business_name}}
{{business_postal_address}}
Unsubscribe: {{unsubscribe_url}}
```

Checks before approval:
- [ ] No word from this list: discount, coupon, gift, free, win, entry, reward, points, refund, "5 stars", "five-star", "positive", "great review".
- [ ] No sentence telling the customer what to say.
- [ ] `{{review_link}}` is the public review page URL, not a form.
- [ ] Sent once per order; the flow stops after sending.
- [ ] Approved version hash recorded.
