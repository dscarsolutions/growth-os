---
name: timezone-checks
description: Use whenever a date, time, deadline, schedule or "today" appears in work. Prevents wrong-day and wrong-hour errors across the founder's, customers' and platforms' time zones.
module: M01
label: D-IMPLEMENTED
---
# Time zone checks

## When to use
- Scheduling posts, emails, ads or automations; stating deadlines; setting quiet hours; reading daily metrics; writing log timestamps.

## Inputs
- The founder's time zone and business hours (from `knowledge/` or `memory/DECISIONS.md`).
- The audience's time zone(s).
- The reporting time zone of each platform (analytics, ads, store).

## Steps
1. Fetch the current date and time from the system clock or a tool; never assume it from earlier in the chat. **Why:** the AI's sense of "today" goes stale across sessions.
2. Write all log, ledger and evidence timestamps in UTC (`YYYY-MM-DDTHH:MMZ`). **Why:** one clock makes the record sortable and unambiguous.
3. When speaking to the founder, convert to their local time and name the zone ("5 pm Eastern"). **Why:** unlabelled times cause missed or wrong-hour actions.
4. For every schedule, write the time in the audience's zone and in UTC, and check daylight-saving changes inside the window. **Why:** a schedule that shifts an hour twice a year reaches people at the wrong time.
5. Check which zone each reporting platform uses before comparing days between tools. **Why:** two tools can put the same order on different days.
6. Check quiet hours for any message that reaches a person; hold it until allowed. **Why:** a message at the wrong hour harms trust and may break rules.
7. For ranges, state whether the end is inclusive or exclusive. **Why:** off-by-one days corrupt measurement windows.

## Pitfalls
- Using the machine's local time in logs.
- "Tomorrow" or "tonight" without a date.
- Comparing a daily metric across tools in different zones.
- Ignoring a daylight-saving change inside a measurement window.

## Checks before done or sending
- [ ] Time fetched from a clock this session.
- [ ] Logs in UTC; founder-facing times local and labelled.
- [ ] Schedules show audience zone and UTC.
- [ ] Reporting zone of each source known.
- [ ] Quiet hours respected.

## Scope limits
- Verifies that times are stated correctly. Does not decide when to send.

## Output
Timestamps like `2027-03-14T15:30Z (11:30 am Eastern)` and a one-line note of any zone mismatch found.
