# Latency Percentile Report

## Problem
Calculate nearest-rank p50, p95 and p99 latency from sample observations.

## Learning outcomes
- Model a DevOps problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Latency samples in ms

```text
10,20,30,40,100
```

## Expected output
```json
{
  "p50": 30,
  "p95": 100,
  "p99": 100
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
