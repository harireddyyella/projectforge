# WaterLog

Compare water sensor readings across sampling sites and flag deviations from your lab limits. Lab thresholds are illustrative. This dashboard cannot establish drinking water safety.

## Run and test

In the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/waterlog/ and run `node --test waterlog/test.mjs` in that folder with Node 22.

## Connect data

Use headerless plain CSV with these columns in order — Minute, site, pH, turbidity (NTU), conductivity (µS/cm). Use whole time values and a distinct time per sensor. Example file:

```csv
0,East,6.5,3,650
0,West,7,2,550
10,East,5.5,5,680
10,West,7.1,2,730
20,East,7.1,3,600
20,West,7,2,780
```

Import and analyse manually, or click Watch CSV in a desktop browser supporting showOpenFilePicker over HTTPS or localhost. Keep the tab open. Configure your external logger to update the same file every few seconds with the latest 2–1,000 records, under 100 KB. The app polls every five seconds and saves successful inputs in this browser. Stop monitoring before editing. No device firmware, background alerts or hosted collector is included.

## Lab

Track which parameters exceed their configured bounds and compare the latest reading per location. Add another site and test readings exactly on each boundary. Compare the exported CSVs and add an edge case in test.mjs. The calculations live in engine.mjs and the file listener is in app.mjs.
