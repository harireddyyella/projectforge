# StockLab

Compare reorder policies on historical demand, evaluate on held-out days and audit outstanding orders.

## Run

Extract the ZIP. From the directory containing shared.mjs (majors in the repository), run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/stock/ and run `node --test stock/test.mjs` with Node 22. No dependencies or accounts are required. Catalog and download links use the hosted directory structure.

## Build and evaluate

Map named fields in index.html to the analyse function in engine.mjs and render the results in app.mjs. The shared setup function handles plain text CSV imports without headers or quoting up to 100 KB. Valid submissions save input locally in pf.stock.v1. Submit the sample again to overwrite your work.

Use one whole demand quantity per day in chronological order. Each entry is a day, including zero demand. The series can contain 14 to 730 days. The sample models fictional campus stationery sales.

1. Each day receive outstanding deliveries, serve available demand and record lost sales. Place at most one lot at day end if on-hand plus outstanding stock is at or below the reorder point. A lead of two means an order made on day one arrives before day three sales.
2. Add end-of-day holding costs, lost-unit penalties and fixed order charges. Acquisition cost, salvage value and revenue are excluded. Orders beyond the end still incur a fixed charge. These assumptions can bias short horizons.
3. Generate candidate points from fractions of mean lead-time demand and lots from multiples of mean daily demand. Include the entered policy. Minimise training cost with ties settled by lost units, lot size and reorder point. This is a finite search. Evaluate both policies independently on the final days with identical starting inventory and no pending orders.
4. Select each ledger. Check that previous closing inventory plus receipts minus sales equals closing stock. Change only the last demand value and verify identical training CSVs. Compare held-out costs and fill rates, then extend to multiple rolling windows.

Submit your inputs, exported report, tests and an explanation of a case where the model assumptions fail.
