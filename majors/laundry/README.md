# WashQueue

Reserve laundry machines, join waiting lists and reassign released slots in queue order.

## Setup

Extract the archive. In the folder containing desk.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/laundry/. For the combined ZIP or repository run from majors. Use Node 22 for `node --test laundry/test.mjs`. No dependency installation is required. Catalog and ZIP links use hosted paths.

## Build

Implement the state transitions in engine.mjs first. A ticket has a machine, hour, date and resident code. Only one resident can hold a machine at a time. A resident cannot occupy simultaneous slots, including waitlist entries. Cancelling a booked ticket promotes the first waiting ticket. Reservations close at the start of the service date.

Wire the form controls in app.mjs to the IndexedDB transaction in desk.mjs. Each action reads the latest record and checks the business rules before writing. Database pf-laundry stores a single snapshot. BroadcastChannel refreshes other tabs in the same browser profile. The manifest and service worker support standalone use and offline reload after initial caching on HTTPS or localhost. Use the directory URL without query parameters. CSV exports are reports, not restorable backups.

## Validation

Use R101 to cancel the sample 09:00 ticket on machine A. Switch to R102 and confirm promotion. Book a different slot and test the daily quota. Export a CSV, reload and check that all transitions persist. Repeat offline after loading the site once. Open two tabs and attempt conflicting updates. Confirm the second action reads the committed state.

## Extension

Add machine maintenance windows. Test overlapping reservations and propose how a server could enforce queue order across multiple devices. Include a schema, test plan and screenshots of the failure cases. This is a local mobile web app with no server, authentication or cross-device synchronization. Use synthetic records only.
