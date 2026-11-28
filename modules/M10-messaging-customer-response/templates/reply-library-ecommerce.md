# Reply library: e-commerce (M10-R02)

Fill the bracketed fields from `knowledge/` files. Every reply is first-person plural, plain, short and ends with one next step. No prices, discounts, delivery dates or stock promises unless the value is in `knowledge/offer-and-catalog-truth.md` or `knowledge/claims.md`. Each reply has an id; log the id used, never the customer's details.

Library version: ____  Approved by: DEC-____  Content hash: ____

## Intents

| Intent | Public comment reply | DM reply | Escalate? |
|---|---|---|---|
| ECOM-01 Sizing and fit | "Good question. The size guide is here: [size guide link]. If you are between sizes, message us and we will help." | "Thanks for asking! Our size guide is here: [size guide link]. If you tell us your height and usual size, we can suggest a fit. [one-line fit note from the product page]" | no |
| ECOM-02 Shipping time and cost | "Our shipping details are here: [shipping page link]." | "Thanks for asking. Shipping times and costs for your country are on this page: [shipping page link]. Tracking is sent by email when your order ships." | no |
| ECOM-03 Price or discount | "The current price is on the product page: [product link]. We do not take price requests in comments." | "Thanks for asking. The current price is on the product page: [product link]. We share any offers on our site and by email: [signup link]." | no (discount exceptions: yes) |
| ECOM-04 Stock and restock | "Thanks for asking! If your size is sold out, you can join the restock list on the product page: [product link]." | "Thanks for asking. If it shows sold out, you can join the restock list on the product page and we will email you if it returns: [product link]. We cannot promise a date." | no |
| ECOM-05 Order status | "Please send us a direct message with your order number and we will look it up." | "Thanks for getting in touch. Please reply with your order number (the one in your confirmation email) and we will check the status for you. Your tracking link is also in your shipping email." | no |
| ECOM-06 Returns and exchanges | "Our returns policy is here: [returns page link]." | "Sorry it was not quite right. Our returns and exchanges steps are here: [returns page link]. If you tell us your order number and what happened, we will help." | no (refund outside policy: yes) |
| ECOM-07 Materials, care, sustainability | "Materials and care are listed on each product page: [product link]." | "Thanks for asking. Materials and care are on the product page: [product link]. [Only the approved claim text, copied from claims]. If you need more detail, tell us what you want to know." | yes if the question asks about a claim not in claims |
| ECOM-08 Praise | "Thank you, we really appreciate it!" | none (praise gets no DM) | no |
| ECOM-09 Complaint, anger, damaged item | none (do not answer in public until the founder approves) | none from the library; send the holding line below, then escalate | **yes: always** |
| ECOM-10 Wholesale, collaboration, press | "Thanks for your interest! Please email [business email at example.com]." | "Thanks for your interest. Please email [business email at example.com] with a short description and we will reply." | yes |
| ECOM-11 Payment problem or fraud concern | none | "Sorry about that. Please email [business email at example.com] with your order number. We never ask for card details in messages." | yes |
| ECOM-12 Anything not in this list | none | "Thanks for your message. We have passed it to the team and will reply within [response window]." | yes |

## Holding line for escalated items
"Thank you for telling us. We are looking into this now and will reply personally within [response window]."

## Rules
- Reply once per item; do not edit a posted reply.
- Reply in the customer's language only if an approved translation exists in the version table; otherwise use the English reply and offer help.
- Never claim "sent you a DM" unless delivered (M10-R06).
- Never ask for card numbers, passwords or identity documents in a message.
- Add a row to the Missed log when a message arrives with an intent not listed; propose a new intent at the weekly review.
