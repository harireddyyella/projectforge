# RoleFit

Compare two résumé drafts against a job description and inspect the evidence for each skill.

## Local setup

Extract the archive and find shared.mjs. In that directory run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/resume/ and run `node --test resume/test.mjs` using Node 22. In the repository or combined archive use the majors directory. No packages or API key are needed. Navigation and ZIP links use hosted paths.

## Build

Bind the named fields in index.html to analyse in engine.mjs. Render results with app.mjs. Inspect sample in engine.mjs for the exact input format. Imports accept plain text up to 100 KB with no CSV quoting or headers. Successful runs store inputs in pf.resume.v1 on this browser. Submit the sample again to replace them. Use redacted text. Successful comparisons store the résumé in this browser. Clear it on shared devices.

Tokenize English words and skill names. Build sublinear term frequency vectors with inverse document frequencies fixed from the job and original résumé. Score each draft using cosine similarity (25 points), exact skill coverage (60), three section cues (9) and one quantified action (6). Check the source lines and add only truthful evidence. Practice scores depend on the supplied skills and cannot reproduce proprietary hiring systems.

## Experiment

Compare the sample with a revision that adds a documented AWS project. Test Java versus JavaScript, repeated keywords and skill synonyms. Report which changes improved the score without improving relevance.

Submit source changes, a reproducible test set, exported results and a written failure analysis.
