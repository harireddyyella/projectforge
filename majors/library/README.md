# ShelfDesk

Register copies, check books out, track overdue loans and manage first-in-first-out reservations.

## Setup

Extract the archive. In the folder containing desk.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/library/. For the combined ZIP or repository run from majors. Use Node 22 for `node --test library/test.mjs`. No dependency installation is required. Catalog and ZIP links use hosted paths.

## Build

Implement the state transitions in engine.mjs first. A copy has an ordered hold queue and a member may borrow up to three copies. A loan lasts 14 calendar days. Renew once for seven days unless another member is waiting or the loan is overdue. Only the first member in the queue can check out a returned copy.

Wire the form controls in app.mjs to the IndexedDB transaction in desk.mjs. Each action reads the latest record and checks the business rules before writing. Database pf-library stores a single snapshot. BroadcastChannel refreshes other tabs in the same browser profile. The manifest and service worker support standalone use and offline reload after initial caching on HTTPS or localhost. Use the directory URL without query parameters. CSV exports are reports, not restorable backups.

## Validation

Issue B01 to S02. Change the member to S03 and join the queue. Verify the renewal fails. Return the copy and test the reservation priority. Find the overdue B02 loan using the filter and export the ledger. Repeat offline after loading the site once. Open two tabs and attempt conflicting updates. Confirm the second action reads the committed state.

## Extension

Design a relational schema for loans and holds. Add tests for leap years and simultaneous checkouts, then compare the results to this local implementation. Include a schema, test plan and screenshots of the failure cases. This is a local mobile web app with no server, authentication or cross-device synchronization. Use synthetic records only.
