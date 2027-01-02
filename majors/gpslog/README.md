# RouteTrace

Replay a vehicle trail, measure distance and check time outside a depot radius. Use fictional coordinates or logs you have permission to process. The browser saves submitted inputs.

## Run and test

In the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/gpslog/ and run `node --test gpslog/test.mjs` in that folder with Node 22.

## Connect data

Use headerless plain CSV with these columns in order — Elapsed seconds, latitude, longitude. Use whole time values and a distinct time per sensor. Example file:

```csv
0,17.4,78.5
60,17.404,78.503
180,17.414,78.508
300,17.423,78.51
480,17.408,78.505
600,17.401,78.5
```

Import and analyse manually, or click Watch CSV in a desktop browser supporting showOpenFilePicker over HTTPS or localhost. Keep the tab open. Configure your external logger to update the same file every few seconds with the latest 2–1,000 records, under 100 KB. The app polls every five seconds and saves successful inputs in this browser. Stop monitoring before editing. No device firmware, background alerts or hosted collector is included.

## Lab

Haversine distance on a spherical Earth estimates segment lengths. Calculate speed from time differences and flag depot boundary transitions. Outside time assumes each reading holds until the next observation. Move the depot and count crossings while checking total distance remains constant. Compare the exported CSVs and add an edge case in test.mjs. The calculations live in engine.mjs and the file listener is in app.mjs.
