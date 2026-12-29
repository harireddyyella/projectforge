# Matrix Multiplication Lab

## Problem
Multiply rectangular matrices supplied as JSON.

## Learning outcomes
- Model a Programming & DSA problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
JSON object with A and B matrices

```text
{"A":[[1,2],[3,4]],"B":[[5,6],[7,8]]}
```

## Expected output
```json
[
  [
    19,
    22
  ],
  [
    43,
    50
  ]
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
