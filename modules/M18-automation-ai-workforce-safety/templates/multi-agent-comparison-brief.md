# Multi-agent comparison brief

Use before adopting any second or third agent role. Pair with a change brief (M04).

```
Proposal ID:                     Date (UTC):
Measured bottleneck this addresses (metric, value, source, date):
Why one agent cannot clear it (evidence):
Proposed roles (at most 3): coordinator (talks to the founder) | task worker(s) | independent reviewer
Cost cap per task:               Machine dependence (what must be on):

COMPARISON DESIGN (fixed before running)
- Task set: 10 real tasks from the last 30 days (list IDs). Same tasks, same inputs, same time limit for both setups.
- Setup A: one agent with the current instructions.
- Setup B: the proposed team.
- Scoring: blind. A judge from a different model family scores each answer with a written rubric (list the criteria and points), labels randomised.
- Repeat: run Setup A twice on the same tasks to measure judge and run noise.
- Measures: rubric score per task, cost per task, elapsed time, founder minutes needed.

PASS RULE (written before the run)
- Setup B beats Setup A in mean score by more than the measured noise, at cost per task no higher than the cap, and does not need more founder minutes.
FAIL RULE
- Otherwise stay with one agent; record LOCAL-REJECTED or LOCAL-OBSERVED.

RESULTS (after the run)
| Task | Score A | Score A (repeat) | Score B | Cost A | Cost B |
|---|---|---|---|---|---|
Mean A: ___ ; noise (A vs A repeat): ___ ; mean B: ___ ; cost per task A: ___ , B: ___
Decision: adopt | do not adopt | adopt reviewer role only
Live read-back window (4 weeks): metric ___ ; result ___
```
