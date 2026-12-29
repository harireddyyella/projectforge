# SQL Inner Join Simulator

## Problem
Join two JSON row arrays on id to understand relational joins.

## Learning outcomes
- Model a Databases problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
JSON with left and right arrays

```text
{"left":[{"id":1,"name":"A"},{"id":2,"name":"B"}],"right":[{"id":1,"score":80}]}
```

## Expected output
```json
[
  {
    "left": {
      "id": 1,
      "name": "A"
    },
    "right": {
      "id": 1,
      "score": 80
    }
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
