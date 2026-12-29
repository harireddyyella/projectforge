# Digital Debounce Simulator

## Problem
Count stable transitions after a fixed number of identical binary samples.

## Learning outcomes
- Model a IoT & Embedded problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Stable sample count then binary sequence

```text
3
0,1,0,1,1,1,0,0,0
```

## Expected output
```json
{
  "transitions": [
    {
      "sample": 6,
      "state": 1
    },
    {
      "sample": 9,
      "state": 0
    }
  ]
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
