# SalesScope

Forecast weekly demand and revenue for multiple products and compare four models on later sales.

## Run

Unzip and open a terminal in the directory containing shared.mjs. In the combined archive or repository use majors. Run `python3 -m http.server 8080 --bind 127.0.0.1` then visit http://127.0.0.1:8080/sales/. Run `node --test sales/test.mjs` with Node 22. No package installation is needed. Navigation and downloads use hosted paths.

## Build and evaluate

Use one row per record with these fields — Product, unit price in ₹, weekly unit counts from oldest to newest. Use equally long histories. Include zero-sales weeks. Seasonal length w requires at least 2w + 8 weeks. Use unquoted plain CSV without a header, up to 100 KB. In engine.mjs implement analyse and test it before connecting it to the input fields in index.html through app.mjs. Submissions save locally under pf.sales.v1. Load and submit the sample to replace saved data.

Build four forecasts. Use the trailing mean, repeat the last seasonal window, extrapolate the change between the last two window means, and use the Syntetos–Boylan correction to Croston’s method with smoothing 0.2. The last method updates size and interval only when a sale occurs. It forecasts zero until the first positive sale.

Use weeks n−7 through n−4 for model selection and the final four for testing. Forecast each week using strictly earlier records. Rank by validation mean absolute error, then fit the chosen method on the complete history. Sum expected units multiplied by fixed prices. Test errors are one-step errors and cannot establish accuracy for the full horizon. Compare exported per-product revenues with totals.

## Coursework

Change the seasonal length and compare selection and test errors. Identify an intermittent product and explain why zero-sales periods affect the estimate. Submit the input file, code, test evidence and exported predictions with your analysis of limitations.
