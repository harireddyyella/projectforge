# GridBalance

Reconcile feeder and downstream meter totals and investigate persistent discrepancies. Flags are investigation prompts. Meter errors and technical losses can also explain gaps.

## Run and test

In the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/meterlog/ and run `node --test meterlog/test.mjs` in that folder with Node 22.

## Connect data

Use headerless plain CSV with these columns in order — Interval number, feeder kWh, metered kWh. Use whole time values and a distinct time per sensor. Example file:

```csv
1,100,98
2,110,92
3,120,94
4,90,89
5,98,101
6,100,96
```

Import and analyse manually, or click Watch CSV in a desktop browser supporting showOpenFilePicker over HTTPS or localhost. Keep the tab open. Configure your external logger to update the same file every few seconds with the latest 2–1,000 records, under 100 KB. The app polls every five seconds and saves successful inputs in this browser. Stop monitoring before editing. No device firmware, background alerts or hosted collector is included.

## Lab

Compute the energy gap as a percentage of feeder input. Consecutive above-threshold intervals trigger review. Missing intervals reset the streak. Insert a missing interval and explain why an alert disappears. Compare the exported CSVs and add an edge case in test.mjs. The calculations live in engine.mjs and the file listener is in app.mjs.
