# Revision Lab

Write mini lessons, test your knowledge and retry missed questions. Study each lesson and choose an answer. Mastery counts the latest correct answers. Accuracy includes all attempts.

## Run

From the directory containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/lessons/ and try the sample records. Run `node --test lessons/test.mjs` with Node 22.

## Design

The form in index.html passes values to app.mjs. Read engine.mjs for the retrieval practice logic and validation. The browser stores successful changes in localStorage, checks for stale data before saving and exports a CSV from the record list. This is a single-browser practice app. Use fictional details. Shared use would require a server, authentication and access controls.

## Assignment

Add a networking question. Answer incorrectly, review the explanation and retry it. Compare lifetime accuracy with the number of questions currently mastered. Export your results and add a regression test in test.mjs.
