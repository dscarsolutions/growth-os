# "Not measured" row format

`metrics/readings.csv` has the columns `date,metric,value,source,note`. Append-only. When a metric could not be read, write the value `not-measured`. Never write 0 for an unmeasured metric. The note states the reason and the fix date.

## Rules
- `date`: the date the reading was due, `YYYY-MM-DD` (UTC).
- `metric`: the metric name exactly as in the measurement plan.
- `value`: a number, or `not-measured`.
- `source`: the export file path under `evidence/artefacts/`, or the API name. For `not-measured` write `none`.
- `note`: for `not-measured`, `reason: <why>; fix: <what>; fix date: <YYYY-MM-DD>`.
- Never edit a row. If a number was wrong, append a new row with the corrected value and a note that cites the old row's date.

## Examples
```
date,metric,value,source,note
2027-03-08,orders,14,evidence/artefacts/20270308-orders.csv,
2027-03-08,conversion_rate,not-measured,none,reason: analytics property not yet created; fix: founder to create property; fix date: 2027-03-12
2027-03-08,unknown_source_share,0.42,evidence/artefacts/20270308-orders.csv,42% of orders have no source in any class
2027-03-15,ad_roas,not-measured,none,reason: no ads running; fix: n/a until M14 gate passes; fix date: -
```

## Lint expectations (RI11)
- A value of `0` with `source` equal to `none` is an error.
- `not-measured` with an empty note, or with no fix date, is an error.
- A source that is a typed number with no file is flagged as low confidence.
