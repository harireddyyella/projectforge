# CampusGuide · Information retrieval

Ask questions about a campus handbook, inspect matching passages and test how often the system finds the right answer.

## Run locally

Unzip the download and open a terminal in the folder containing shared.mjs. In the full repository use the majors directory. Run `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/campus/. Run `node --test campus/test.mjs` with Node 22. No external package or account is needed. The catalog and ZIP links point to the hosted folder structure.

## Build and verify

Start with campus/index.html for input names. Implement analyse in engine.mjs and compare against test.mjs. Connect it to app.mjs with setup in shared.mjs. Successful submissions save inputs in this browser under pf.campus.v1. Load the sample and submit to replace your previous settings. An imported file replaces the text field and is limited to 100 KB. Use plain text without a header or CSV quoting.

Create three to 300 FAQ entries with unique IDs (letters, digits, hyphens or underscores). Use ID, keywords, answer in plain text. Only the first two commas delimit fields. The evaluation set uses ID, question with the reserved ID none for unrelated questions.

1. Normalize Unicode and tokenize the keyword and answer fields. Map each term to its frequency in the document and separately count how many documents contain it.
2. Rank with BM25 using k1 = 1.2 and b = 0.75. The score rewards rare query terms and discounts repeated occurrences in long documents. Equal scores use input order. Discard candidates below the minimum number of unique matches.
3. Submit బస్సు with minimum matches set to one. Check the travel source and the transport desk answer. Test a question outside the handbook and verify that the system abstains. Export the check results and inspect failures.
4. For a final report, separate development questions from a held-out set. Compare against keyword overlap with accuracy and abstention rates by language. Record the impact of adding synonyms.

This is lexical retrieval. English and Telugu matches rely on the supplied text. There is no translation or generated college policy.

## Student project

Compare one and two required word matches. Record the number of missed questions and incorrect answers. Add Telugu aliases and test paraphrases without editing your evaluation examples.

Submit the source, test results, input files, exported results and an explanation of one failure case. Use fictional examples or data you are permitted to process.
