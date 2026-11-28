# Prompt: weekly speed-to-response report (M10-R12)

```
Prepare the weekly speed-to-response report for [business name].

Inputs: inbox export for the last 7 days (per channel: thread start time, first human or library reply time, whether high-intent), the response-time target file, last week's report.

Steps:
1. For each channel compute: items, median hours to first reply, share replied within target, oldest unanswered item age. Business hours only if the target says so. Automatic first-message replies do not count.
2. Separate high-intent items and report them first.
3. If the export is missing, write "not-measured" with the reason and a fix date. Never write 0.
4. Compare with last week. If the number of high-intent items waiting beyond target rose two weeks in a row, say so and recommend one capacity decision (more hours, narrower offer, pause an acquisition source, change the target). Do not produce another ranked list as the recommendation.
5. Append the readings to metrics/readings.csv in the format date,metric,value,source,note.

Return a table (channel, items, median hours, within target, oldest), the high-intent line, and one recommendation with a yes/no question for the founder.
```
