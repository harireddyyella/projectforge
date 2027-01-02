# ScoreLab

Estimate an exam score from similar practice records.

## Get started

From the folder containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/scores/ and run the example. Test with `node --test scores/test.mjs` on Node 22.

## Input and output

Use 5–150 anonymous records. Each score must be between 0 and 100. Choose fewer neighbours than records. Use plain CSV under 100 KB without headers, quotes or embedded commas. Column order is Record ID, attendance %, quiz %, assignment %, exam %. The first fictional example is `S01,90,84,82,86`. Inputs are saved locally after a successful run. Export the tables to CSV before changing settings.

## Algorithm

For each row, hold it out and predict its exam score from the k closest remaining rows by Euclidean distance. Compare the mean absolute error against predicting the other rows’ mean. The final query uses all rows. Ties use input order.

Trace data from index.html through shared.mjs into analyse in engine.mjs. The view in app.mjs displays and exports the same result.

## Lab

Compare k = 1, 3 and 5. Explain a case where a smaller neighbourhood increases error. Never use this sample model to grade or rank real students. Save two result files, describe which metric changed and add a regression test for an edge case.
