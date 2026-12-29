# Slotwise · Constraint-based campus scheduling

## Build and run
Extract the source ZIP. In its top folder run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://localhost:8000/timetable/. No packages or keys are needed. The sample loads automatically. Build schedule saves the last valid inputs in this browser. Reload to reconstruct the schedule. Export your filtered view before switching devices.

## Experiment
1. Model a room with capacity and a set of unavailable periods. Enter one meeting per row in the form. Use simple comma-separated text without a header or embedded commas. Use fictional IDs for instructors and groups.
2. In engine.mjs enumerate feasible room-period pairs, dropping blocked rooms and undersized rooms. Order meetings by fewest choices, then largest enrolment. The first pass picks greedily. A bounded backtracking pass undoes choices if needed. At each step reserve a room, group and instructor for the slot.
3. In app.mjs turn each flat slot into a day and period using division and remainder. Compare the faculty and group views. Check that assignments remain identical when the filter changes.
4. Record examined candidates and occupied-seat percentage as constraints change. Measure runtime with the browser Performance panel. The search budget can end before feasibility is known. A feasible answer may still have undesirable gaps.
5. Add professor availability and a soft penalty for gaps. Compare feasibility, seat use and total gaps across at least ten input sets. Include an impossible schedule in your report.

Run the included tests with Node 22 using `node --test timetable/test.mjs`. Explain why a greedy choice can prevent a later placement and why the rollback must release all three reservations.
