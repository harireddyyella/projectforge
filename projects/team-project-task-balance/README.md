# Team Project Task Balance

## Problem
Assign estimated tasks greedily to the least-loaded teammate.

## Learning outcomes
- Model a Academics problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Names first line; then task, estimated hours

```text
A,B
API,5
UI,4
Tests,3
```

## Expected output
```json
[
  {
    "name": "A",
    "hours": 5,
    "tasks": [
      "API"
    ]
  },
  {
    "name": "B",
    "hours": 7,
    "tasks": [
      "UI",
      "Tests"
    ]
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
