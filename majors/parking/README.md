# ParkGrid

Find a free bay, reserve a time window and cancel bookings. The app starts with sample data and uses local browser storage. Use fictional details only. No shared backend, authentication or campus integration is included.

## Start

In the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/parking/ and try the exercise below. Reload to check persistence and export the records to CSV. Run `node --test parking/test.mjs` with Node 22.

## Design

The overlap check uses half-open intervals so adjoining slots are allowed. A vehicle can only occupy one bay at a time. The six bays are simulated. See engine.mjs for validation and state transitions. app.mjs renders the form and record list from index.html and checks for stale browser data before saving. For a shared deployment use authenticated accounts, access controls and transactional database writes.

## Exercise

Try booking A1 from 10:00 to 11:00, then reserve the next hour. Compare the two available bay lists. Add a test for an interval containing an existing booking.
