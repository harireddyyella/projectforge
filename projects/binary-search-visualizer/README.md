# Binary Search Visualizer

## Problem
Return the midpoint values visited by binary search on a sorted array.

## Learning outcomes
- Model a Programming & DSA problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Search value first line, sorted numbers second line

```text
7
1,3,5,7,9
```

## Expected output
```json
{
  "index": 3,
  "visited": [
    5,
    7
  ]
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
