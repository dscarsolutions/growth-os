# Levels and gates

| Gate | Meaning | File |
|---|---|---|
| G0 | Initialised: discovery D0–D7 complete | [G0.md](G0.md) |
| P1 | Foundations complete: measurement closed-loop, truth, working paths, safe automation | [P1.md](P1.md) |
| P2 | Growth engine running and measured | [P2.md](P2.md) |
| P3 | Advanced mechanisms (an entry rule, not a finish line) | [P3.md](P3.md) |
| — | The order of work across modules at each level | [ROADMAP.md](ROADMAP.md) |

## How gates work
1. The AI may start the next level only when **every** criterion of the current gate passes and `node tools/verify.mjs` is clean.
2. Each criterion is checked from files and evidence rows, never from memory or a claim. Record the gate check as `reviews/gate-<level>-YYYYMMDD.md` listing each criterion with its `EV` row, and set `plan/LEVEL.md`.
3. Criteria for modules not activated at D5 are marked `n/a` with the activation reason.
4. A gate check is reviewed by a fresh session (independent review) before the level changes.
5. A level can be lost: if a later weekly review finds a passed criterion failing, the AI records it, fixes it first, and does not count new-level work as progress until it passes again.
