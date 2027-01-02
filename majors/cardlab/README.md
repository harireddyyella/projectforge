# CardLab

Train a card transaction classifier and inspect the biggest contributors to a review flag. Use synthetic examples only. This classroom model cannot verify fraud or authorize a transaction.

## Run

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/cardlab/ in Chrome. Run `node --test cardlab/test.mjs` with Node 22.

## Input

Use headerless CSV under 100 KB. Columns in order — Transaction alias, amount, distance km, hourly count, new device (0/1), flagged label (0/1). Use unique identifiers. The fictional sample in engine.mjs begins with `C1,210,3,1,0,0`. Successful inputs persist in local storage. Export your results before changing parameters.

## Method

Train on the first 70% of rows. Standardize log amount, log distance, count and new-device flag using only training data. Fit a regularized logistic model by gradient descent. Inspect signed contributions to log odds. See engine.mjs for the training and evaluation logic, app.mjs for the report and shared.mjs for import and export.

## Assignment

Raise the threshold and compare missed cases against false alarms. Keep a separate dataset for final validation after choosing parameters. Document model limitations and add a regression test.
