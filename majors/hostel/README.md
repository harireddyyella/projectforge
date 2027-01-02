# HallDesk

Register rooms, report maintenance issues and track repairs through resolution. The app starts with sample data and uses local browser storage. Use fictional details only. No shared backend, authentication or campus integration is included.

## Start

In the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/hostel/ and try the exercise below. Reload to check persistence and export the records to CSV. Run `node --test hostel/test.mjs` with Node 22.

## Design

Room codes identify hostel units. Tickets move from Open to Assigned to Resolved. A reopened ticket returns to Open. The history records every change. See engine.mjs for validation and state transitions. app.mjs renders the form and record list from index.html and checks for stale browser data before saving. For a shared deployment use authenticated accounts, access controls and transactional database writes.

## Exercise

Open two tickets for one room, advance one ticket and filter by priority. Extend the history with time spent in each state.
