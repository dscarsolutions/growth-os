# Worked example: Kestrel Apparel, customers, orders and obligations (M12)

*Synthetic example.* Kestrel Apparel is a from-zero online clothing brand with a store platform, a helpdesk inbox and a spreadsheet of wholesale enquiries. Main constraint: inventory (three styles sell out in each drop), then demand.

1. **System of record (R14).** The store platform's customer and order tools are the record for customers and orders; the helpdesk holds conversations; the wholesale spreadsheet is replaced by a "wholesale" tag plus the wholesale form. Written in `knowledge/systems-map.md`.
2. **Lifecycle (R01).** Leads are: abandoned checkouts, DMs with questions, wholesale and creator enquiries. A customer exists only after a paid order. Close reasons: price, size or stock, shipping cost or time, no response, not a fit, duplicate, entered in error.
3. **Entry-point tests (R07).** Five entry points tested with synthetic submissions (contact form, wholesale form, newsletter, returns form, checkout). Result: the returns form posts to an old inbox that nobody reads. Fixed: it now creates a helpdesk ticket with source "returns form"; re-tested and logged.
4. **Customer record (R16).** Consent stored separately for email marketing, SMS marketing and transactional SMS. The store's default checkout checkbox was pre-ticked; the founder switches it off (M10-R19). No card data is stored; payments run through the payment provider's checkout (R18).
5. **Order states and promises.** Ship within 3 business days; pre-orders carry a dated window "ships 12 to 26 of next month"; refund within 5 business days of a received return.
6. **Obligations sweep (R06, R19).** Day 1 sweep: 214 orders read, 9 paid and unshipped, of which 3 are past the promise window (two waiting on a sold-out size, one on a payment review), 2 pre-orders with no update for 16 days, 1 return received 8 days ago with no refund. Total 6 over threshold; all go to the founder card first, above 14 open wholesale and DM leads. Actions: delay notices with new dates and a cancel option for the two stock cases, an update to the pre-orders, the refund issued. The next day: 1 over threshold.
7. **Segments (R05).** New, repeat, lapsed (no order for 120 days, a starting value), wholesale, at risk. Each customer record shows the reason. One override logged: a repeat customer set to "at risk" by the founder after a complaint call.
8. **Repeat purchase (R16, HYP).** First cohort of 90 new customers; 90-day rate not yet readable ("too early", rate so far 6 of 90 with a median 41 days to second order). A change brief (CHG-0012) sets a 10% holdout to test the post-purchase flow, with the pass rule written before launch.
9. **Agents (R12).** A reporting agent gets a read-only key; phones and emails masked in results; audit rows kept.

What this shows: leads versus customers for a store, a form that quietly posted to the wrong inbox, the obligations queue ahead of leads, honest "too early" instead of a made-up rate.
