# Replica Scaling Planner

## Problem
Estimate desired replica count based on average utilization; no cluster connection.

## Learning outcomes
- Model a Cloud & DevOps problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Current replicas, observed utilization %, target utilization %

```text
4,80,50
```

## Expected output
```json
{
  "desiredReplicas": 7
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
