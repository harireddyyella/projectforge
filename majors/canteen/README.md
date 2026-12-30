# MealSlot

Reserve meal portions, manage pickup windows and track tickets through a simulated kitchen.

## Setup

Extract the archive. In the directory containing desk.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/canteen/ and run `node --test canteen/test.mjs` with Node 22. In the repository or combined ZIP start from majors. No packages are needed. The navigation and download links use hosted paths.

## Implementation

Build the state transitions in engine.mjs. Track portions available for a service day. Reserve one of four spaces per pickup window for each order. Queued tickets may be cancelled and release both stock and capacity. After cooking begins a ticket must advance to ready and then collected. Advance days only when all tickets are closed.

Bind the controls in app.mjs. Each change reads the current state in an IndexedDB transaction in desk.mjs. The pf-canteen database holds one local snapshot. Browser tabs receive update notifications over BroadcastChannel. The scoped service worker caches the app assets after first load on HTTPS or localhost. CSV reports are intended for analysis only.

## Acceptance tests

Order two dosas and a lassi. Check the ₹135 total. Cancel before cooking and inspect restored stock. Place another order, finish the kitchen workflow and compare collected value with the exported report. Reload offline at the directory URL and compare the saved state. Repeat in another tab to test concurrency. This practice app has no server, authentication or cross-device sync.

## Assignment

Model peak load with multiple pickup windows and propose a database constraint to prevent overbooking. Test a stale order submitted after day rollover. Submit the modified source, tests, a data model and exported evidence.
