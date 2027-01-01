# PocketLedger

Set monthly category limits, record income and expenses, compare months and audit corrections.

## Setup

Extract the archive. From the directory containing desk.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/expenses/. Run `node --test expenses/test.mjs` with Node 22. In the combined ZIP start in majors. No packages are needed. Catalog navigation and download links use hosted paths.

## Build

Implement update in engine.mjs. The ledger converts rupee inputs to integer paise. Monthly totals exclude voided entries. The net amount is income minus spending for the selected month. Previous-month comparisons count only spending. Copying limits preserves any limits set for the current month.

Bind the form fields in app.mjs and render only committed records. Each change reads the current snapshot from IndexedDB in desk.mjs. The database pf-expenses stores data only in this browser. BroadcastChannel triggers refreshes in other tabs. The service worker caches files after loading via HTTPS or localhost. No login or external database is used.

## Acceptance test

Record a ₹37.95 bus fare under Travel and set the travel limit to ₹30. Verify the ₹7.95 overrun. Void the entry, check that the overrun disappears, restore it and compare the totals in the exported report. Check the saved state after reloading offline. Use fictional data. The CSV is a report, not a restorable backup.

## Extension

Design a test for January rollover and a stale correction from another tab. Add a semester breakdown with the same integer arithmetic. Submit the modified code, tests, data model and a report of one limitation.