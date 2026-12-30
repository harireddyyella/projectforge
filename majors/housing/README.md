# HomeFit

Train a ridge regression model, compare errors against a baseline and inspect the contribution of each property feature.

## Run

Unzip and open a terminal in the directory containing shared.mjs. In the combined archive or repository use majors. Run `python3 -m http.server 8080 --bind 127.0.0.1` then visit http://127.0.0.1:8080/housing/. Run `node --test housing/test.mjs` with Node 22. No package installation is needed. Navigation and downloads use hosted paths.

## Build and evaluate

Use one row per record with these fields — train or test, area, bedrooms, age, price in ₹ lakh. Fictional coursework data. The model omits location and other important factors. Do not use it to value a real property. Use unquoted plain CSV without a header, up to 100 KB. In engine.mjs implement analyse and test it before connecting it to the input fields in index.html through app.mjs. Submissions save locally under pf.housing.v1. Load and submit the sample to replace saved data.

Use at least six training and two test observations. Estimate the means and standard deviations from training data alone. Standardize the three features and centre the target around the training mean. Solve (XᵀX + λI)β = Xᵀy using elimination. Each prediction is the mean plus three signed contributions. A constant column maps to zero in the training set.

Compute test mean absolute error against the constant training mean baseline. Change a test price and verify the prediction remains fixed. Try an area of 4000 and verify the extrapolation warning. Coefficients describe the supplied data and do not establish cause.

## Coursework

Compare three regularization strengths using separate validation rows. Keep final test prices unseen until selection is complete. Explain what happens when you enter a very large floor area. Submit the input file, code, test evidence and exported predictions with your analysis of limitations.
