# Survey Level Reduction

## Problem
Compute reduced levels using height-of-instrument readings in a single fictional setup.

## Learning outcomes
- Model a Civil Engineering problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Benchmark RL first line then backsight and foresights

```text
100
1.5,1.2,2.1
```

## Expected output
```json
{
  "heightOfInstrument": 101.5,
  "reducedLevels": [
    100.3,
    99.4
  ]
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
