# GrantTrack

Compare a profile with scholarship criteria, check deadline gaps and track application documents.

## Setup

Extract the archive. From the directory containing desk.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/grants/. Run `node --test grants/test.mjs` with Node 22. In the combined ZIP start in majors. No packages are needed. Catalog navigation and download links use hosted paths.

## Build

Implement update in engine.mjs. Each listing checks branch, year, minimum percentage and deadline. ANY and year zero allow all branches and years respectively. The deadline is inclusive. Only matching entries with completed checklists can be marked submitted. No documents are uploaded. No award decisions are made.

Bind the form fields in app.mjs and render only committed records. Each change reads the current snapshot from IndexedDB in desk.mjs. The database pf-grants stores data only in this browser. BroadcastChannel triggers refreshes in other tabs. The service worker caches files after loading via HTTPS or localhost. No login or external database is used.

## Acceptance test

Start with the fictional CSE profile. Select Matches, open the Computing Fellowship and try marking it submitted before completing the checklist. Confirm both requirements, mark submitted and check the Submitted view after reloading. Change the practice profile and compare the eligibility explanations. Check the saved state after reloading offline. Use fictional data. The CSV is a report, not a restorable backup.

## Extension

Add a fictional opportunity and test the exact marks boundary, duplicate listing and expired deadline. Extend the tracker with an offline calendar export. Submit the modified code, tests, data model and a report of one limitation.