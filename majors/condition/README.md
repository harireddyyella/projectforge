# MotorLab · Supervised motor condition classification

## Build and run
Extract the ZIP and run `python3 -m http.server 8000 --bind 127.0.0.1` from its top folder. Browse to http://localhost:8000/condition/. The dataset is synthetic and intended for academic experiments only. Fit the model with Train and classify. Your last valid dataset and query are saved in this browser. Export test predictions to CSV.

## Experiment
1. Use comma-separated rows without a header. Each row contains a machine identifier, train or test, Normal or Imbalance or Overload, vibration in mm/s, temperature in degrees Celsius and current in amperes. Keep each motor entirely in one split to prevent data leakage.
2. Trace the fit in engine.mjs. Calculate training means and population standard deviations. Divide each feature difference by its training standard deviation before combining with Euclidean distance. Constant features are skipped. The closest k records vote, with ties awarded to the class encountered first by distance.
3. Recreate the sample confusion matrix by hand. Calculate per-class F1 as twice the true positives divided by the total of the actual and predicted counts for that class. Macro F1 averages these three scores. Compare accuracy against the most common training class.
4. Inspect the incorrect sample and change the query to a point outside the training range. Discuss why neighbouring votes cannot establish a physical diagnosis.
5. For a larger experiment add a third group of machines for validation, choose k on that group and evaluate once on the untouched test group. Compare against a decision tree. Discuss sensor drift and class imbalance.

From the extracted root run `node --test condition/test.mjs` using Node 22. This lab cannot determine equipment safety or predict time to failure.
