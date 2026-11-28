# Attention inbox and rules file

Every routine and agent writes one event per line to one append-only file (`knowledge/attention/events.log`). Triage reads events and writes one decision per event.

## Event format

```
event_id | timestamp_utc | source (routine or agent) | type | summary (one line) | link to evidence
```

## Triage outcomes

- `INTERRUPT_NOW`: tell the founder immediately.
- `EVENING_LIST`: add to the evening or morning digest.
- `HANDLE_MYSELF`: the AI handles it within its permissions and logs it.

## Tier 1: rules file (`knowledge/attention/rules.md`)

Rules are checked in order; the first match wins. A rule is added only from the founder's explicit words, with the DEC row id.

| # | Match (type, source, keywords) | Outcome | Added from (DEC) |
|---|---|---|---|
| 1 | type = security or permission change | INTERRUPT_NOW | |
| 2 | type = unapproved outward action found | INTERRUPT_NOW (freeze per M18-R04) | |
| 3 | type = order failure, payment failure or site outage | INTERRUPT_NOW | |
| 4 | type = approval request | EVENING_LIST | |
| 5 | type = routine report with no exceptions | HANDLE_MYSELF (log only) | |
| 6 | type = low stock below threshold | EVENING_LIST (INTERRUPT_NOW if the top SKU) | |

## Tier 2: unmatched events

Only events that match no rule go to a small cheap model with `prompts/attention-triage.md`. Log the model's decision and reason. Review the unmatched list weekly: propose new rules to the founder.

## Quiet hours

Hold every outcome except INTERRUPT_NOW for security, outage or money until the end of quiet hours (default 22:00 to 07:00 local time). Record the quiet hours in the authority matrix.

## Testing

Before relying on it, run a shadow test on at least 50 labelled events (real ones if you have them, otherwise synthetic, labelled as such). Report: trivial interruptions, precision and recall against your own labels and against an independent labeler. Read the limits of the test before trusting the numbers.
