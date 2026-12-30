# QueryDesk

Turn structured English questions into SQL, preview results and export a runnable SQLite script.

## Setup

Extract the source. In the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/query/ and run `node --test query/test.mjs` with Node 22.13 or later. In the combined ZIP or repository start in majors. No package installation is required. Catalog and source links use hosted paths.

## Build

Use the sample in engine.mjs and the named fields in index.html. Each import is unquoted CSV up to 100 KB. Dataset with a header · one simple CSV row per line. Try show all, list name and marks, count by branch, sum marks per year, or bottom 2 by marks. Add where marks at least 80 and year is 4 after the request. Use is, above, below, at least or at most. Use simple column names.

Parse the header and infer numeric fields only when all cells contain plain decimal numbers with up to nine integer and six fractional digits. Leading zeros preserve text identifiers. No empty fields, quoted CSV or embedded commas. Map each supported question to a filter, projection, ranking or aggregate operation. Unsupported grammar produces errors. The browser computes the same plan using JavaScript. It does not run arbitrary SQL. The generator quotes identifiers, escapes values and exports a temporary table plus one SELECT for SQLite. Text equality is exact. Sorting uses UTF-8 order. Floating-point rounding can differ between engines.

Connect analyse to the rendering function in app.mjs. Successful submissions store inputs under pf.query.v1 in localStorage. Submit the sample to overwrite the inputs. Use fictional data. Text values are case sensitive. A saved script includes the dataset.

## Assignment

Use the sample grouped averages. Check CSE 91, ECE 86 and EEE 82. Export practice.sql and run it with sqlite3 :memory: < practice.sql in a fresh terminal session from the download folder. Compare the output with the preview. Write ten additional questions, including one with zero matches. Extend the grammar to support a new aggregate and test it against SQLite.

Submit the dataset, code changes, tests, exported results and an explanation of one limitation.
