# MoveLog

Log activities, set a weekly minutes goal and compare weeks. The app starts with sample data and uses local browser storage. Use fictional details only. No shared backend, authentication or campus integration is included.

## Start

In the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/fitness/ and try the exercise below. Reload to check persistence and export the records to CSV. Run `node --test fitness/test.mjs` with Node 22.

## Design

Each selected week starts on Monday. Calendar calculations use UTC day indices to avoid daylight-saving shifts. The current goal is applied across weeks. See engine.mjs for validation and state transitions. app.mjs renders the form and record list from index.html and checks for stale browser data before saving. For a shared deployment use authenticated accounts, access controls and transactional database writes.

## Exercise

Log activities on Sunday and Monday. Check that they appear in separate weeks, then edit a duration and verify the totals. Add a monthly summary.
