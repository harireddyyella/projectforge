# ReelMatch

Rate films, explore personalized suggestions and see which tags changed the ranking.

## Local setup

Extract the archive and find shared.mjs. In that directory run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/movies/ and run `node --test movies/test.mjs` using Node 22. In the repository or combined archive use the majors directory. No packages or API key are needed. Navigation and ZIP links use hosted paths.

## Build

Bind the named fields in index.html to analyse in engine.mjs. Render results with app.mjs. Inspect sample in engine.mjs for the exact input format. Imports accept plain text up to 100 KB with no CSV quoting or headers. Successful runs store inputs in pf.movies.v1 on this browser. Submit the sample again to replace them. Give at least one film a 4 or 5. The sample uses hand-entered film tags and fictional ratings.

Build an inverse frequency weighted vector for each film and normalize it. Sum rated vectors weighted by rating minus three. Compute cosine similarity for every unrated film matching the language and inspect signed contributions. Metadata comes from the editable catalog only.

## Experiment

Filter for Telugu, like one film and inspect the updated profile. Hold back a favourite and measure its rank. Compare ten such trials against a simple tag overlap baseline. Discuss cold starts and diversity.

Submit source changes, a reproducible test set, exported results and a written failure analysis.
