# BinRoute

Plan a pickup route using bin fill levels and truck capacity.

## Get started

From the folder containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/collection/ and run the example. Test with `node --test collection/test.mjs` on Node 22.

## Input and output

Use up to 100 distinct bins. Coordinates are local kilometres, within ±1000. The truck collects whole loads and returns to unload. Use plain CSV under 100 KB without headers, quotes or embedded commas. Column order is Bin ID, X km, Y km, fill %, full weight kg. The first fictional example is `Gate,1,2,85,120`. Inputs are saved locally after a successful run. Export the tables to CSV before changing settings.

## Algorithm

Estimate weight as fill fraction times full weight. At each stop choose the nearest eligible bin that fits. When none fit, return to the depot for a fresh trip. Flag oversized loads. Compare total straight-line distance with collecting each bin separately.

Trace data from index.html through shared.mjs into analyse in engine.mjs. The view in app.mjs displays and exports the same result.

## Lab

Move the depot and vary capacity. Identify a layout where nearest-first misses a shorter route. This is a simulation with manual readings, without road or sensor connections. Save two result files, describe which metric changed and add a regression test for an edge case.
