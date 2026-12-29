# Concrete Volume Estimator

## Problem
Estimate rectangular slab volume and user-defined allowance; not a construction design.

## Learning outcomes
- Model a Civil Engineering problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Length m, width m, thickness m, allowance %

```text
5,4,0.15,10
```

## Expected output
```json
{
  "netCubicM": 3,
  "withAllowanceCubicM": 3.3
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
