# MixMap

Build a playlist from the characteristics of a favourite track.

## Get started

From the folder containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/mix/ and run the example. Test with `node --test mix/test.mjs` on Node 22.

## Input and output

Enter 2–200 metadata rows with unique IDs and a tempo of 40–240 BPM. Use the exact ID of one row. This app recommends titles only. Use plain CSV under 100 KB without headers, quotes or embedded commas. Column order is ID, title, artist, genre, BPM, energy (0–100), mood (0–100). The first fictional example is `T1,Coral,Noon,Pop,110,70,82`. Inputs are saved locally after a successful run. Export the tables to CSV before changing settings.

## Algorithm

Rank by weighted similarity using genre (40%), tempo (20%), energy (20%) and mood (20%). At each step subtract the variety setting from the score of any artist already selected, including the seed artist. Break ties in input order.

Trace data from index.html through shared.mjs into analyse in engine.mjs. The view in app.mjs displays and exports the same result.

## Lab

Try 0 and 80 for variety. Compare unique artists and mean similarity, then change the feature weights and test whether the first recommendation changes. Save two result files, describe which metric changed and add a regression test for an edge case.
