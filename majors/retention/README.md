# StudyBridge

Explore similarities between fictional attendance histories and past course withdrawals. Use invented records only. Do not make decisions about real students. Missing context and bias can invalidate the results.

## Run

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/retention/ in Chrome. Run `node --test retention/test.mjs` with Node 22.

## Input

Use headerless CSV under 100 KB. Columns in order — Anonymous alias, attendance %, assignments %, consecutive absences, withdrew (0/1). Use unique identifiers. The fictional sample in engine.mjs begins with `S1,90,96,0,0`. Successful inputs persist in local storage. Export your results before changing parameters.

## Method

Use the first 70% of rows as references. Compare attendance, completion and capped consecutive absence rates with Euclidean distance. The score is the fraction of nearest neighbours who withdrew. See engine.mjs for the training and evaluation logic, app.mjs for the report and shared.mjs for import and export.

## Assignment

Compare three and five neighbours. Examine false positives and discuss why historical labels might be biased. Keep a separate dataset for final validation after choosing parameters. Document model limitations and add a regression test.
