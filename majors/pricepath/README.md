# PricePath

Backtest next-session price estimates against a last-price baseline. Synthetic classroom example. No live prices, trading signals or investment guidance.

## Run

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/pricepath/ in Chrome. Run `node --test pricepath/test.mjs` with Node 22.

## Input

Use headerless CSV under 100 KB. Columns in order — Session number, closing price (positive). Use unique identifiers. The fictional sample in engine.mjs begins with `1,104`. Successful inputs persist in local storage. Export your results before changing parameters.

## Method

Fit a line to the last N closes for each holdout session. Predict one step ahead without seeing that close. Compare mean absolute errors to carrying the previous close forward. See engine.mjs for the training and evaluation logic, app.mjs for the report and shared.mjs for import and export.

## Assignment

Compare lookback lengths on the same holdout period and find when the baseline wins. Keep a separate dataset for final validation after choosing parameters. Document model limitations and add a regression test.
