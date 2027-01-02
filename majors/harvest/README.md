# YieldTree

Predict crop yield and compare a regression tree with a simple baseline. The sample seasons are fictional. A leaf predicts an average, even beyond the observed range. This is a learning exercise and cannot establish real field performance.

## Run locally

From the directory containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/harvest/ in your browser. Run `node --test harvest/test.mjs` with Node 22 in that directory.

## Data

Year, rain (mm), temperature (°C), pH, yield (t/ha). Use plain CSV under 100 KB without headers or quoted fields. Use observations from one crop. Include at least six rows before the first test year and two from that year or later. One example row is `2018,420,32,6.2,1.8`. Edit the built-in sample, run the analysis and export the CSV. Successful runs save inputs locally. Load sample and run again to replace saved data.

## Implementation

Read engine.mjs for validation and calculation, then app.mjs for rendering and export. shared.mjs binds the form to both modules.

Partition by year before training. At each node sort each feature and find the split with the largest reduction in squared error, requiring two rows per child. Stop at the depth limit or when no useful split remains. Follow the displayed path to a leaf mean. Compare held-out mean absolute error with the training-mean baseline. Rainfall scenarios keep temperature and pH fixed.

## Experiment

Compare depths 1 through 6 with the same cutoff. Use a separate final season to evaluate your selected depth. Explain why the tree can perform worse than the training mean. Add a regression test in test.mjs and include both CSV exports in your report.
