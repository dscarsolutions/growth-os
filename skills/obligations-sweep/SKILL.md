---
name: obligations-sweep
description: Use every night or morning to find promises the business has not kept: submitted forms with no reply, paid orders with nothing sent, quotes awaiting answer. Produces a queue of obligations with owners.
module: M12
label: D-OBSERVED
---
# Obligations sweep

## When to use
- On a fixed daily schedule, and after any outage of forms, checkout or inbox.

## Inputs
- Form submissions, orders and payments, quote requests, enquiries from all channels (exports).
- The CRM statuses and the reply log.
- Service levels in `knowledge/customer-messaging.md` (for example reply within a stated time; shipped within a stated time).

## Steps
1. List everything received since the last sweep from the source systems, not from the CRM alone. **Why:** if the CRM missed it, the CRM cannot show it.
2. Match each item to a reply, shipment, quote or booking record. **Why:** unmatched items are obligations.
3. Apply the paid-without-fulfilment rule: any payment with no confirmation, shipment, appointment or estimate within the stated time is urgent. **Why:** a paid customer who hears nothing is the costliest failure.
4. Apply the form rule: any submitted form with no human or approved automated reply within the stated time is listed. **Why:** forms fail silently.
5. Sort the queue by urgency (paid first, then oldest) and assign an owner and a due time to each row. **Why:** unowned items are not worked.
6. Draft the replies or actions; sends follow the authority matrix. **Why:** speed must not skip permission.
7. Check also for the opposite failure: an automated reply or sweep that sent twice, or late. Log send times. **Why:** a sweep pushed hours late is a failure too.
8. Save the sweep output with timestamp and counts; append to the evidence ledger when it found failures. **Why:** repeated misses show a broken path.

## Pitfalls
- Source business (a local mobile service business, 2026): the daily check found real misses (a sweep that ran 6.6 hours late, drafts with wrong subjects); whether items were then fixed was not tracked. Track closure, not just detection.
- Counting only CRM records.
- A queue that grows every day and nobody owns.
- Sweeping without testing the form path itself.

## Checks before done or sending
- [ ] Source systems read, not only the CRM.
- [ ] Paid and form rules applied.
- [ ] Each row has owner and due time.
- [ ] Sweep timestamp within schedule.
- [ ] Closure tracked next day.

## Scope limits
- Detects and drafts. Does not send without authority.

## Output
An obligations queue: item, source, age, owner, due, action, status. And counts: received, matched, open.
