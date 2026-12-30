# SourceLens

Compare a draft against supplied references, highlight shared wording and export passages for citation review.

## Setup

Extract the source. From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Visit http://127.0.0.1:8080/overlap/ and run `node --test overlap/test.mjs` using Node 22. In the combined ZIP or repository use the majors folder. No dependency install is required. Catalog and download links use hosted paths.

## Build and verify

Start with the sample and analyse function in engine.mjs. Connect the named fields in index.html to the renderer in app.mjs. The shared setup helper stores successful submissions under pf.overlap.v1 in browser storage. Imports are plain text up to 100 KB. Submit the sample to replace saved data.

Tokenize Unicode words while retaining offsets into the original text. Normalize and lowercase each token. Index every sequence of k consecutive tokens in each reference. Ignore excluded shingles. Mark every participating draft token and merge adjacent marks into highlighted spans. Merged spans can combine different references, so inspect one source at a time. Coverage divides marked tokens by all draft tokens. Jaccard divides the number of shared distinct phrases by the union size, using zero for an empty union. The five example matches per source give one-based word positions.

Run the sample and switch sources. Check the exact passages and their surrounding context. Compare the CSV against your manual annotations. Review citations and do not infer intent from the score. Text is stored locally until you clear it. The tool does not query an external corpus.

## Experiment

Compare three phrase lengths and identify common wording that causes false matches. Exclude one template sentence and explain the change in coverage. Submit the test data, exported results and code with a brief analysis of limitations.
