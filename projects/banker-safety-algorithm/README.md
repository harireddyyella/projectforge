# Banker Safety Algorithm

## Problem
Check whether a simulated resource-allocation state has a safe completion sequence.

## Learning outcomes
- Model a Operating Systems problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
JSON with available, allocation, max arrays

```text
{"available":[1],"allocation":[[1],[1]],"max":[[2],[3]]}
```

## Expected output
```json
{
  "safe": true,
  "order": [
    0,
    1
  ]
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
