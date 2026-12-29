# WattWatch · Campus electricity forecasting

## Build and run
Extract the source ZIP. From its top directory run `python3 -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000/energy/. Only Python and a modern browser are needed. Inspect the fictional sample before importing your own daily kWh usage. Import rows as date,value without headers or quoted fields. Use consecutive days, not cumulative meter counters.

## Experiment
1. Trace how engine.mjs validates dates, computes the median of the previous seven readings and flags unusually high usage. Change the threshold and count false alarms using known events.
2. Predict one day at a time from the value seven days earlier or the prior seven-day mean. Choose the lower mean absolute error over the validation window, starting after seven warm-up days. The final week stays out of selection. Each one-day test uses the readings available up to its prediction time.
3. Compare the two test errors. The next seven future days are generated recursively, using previous predictions where necessary. Do not interpret the one-day test error as the seven-day error.
4. Run the forecast to store input in this browser. Export the history and projections. Simulate a flat energy tariff and a target consumption reduction. These are illustrative scenarios.
5. Extend the model with exponential smoothing. Use multiple forecast origins to evaluate the full week ahead and compare holiday behaviour. Explain the effect of missing days and outliers in your viva.

Run `node --test energy/test.mjs` from the extracted root with Node 22. Test a constant week, a sudden spike and a duplicate date.
