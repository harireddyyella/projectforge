# RollCall

Reconcile reader scans with a roster, mark late arrivals and isolate unknown tags. Use anonymous test IDs. A scan alone cannot verify the identity of the student.

## Run and test

In the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/rfidlog/ and run `node --test rfidlog/test.mjs` in that folder with Node 22.

## Connect data

Use headerless plain CSV with these columns in order — Elapsed seconds from class start, tag ID. Use whole time values and a distinct time per sensor. Example file:

```csv
15,R1
30,R2
40,R2
90,Visitor
300,R3
480,R4
```

Import and analyse manually, or click Watch CSV in a desktop browser supporting showOpenFilePicker over HTTPS or localhost. Keep the tab open. Configure your external logger to update the same file every few seconds with the latest 2–1,000 records, under 100 KB. The app polls every five seconds and saves successful inputs in this browser. Stop monitoring before editing. No device firmware, background alerts or hosted collector is included.

## Lab

Use the earliest scan per known tag. Repeated scans count once, missing tags are absent and unmatched tags appear separately. Move the cutoff and explain how duplicate and unknown tags affect attendance. Compare the exported CSVs and add an edge case in test.mjs. The calculations live in engine.mjs and the file listener is in app.mjs.
