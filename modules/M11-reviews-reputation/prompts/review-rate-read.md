# Prompt: monthly review-rate read (M11-R03)

```
Prepare the monthly review read for [business name].

Inputs: the review ask log for the month, platform review counts at start and end of the month (with source), the orders or jobs export, the flow's send log.

Steps:
1. For each platform: reviews received (end count minus start count, adjusted for removals you can see), rating.
2. Eligible customers (every completed order or job in the month, minus none excluded except those with a recorded delay).
3. Asks sent (from the tool's send log, not from the plan).
4. Compute send rate, response rate and review rate. Show numerators and denominators.
5. If send rate is below 100% of eligible, list the causes found (consent missing, flow error, no contact route, delayed for complaint) with counts before suggesting any change to the wording.
6. Compare with the competitor benchmark and the last month. Say "too early" if there are fewer than 10 asks.
7. Propose at most one test (timing or channel), with metric, window and pass rule, as a change brief draft.
8. Write the readings lines for metrics/readings.csv. Never write 0 for an unread value; use not-measured with the reason.

Return: a small table and the proposed test or "no test".
```
