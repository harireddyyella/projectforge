# Intern Hub

Post opportunities, compare skill overlap and manage internship offers. Single-browser practice with fictional details. You play both sides. No accounts, payments, messages or public reports leave the browser.

## Start

From the folder containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/internhub/ in Chrome. Test with Node 22 using `node --test internhub/test.mjs`.

## Workflow

Use the example data, choose Apply on the first sample, then Shortlist. Check for Shortlisted. Reload and export the CSV. The UI in app.mjs uses local storage. Each action runs on a copy in engine.mjs and is saved only after validation. For shared deployment add authenticated roles and server-side transactional storage.

## Exercise

Try overlapping and missing skills. Test how accepting the last available place affects other candidates. Add a regression test and submit the CSV of your run.
