# SLO Error Budget

## Problem
Compare observed failed requests against a service-level objective.

## Learning outcomes
- Model a DevOps problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Total requests, failed requests, target success percent

```text
10000,25,99.9
```

## Expected output
```json
{
  "allowedFailures": 10,
  "remaining": -15,
  "met": false
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
