# Civic Desk

Log issues, assign a team, record a resolution and reopen unresolved reports. Single-browser practice with fictional details. You play both sides. No accounts, payments, messages or public reports leave the browser.

## Start

From the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/civicdesk/ in Chrome. Test with Node 22 using `node --test civicdesk/test.mjs`.

## Workflow

Use the example data, choose Assign on the first sample, then Resolve. Check for Resolved. Reload and export the CSV. The UI in app.mjs uses local storage. Each action runs on a copy in engine.mjs and is saved only after validation. For shared deployment add authenticated roles and server-side transactional storage.

## Exercise

Resolve a case and reopen it. Inspect whether the original repair note remains in the history. Add a regression test and submit the CSV of your run.
