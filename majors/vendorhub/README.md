# Vendor Hub

Compare listings, build a cart and split orders by seller at checkout. Single-browser practice with fictional details. You play both sides. No accounts, payments, messages or public reports leave the browser.

## Start

From the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/vendorhub/ in Chrome. Test with Node 22 using `node --test vendorhub/test.mjs`.

## Workflow

Use the example data, choose Add to cart on the first sample, then Checkout. Check for Paid in simulation. Reload and export the CSV. The UI in app.mjs uses local storage. Each action runs on a copy in engine.mjs and is saved only after validation. For shared deployment add authenticated roles and server-side transactional storage.

## Exercise

Add items from two sellers. Check low-stock behaviour and reconcile subtotals with the checkout total. Add a regression test and submit the CSV of your run.
