# AirWindow

Review fine particle readings, rolling averages and pollution spikes. Use equally spaced samples. This exercise does not compute an official AQI or health guidance.

## Run and test

In the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/airlog/ and run `node --test airlog/test.mjs` in that folder with Node 22.

## Connect data

Use headerless plain CSV with these columns in order — Minute, PM2.5 (µg/m³), PM10 (µg/m³). Use whole time values and a distinct time per sensor. Example file:

```csv
0,10,25
5,16,28
10,65,98
15,55,88
20,40,60
25,12,35
```

Import and analyse manually, or click Watch CSV in a desktop browser supporting showOpenFilePicker over HTTPS or localhost. Keep the tab open. Configure your external logger to update the same file every few seconds with the latest 2–1,000 records, under 100 KB. The app polls every five seconds and saves successful inputs in this browser. Stop monitoring before editing. No device firmware, background alerts or hosted collector is included.

## Lab

Average consecutive PM2.5 samples over a full trailing window. Compare isolated peaks to persistent exceedances. Compare windows of two and four samples on the same trace. Compare the exported CSVs and add an edge case in test.mjs. The calculations live in engine.mjs and the file listener is in app.mjs.
