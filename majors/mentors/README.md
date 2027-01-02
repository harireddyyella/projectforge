# Mentor Map

Build an alumni directory, match skills and manage mentorship requests. Enter skills separated by commas. Match percentage measures how many requested skills appear in the mentor profile. You play both roles and no messages are sent.

## Run

From the directory containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/mentors/ and try the sample records. Run `node --test mentors/test.mjs` with Node 22.

## Design

The form in index.html passes values to app.mjs. Read engine.mjs for the skill matching logic and validation. The browser stores successful changes in localStorage, checks for stale data before saving and exports a CSV from the record list. This is a single-browser practice app. Use fictional details. Shared use would require a server, authentication and access controls.

## Assignment

Compare React and SQL matches, fill the last mentor seat and complete a session to release capacity. Extend the ranking with mentor availability. Export your results and add a regression test in test.mjs.
