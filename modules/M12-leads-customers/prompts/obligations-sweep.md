# Prompt: daily obligations sweep (M12-R06, M12-R19)

```
Run the obligations sweep for [business name]. Read-only on customer records except adding escalation notes.

Inputs: orders (state, paid date, promise window, last update sent), invoices and payments, return records, open complaints, the obligations queue file, the thresholds.

Steps:
1. Query for every item in these types and count them (the counts must equal the query counts):
   a. Paid and not fulfilled past, or within 3 days of, the promise window.
   b. Pre-orders with no update within the update promise.
   c. Returns received with no refund within the refund window.
   d. Replacements promised and not shipped.
   e. Paid services, diagnostics or deposits with no estimate, appointment or follow-up after 3 days.
   f. Promises the business made (callbacks, quotes, replies) past their date.
2. For each item, collect the missing facts from the records before asking anyone. Write what you found and what is still missing.
3. For every item older than its threshold, mark it for escalation and write one line the founder can act on: what is owed, to whom (customer id, not name), how long, the proposed next action, the cost of acting.
4. For US orders shipping late, check the delay-notice rule (M12-R19): is a delay notice due before the deadline? If yes, list it.
5. Order the queue: paid-but-unfulfilled first, then promised-overdue, then customers waiting, then high-intent leads, then other leads.
6. Output counts only in the repository log: total, over threshold, new, resolved, oldest age. No names, contact details or message text.
7. Never message customers from this sweep. Drafts go to the inbox owner under the authority matrix.

Return the updated queue table, the sweep log row and the escalation lines.
```
