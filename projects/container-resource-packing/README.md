# Container Resource Packing

## Problem
Estimate identical container count from CPU and memory limits; simplified model.

## Learning outcomes
- Model a Cloud & DevOps problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Host CPU cores, host RAM GB, container CPU, container RAM

```text
8,16,0.5,2
```

## Expected output
```json
{
  "cpuCapacity": 16,
  "memoryCapacity": 8,
  "containers": 8
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
