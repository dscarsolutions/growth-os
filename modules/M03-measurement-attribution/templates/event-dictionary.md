# Event dictionary

One row per event. Names describe the visitor's intent, in lowercase with underscores. No personal data in any parameter. Every event is tested in the platform's debug view (evidence row).

| Event name | Intent | Trigger (exact action) | Fires when (confirmation rule) | Parameters | Placement labels | Dedupe rule | Conversion action? | Debug-view evidence (EV) |
|---|---|---|---|---|---|---|---|---|
| view_item | Looks at a product | Product page loads | On load | item_id, item_name, price, currency | product-page | Once per page view | No | |
| add_to_cart | Wants it | Add-to-cart button | After the cart confirms the item | item_id, quantity, value, currency | product-page, quick-add, collection | Once per click | No | |
| begin_checkout | Starts paying | Checkout page loads | On load | value, currency, items | cart, header | Once per session per cart | No | |
| purchase | Bought | Payment confirmed | Server-side confirmation or order-complete step | transaction_id (unique), value, currency, items | checkout | Same transaction_id is ignored | Yes | |
| generate_lead / form_submit | Asks for contact | Form submitted | Server accepted and stored the lead | form_id, lead_id (not the person's data) | header, footer, contact-page, service-page | Once per submission ID | Yes | |
| call_tap | Wants to phone | Tap on the phone link | On tap | placement | header, footer, contact-page, mobile-bar | Once per 10 seconds per placement | Yes | |
| text_tap | Wants to text | Tap on the text link | On tap | placement | as above | Same | Yes | |
| message_tap | Wants to message | Tap on a messaging link | On tap | channel, placement | as above | Same | Yes | |

## Rules
- No names, emails, phone numbers, addresses or free text in any parameter.
- Add an event only with a row here and a decision row if it is a conversion action.
- A purchase or lead event never fires on a button click alone.
- Placement labels come from this list; add new labels here first.
- Test: trigger once on the live site; see exactly one event in the debug view; save the evidence.
