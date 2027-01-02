# Transfer Lab

Compare a practice transfer with labeled historical examples and inspect risk signals. Use fictional indicators only. Do not supply payment details or rely on model output for payment decisions.

## Run

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/upilab/ in Chrome. Run `node --test upilab/test.mjs` with Node 22.

## Input

Use headerless CSV under 100 KB. Columns in order — Alias, first payee, collect request, unusual amount, new device, flagged label (all flags 0 or 1). Use unique identifiers. The fictional sample in engine.mjs begins with `P1,1,0,0,0,0`. Successful inputs persist in local storage. Export your results before changing parameters.

## Method

Train a Bernoulli Naive Bayes model on the first 70% of examples. Laplace smoothing avoids zero probabilities. Evidence ratios above 1 favour the flagged class. The model assumes independent inputs. See engine.mjs for the training and evaluation logic, app.mjs for the report and shared.mjs for import and export.

## Assignment

Change one flag at a time. Compare the evidence ratios and identify correlated features. Keep a separate dataset for final validation after choosing parameters. Document model limitations and add a regression test.
