# Histogram Binning Lab

## Problem
Group sample values into equal-width bins including negative values.

## Learning outcomes
- Model a Data Science problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Bin width first line, numbers second line

```text
10
1,9,10,11,22,-1
```

## Expected output
```json
[
  {
    "start": -10,
    "end": 0,
    "count": 1
  },
  {
    "start": 0,
    "end": 10,
    "count": 2
  },
  {
    "start": 10,
    "end": 20,
    "count": 2
  },
  {
    "start": 20,
    "end": 30,
    "count": 1
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
