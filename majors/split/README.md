# ShareTab

Track group expenses, calculate individual shares and record repayments in a shared-cost ledger.

## Local setup

Extract the archive and find shared.mjs. In that directory run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/split/ and run `node --test split/test.mjs` using Node 22. In the repository or combined archive use the majors directory. No packages or API key are needed. Navigation and ZIP links use hosted paths.

## Build

Bind the named fields in index.html to analyse in engine.mjs. Render results with app.mjs. Inspect sample in engine.mjs for the exact input format. Imports accept plain text up to 100 KB with no CSV quoting or headers. Successful runs store inputs in pf.split.v1 on this browser. Submit the sample again to replace them. Use one word per name. Example: Lunch,Asha,500,Asha Ravi. Each payment is a local record only.

Parse amounts into integer paise. Divide each expense equally among its listed participants, allocating spare paise in list order. Credit the payer and debit participants. A repayment increases the sender’s net and decreases the receiver’s net. Match debtors to creditors greedily. This produces a feasible plan without promising the fewest transfers.

## Experiment

Split ₹10 among three people and verify every paise. Record all proposed transfers and confirm zero outstanding balance. Compare another participant ordering and explain how rounding affects fairness.

Submit source changes, a reproducible test set, exported results and a written failure analysis.
