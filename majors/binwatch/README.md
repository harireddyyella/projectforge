# BinWatch

Forecast when bins will reach a pickup threshold and identify collection events. Supply at least two readings for each bin. Estimates assume a steady fill rate after the latest drop.

## Run and test

In the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/binwatch/ and run `node --test binwatch/test.mjs` in that folder with Node 22.

## Connect data

Use headerless plain CSV with these columns in order — Hour, bin ID, fill (%). Use whole time values and a distinct time per sensor. Example file:

```csv
0,Gate,30
0,Lab,95
0,Hall,40
2,Gate,55
2,Lab,10
2,Hall,45
4,Gate,85
4,Lab,12
4,Hall,60
```

Import and analyse manually, or click Watch CSV in a desktop browser supporting showOpenFilePicker over HTTPS or localhost. Keep the tab open. Configure your external logger to update the same file every few seconds with the latest 2–1,000 records, under 100 KB. The app polls every five seconds and saves successful inputs in this browser. Stop monitoring before editing. No device firmware, background alerts or hosted collector is included.

## Lab

A drop in fill starts a new segment. Use the first and latest values of that segment to estimate hours to pickup. Add a post-collection measurement and check the next pickup estimate. Compare the exported CSVs and add an edge case in test.mjs. The calculations live in engine.mjs and the file listener is in app.mjs.
