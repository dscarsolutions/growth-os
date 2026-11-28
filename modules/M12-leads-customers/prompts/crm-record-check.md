# Prompt: CRM record check (M12-R01, M12-R02, M12-R07, M12-R15)

Run weekly through the scoped read-only connector (masked output).

```
Check the integrity of the customer and lead records for [business name]. Use the masked read tools only.

Checks (report a count and up to 5 example ids for each; ids only):
1. Customers with no order, booking or signed deal.
2. Open leads that share a phone or email with another open lead.
3. Leads closed without a close reason, or with a reason not in the fixed list.
4. Contacts created in the last 30 days with no consent fields (per channel) or with consent missing source or timestamp.
5. Orders paid and not shipped past their promise window.
6. Records with no source, and records whose source is "Unknown" counted separately (Unknown is not zero).
7. Records imported without an import label.
8. Free-text notes that appear to contain a card number (13 to 19 digits), a government ID or a password.
9. Entry points with no record in the last 14 days (compare with the form test log).
10. Segment or triage reason missing on any record.

Return a table (check, count, example ids, severity: fix today / fix this week / note) and the fixes proposed. Do not change any record.
```
