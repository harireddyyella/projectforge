# NewsLens

Build a reproducible headline classification experiment using a local multinomial Naive Bayes model. This is an independent implementation. The [Vatshayan repository](https://github.com/Vatshayan/Fake-News-Detection-Project) is a topic reference. All 24 sample records are fictional and written for this lab.

## Run

Unzip and enter the folder containing shared.mjs. Run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/news/ in a browser. Run `node --test news/test.mjs` with Node 22. No API key or package install is needed. In the repository run those commands from majors/. The catalog and ZIP links require the packaged website.

## Build the pipeline

1. Start with index.html and inspect the named form fields. shared.mjs handles imports, form validation, CSV export and storage under pf.news.v1. Successful submissions save inputs locally. To replace them, load the sample and submit it.
2. In engine.mjs split each row on its first two commas. Use train or test followed by reported or rumour and headline text. Do not add a header or enclosing quotes. Limit the input to 100,000 characters and each headline to 400. The parser rejects exact token duplicates. Manually group near-duplicates by event before splitting.
3. Normalize Unicode text, extract tokens, optionally append consecutive word pairs and fit only training rows. For class c and feature t estimate P(t|c) = (count(t,c)+α)/(total(c)+α×vocabulary size). Start with log(training rumours/training reports). Add log(P(t|rumour)/P(t|reported)) for each known feature occurrence. Apply the logistic function to get the rumour score.
4. Route ties, unknown inputs and decisions below the chosen confidence threshold to review. In app.mjs break down the six strongest contributions, then compare predictions to withheld labels. The editable headline is never counted toward test metrics.
5. Load the default sample. Expect 5 correct, 2 incorrect and 1 deferred. Check the errors filter, export the predictions and verify that the file contains one probe and eight evaluation rows plus the header. Try a completely unfamiliar headline and observe that no score is assigned.

## Final-year investigation

Collect an independently labelled dataset with permission. Record label provenance and split by event and date. Tune smoothing and thresholds on validation data, then freeze parameters and run once on untouched test data. Compare with a majority baseline at equal coverage. Report coverage, error rate among decided cases, per-class recall including deferrals, and five failure analyses. Submit the dataset description, code changes, predictions and a reproducible report.

The tiny sample illustrates language bias. Repeated terms and overlapping pairs may inflate confidence. Scores are uncalibrated. The app cannot check claims against evidence or determine factual accuracy.
