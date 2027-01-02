# Meal Relay

List surplus portions, reserve quantities and record collections before the deadline. Single-browser practice with fictional details. You play both sides. No accounts, payments, messages or public reports leave the browser.

## Start

From the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/mealrelay/ in Chrome. Test with Node 22 using `node --test mealrelay/test.mjs`.

## Workflow

Use the example data, choose Reserve on the first sample, then Collect. Check for Collected. Reload and export the CSV. The UI in app.mjs uses local storage. Each action runs on a copy in engine.mjs and is saved only after validation. For shared deployment add authenticated roles and server-side transactional storage.

## Exercise

Try reserving more portions than available. Cancel and reallocate a reservation before its deadline. Add a regression test and submit the CSV of your run.
