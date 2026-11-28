# Transactional messages (M10-R15, M10-R16)

Send automatically, one message per event, once the wording is approved by exact version. Email first. SMS only with transactional consent (M10-R19). Transactional messages carry no promotion beyond a single neutral line. Link-first (M10-R08). Placeholders in `{{double braces}}` are filled by the store platform; a message with an unfilled placeholder must not send (add a test).

## T1 Order confirmation (email, immediately)
Subject: `We have your order {{order_number}}`
```
Hi {{first_name}},

Thank you for your order {{order_number}}.

Items: {{item_list}}
Total: {{order_total}}
Shipping to: {{shipping_city_and_country}}
Expected dispatch: {{dispatch_window}}

View your order:
{{order_status_url}}

Questions? Reply to this email.
{{business_name}}
{{business_postal_address}}
```

## T2 Shipping confirmation (email, and SMS if consented, when the label is created)
Email subject: `Your order {{order_number}} has shipped`
```
Hi {{first_name}},

Your order {{order_number}} is on its way with {{carrier}}.

Track it:
{{tracking_url}}

{{business_name}}
```
SMS (only with transactional consent; one message):
```
{{business_name}}: your order {{order_number}} has shipped.
{{tracking_url}}
Reply STOP to opt out of texts.
```

## T3 Delivered (email, when the carrier reports delivery)
Subject: `Your order {{order_number}} was delivered`
```
Hi {{first_name}},

The carrier reports that your order {{order_number}} was delivered.
If something is wrong, tell us:
{{help_url}}

{{business_name}}
```

## T4 Delay notice (email, and SMS if consented, when dispatch or delivery passes the promised date)
Subject: `An update on your order {{order_number}}`
```
Hi {{first_name}},

Your order {{order_number}} is running late. {{reason_one_line}}.
New expected date: {{new_date}}.

You can keep your order, or cancel it for a full refund:
{{order_status_url}}

Sorry for the wait.
{{business_name}}
```
Rule: use the delay notice only with a date the stock or carrier supports; if there is no date, say "we will update you by {{date_of_next_update}}". When shipment is later than the promised or 30-day period, see M12-R19 (mail-order rule).

## T5 Refund processed (email, when the refund is issued)
Subject: `Your refund for order {{order_number}}`
```
Hi {{first_name}},

We have refunded {{refund_amount}} for order {{order_number}} to your original payment method. It can take {{refund_window}} to appear.

{{business_name}}
```

## T6 Pre-order status (email, when the order is placed and at each stage change)
Subject: `Your pre-order {{order_number}}`
```
Hi {{first_name}},

Your pre-order {{order_number}} is confirmed. Expected ship window: {{ship_window}}.
We will email you when it ships.

Track status:
{{order_status_url}}

{{business_name}}
```

## Test record (store each run)
| Message | Test order id | Sent at (UTC) | Received at (UTC) | Placeholders all filled? | Links work? | Result |
|---|---|---|---|---|---|---|
