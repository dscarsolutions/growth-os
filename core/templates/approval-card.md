# Approval card (one decision per card)

> Send one card per decision. Recommendation first. The founder should be able to answer yes or no in one line. Never bundle two decisions. Never ask what the record or a tool can answer. Respect quiet hours and the cards-per-week cap in `knowledge/authority-matrix.md`.

---
**Decision: <what, in six words or fewer>** · Card ID: CARD-YYYYMMDD-N

**Recommendation:** <Approve | Reject | Wait>. <one sentence why>

**What happens if you approve:** <the exact action, the asset, the cost, who does it, when>

**What happens if you reject or wait:** <consequence>

**Exact version you are approving:** <commit SHA, draft ID or content hash> · Preview: <link or file path>

**Checks already done:** reviewed by <fresh context/other model> (EV-0000) · claims check passed (EV-0000) · privacy check passed (EV-0000) · change brief CHG-0000

**Risk and rollback:** <what could go wrong; how to undo; time to undo>

**Cost and limit:** <amount, count, end date>, or none

**Reply:** `yes` or `no` (or one line of edits)
---

## After the reply (AI does)
1. Copy the founder's exact words and time into today's project log.
2. Write the ledger row: `decision` for a choice, `permission` for repeatable bounded action.
3. Write an `approval` EV row that quotes the words and names the exact version above.
4. If the version changed after the approval, discard the approval and send a new card.
5. Do the action, then run the live check (`procedures/publish-approval.md`).

## Status table format (for catch-ups; use instead of prose)
| Project | Stage reached (with EV) | Truly live | Blocked | Waiting on founder |
|---|---|---|---|---|
