# Change-brief gate: no unmeasured marketing change

Applies to every public or marketing change: website or store pages, product pages and titles, listings and profiles, ads, email and SMS flows, prices shown to customers, social profile changes, offers.

## Before the change
Write `changes/CHG-nnnn-<slug>/BRIEF.md` (template `core/templates/change-brief.md`) with:
- **asset** (URL or asset ID) and **metric**;
- **baseline** reading with its source and date;
- **expected effect**, labelled as an estimate;
- **window** (start and end dates) long enough for the metric to move;
- **pass rule** and **fail rule**, fixed before the change;
- **rollback**;
- **approval** (`DEC` row) when the authority matrix requires one.

## Rules
1. **One change per asset per window.** Two `live` briefs on the same asset with overlapping windows are refused, because the read-back could not tell them apart. `[D-IMPLEMENTED]`
2. **Read-back is required** after the window: `READBACK.md` with the reading, its source, the result (pass, fail, inconclusive) and the local label it earns (`LOCAL-PROVEN`, `LOCAL-OBSERVED`, `LOCAL-REJECTED` or none).
3. **A change made without a brief is recorded in `changes/UNMEASURED.md`** with the reason, and is **never counted as progress** in any review or level gate.
4. **No credit before the window closes.** `[D-OBSERVED]` Source business (a local mobile service business, 2026): ranking gains were credited to recent changes before any measurement window had closed, and could not be separated from other changes made the same week.
5. A read-back that is overdue (window ended, no read-back) fails `verify`.

Taught in depth in [M04 Change management and experiments](../modules/M04-change-management-experiments/MODULE.md).
