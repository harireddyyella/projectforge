# Topological Sort Lab

## Problem
Order tasks with dependency edges and detect cycles.

## Learning outcomes
- Model a Programming & DSA problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Prerequisite, dependent per line

```text
A,B
A,C
B,D
C,D
```

## Expected output
```json
{
  "cycle": false,
  "order": [
    "A",
    "B",
    "C",
    "D"
  ]
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
