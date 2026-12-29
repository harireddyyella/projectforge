# Gear Ratio Simulator

## Problem
Estimate ideal output speed and torque for an external gear pair.

## Learning outcomes
- Model a Mechanical problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Driver teeth, driven teeth, input RPM, input torque Nm

```text
20,60,900,10
```

## Expected output
```json
{
  "ratio": 3,
  "outputRPM": 300,
  "outputTorqueNm": 30
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
