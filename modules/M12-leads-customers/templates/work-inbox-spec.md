# Work inbox specification: "what needs me now" (M12-R04)

Keep it simple. Prefer the native inbox or helpdesk with views before building anything. If a custom view is built, stop redesigning after two rounds unless a measured problem exists.

## Layout
- Top switch: **Obligations** (always first) / **Leads** / **Orders and returns**.
- Within each: two views (for example "Needs action" and "Waiting").
- Each card has exactly one button: follow up, call, schedule, ship, refund, reply.
- "Older (n)": leads over 30 days with no form and no signal. "Snoozed (n)". Both collapsed, never deleted.
- Load 15 at a time, newest or oldest first as stated per view; each tab keeps its place.

## Counts
- Every count equals the count of the underlying query. No hidden items, no padding.
- "Waiting" = the business asked and the customer has not replied since. One tap "they replied" moves the item back (the system cannot read private texts).

## Ordering
1. Obligations by age (oldest first).
2. Leads by triage category (templates/segments.md), then by age.

## Card content
- Name or id, what they need (quoted), reason for the category, age, last action, source class.
- No personal data beyond what the action needs.

## Tests
- Counts on the screen equal the query counts on a sampled day.
- Closing a lead removes it from every list and count at once.
- Reopening restores it with its forms.
