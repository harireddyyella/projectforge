# PantryPlan

Calculate low-cost pack combinations, check a shopping budget and update pantry stock from purchases.

## Setup

Extract the archive. In the directory containing desk.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/grocery/ and run `node --test grocery/test.mjs` with Node 22. In the repository or combined ZIP start from majors. No packages are needed. The navigation and download links use hosted paths.

## Implementation

Build the state transitions in engine.mjs. For each shortage enumerate quantities of pack A from zero to the first count covering the gap. Fill the remainder with the smallest feasible number of B packs. Minimize cost and break ties by excess. Prices and quantities are whole numbers. Users choose products within the budget. Recording a purchase changes local stock and remaining funds together.

Bind the controls in app.mjs. Each change reads the current state in an IndexedDB transaction in desk.mjs. The pf-grocery database holds one local snapshot. Browser tabs receive update notifications over BroadcastChannel. The scoped service worker caches the app assets after first load on HTTPS or localhost. CSV reports are intended for analysis only.

## Acceptance tests

Set a ₹100 budget and attempt to buy everything. Observe rejection without a stock change. Increase the budget to ₹450, purchase all three sample items, then adjust the rice stock and inspect the new list. Reload offline at the directory URL and compare the saved state. Repeat in another tab to test concurrency. This practice app has no server, authentication or cross-device sync.

## Assignment

Compare cost with a greedy unit-price strategy and explain excess quantity. Extend the model to three pack sizes and benchmark computation time. Submit the modified source, tests, a data model and exported evidence.
