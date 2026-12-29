# Canteen Queue Simulator

## Problem
Simulate a single counter using arrival times and service durations in minutes.

## Learning outcomes
- Model a Campus Life problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Arrival minute, service duration per line

```text
0,3
1,2
6,1
```

## Expected output
```json
[
  {
    "customer": 1,
    "wait": 0,
    "finish": 3
  },
  {
    "customer": 2,
    "wait": 2,
    "finish": 5
  },
  {
    "customer": 3,
    "wait": 0,
    "finish": 7
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
