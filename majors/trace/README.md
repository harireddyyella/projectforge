# TraceLab

Play a sorting trace, compare three algorithms and follow a binary search on the sorted output.

## Setup

Extract the source. From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/trace/ and run `node --test trace/test.mjs` using Node 22. In the combined ZIP or repository use the majors folder. No dependency install is required. Catalog and download links use hosted paths.

## Build and verify

Start with the sample and analyse function in engine.mjs. Connect the named fields in index.html to the renderer in app.mjs. The shared setup helper stores successful submissions under pf.trace.v1 in browser storage. Imports are plain text up to 100 KB. Submit the sample to replace saved data.

Tag each input with its original index. Store a snapshot after comparisons and swaps or a whole merge. Use adjacent swaps for insertion sort, a max heap for heap sort and a temporary buffer for merge sort. Count key comparisons and main-array assignments only. A swap writes two cells. Temporary storage and loop tests are excluded. Snapshot storage adds overhead so these operation counts are more meaningful than playback time.

Append binary search probes for the selected output. Equal keys may yield any matching index. Inspect the last step and check the result against the sorted array. Compare original indices in the CSV to verify observed stability. For 4,3,2,1 insertion sort should make six comparisons and twelve writes.

## Experiment

Compare ordered, reversed and nearly sorted inputs. Plot the number of writes and comparisons against input size. Find an example where heap sort reverses two equal keys. Submit the test data, exported results and code with a brief analysis of limitations.
