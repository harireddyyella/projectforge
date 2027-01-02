# Service Hub

Compare providers, book a time slot, complete the job and rate service. Single-browser practice with fictional details. You play both sides. No accounts, payments, messages or public reports leave the browser.

## Start

From the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/servicehub/ in Chrome. Test with Node 22 using `node --test servicehub/test.mjs`.

## Workflow

Use the example data, choose Book on the first sample, then Complete. Check for Completed. Reload and export the CSV. The UI in app.mjs uses local storage. Each action runs on a copy in engine.mjs and is saved only after validation. For shared deployment add authenticated roles and server-side transactional storage.

## Exercise

Book two services with the same provider and overlapping times. Verify cancellation releases the slot. Add a regression test and submit the CSV of your run.
