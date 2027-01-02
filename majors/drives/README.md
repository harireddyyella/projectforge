# Placement Desk

Create drives, check branch and CGPA eligibility and track practice applications. Switch profiles by alias. Use the buttons to simulate recruiter decisions. No applications are sent.

## Run

From the directory containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/drives/ and try the sample records. Run `node --test drives/test.mjs` with Node 22.

## Design

The form in index.html passes values to app.mjs. Read engine.mjs for the eligibility rules logic and validation. The browser stores successful changes in localStorage, checks for stale data before saving and exports a CSV from the record list. This is a single-browser practice app. Use fictional details. Shared use would require a server, authentication and access controls.

## Assignment

Compare CSE and ECE with the same CGPA. Try applying on the closing date and one day later. Add a test for an inclusive deadline. Export your results and add a regression test in test.mjs.
