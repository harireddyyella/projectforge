# Thermal Expansion Lab

## Problem
Compute theoretical linear thermal expansion from sample material parameters.

## Learning outcomes
- Model a Mechanical problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Length m, expansion coefficient per K, temperature change K

```text
2,0.000012,50
```

## Expected output
```json
{
  "changeMm": 1.2,
  "finalLengthMm": 2001.2
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
