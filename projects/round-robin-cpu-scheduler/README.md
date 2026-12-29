# Round Robin CPU Scheduler

## Problem
Simulate CPU scheduling of jobs all arriving at time zero.

## Learning outcomes
- Model a Operating Systems problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Quantum then job, burst per line

```text
2
A,5
B,3
```

## Expected output
```json
[
  {
    "job": "B",
    "finish": 7,
    "waiting": 4
  },
  {
    "job": "A",
    "finish": 8,
    "waiting": 3
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
