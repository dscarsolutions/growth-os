# Prompt: repeat purchase read (M12-R16)

```
Prepare the monthly repeat-purchase read for [business name].

Inputs: orders export (customer id, order date, order total in integer cents, currency, status), refunds, the list of test and internal orders to exclude.

Method:
1. Exclude test orders, internal orders, cancelled and fully refunded orders.
2. Define cohorts by the month of each customer's first order.
3. For each cohort that is at least 90 days old: repeat rate = customers who placed a second order within 90 days of their first order ÷ customers in the cohort. Show the numerator and denominator.
4. For cohorts less than 90 days old, write "too early" and show the rate so far with its age.
5. Show median days to second order for those who reordered.
6. If a lifecycle flow with a holdout exists, compare flow group and holdout group on the same measure, with counts. Do not claim an effect from fewer than 100 customers per group; write "inconclusive".
7. Separate imported history from native orders.
8. Write the readings lines (date,metric,value,source,note) for metrics/readings.csv. Use not-measured with a reason when data is missing; never 0.

Return the cohort table, the readings lines and one sentence on whether the post-purchase flow decision (M10-R16) needs a test.
```
