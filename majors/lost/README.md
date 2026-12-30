# CampusFind

Log lost and found reports, rank possible matches and record verified handovers.

## Setup

Extract the archive. In the directory containing desk.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/lost/ and run `node --test lost/test.mjs` with Node 22. In the repository or combined ZIP start from majors. No packages are needed. The navigation and download links use hosted paths.

## Implementation

Build the state transitions in engine.mjs. Compare open lost and found descriptions using normalized word sets. Exclude finds predating the loss, dismissed pairs and reports without shared terms. Weight Jaccard similarity by 70, identical location by 20 and date proximity by 10 divided by one plus elapsed days. Display the top 30 matches. A confirmed handover links the reports and removes them from further consideration.

Bind the controls in app.mjs. Each change reads the current state in an IndexedDB transaction in desk.mjs. The pf-lost database holds one local snapshot. Browser tabs receive update notifications over BroadcastChannel. The scoped service worker caches the app assets after first load on HTTPS or localhost. CSV reports are intended for analysis only.

## Acceptance tests

Dismiss the sample bottle pair, reopen it in Decisions and confirm the handover. Add two similar reports with different locations. Compare how a false match affects the queue. Reload offline at the directory URL and compare the saved state. Repeat in another tab to test concurrency. This practice app has no server, authentication or cross-device sync.

## Assignment

Measure precision at rank one for a labelled set of fictional cases. Test alternate weightings and multilingual synonyms. Do not store personal contact details. Submit the modified source, tests, a data model and exported evidence.
