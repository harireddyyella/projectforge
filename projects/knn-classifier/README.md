# KNN Classifier

Implement one-nearest-neighbor classification on a two-dimensional sample dataset.

## Run
Open the catalog over a local HTTP server, or run `node --input-type=module -e 'import {run} from "./projects/knn-classifier/logic.mjs"; console.log(run(process.argv[1]))' "your input"` from the repository root.

## Input
First line query x,y; remaining lines x,y,label

```text
1,1
0,0,A
1,2,A
9,9,B
```

## Architecture
Input → validation → algorithm → result. The browser demo runs locally; no data is sent to a server.

## Test
Run `node --test tests/projects.test.mjs` from the repository root. See fixture.json for the example result.

## Viva
- What problem is being solved?
- How does the algorithm validate inputs?
- What edge cases should you test?
- How would you extend this small learning project into a larger system?

## Scope
Educational mini-project. Not an institutional record system or certified production service.
