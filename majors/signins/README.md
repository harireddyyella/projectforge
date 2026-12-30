# AccessWatch

Review fictional sign-in events, compare alert settings and export a ledger of manual decisions.

## Setup

Extract the source. In the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/signins/ and run `node --test signins/test.mjs` with Node 22.13 or later. In the combined ZIP or repository start in majors. No package installation is required. Catalog and source links use hosted paths.

## Build

Use the sample in engine.mjs and the named fields in index.html. Each import is unquoted CSV up to 100 KB. UTC minute, account, device, zone, success or failure, optional label. Use UTC dates like 2026-10-01T08:00Z. Use normal, review or unknown for reference labels. Codes permit letters, digits, underscores and hyphens. Each event must be unique.

Sort records by time and maintain an independent failure window per account. The left boundary is inclusive. Successful events report recent failures and then reset the counter. Only successful events update known devices and zones. The first success establishes the baseline. Ties follow input order. Previous successes may be unreliable, so this practice model does not establish identity. Labels affect evaluation only. Precision divides correctly flagged events by labelled alerts and recall divides correctly flagged events by all reference positives. An em dash denotes an undefined ratio. Decisions persist under pf.signins.reviews by event key across runs, independent of the labels.

Connect analyse to the rendering function in app.mjs. Successful submissions store inputs under pf.signins.v1 in localStorage. Submit the sample to overwrite the inputs. Use fictional codes only. Omit passwords, personal details and real logs. Alerts are prompts for manual review.

## Assignment

Run the sample at threshold three. Inspect three true positives and one false alert. Change the threshold to four and inspect Missed. Record a decision and reload. Explain how a short baseline affects the results and submit a comparison of two window lengths using a new fictional account.

Submit the dataset, code changes, tests, exported results and an explanation of one limitation.
