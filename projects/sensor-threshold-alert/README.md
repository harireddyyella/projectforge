# Sensor Threshold Alert

## Problem
Flag synthetic readings above a learner-specified threshold.

## Learning outcomes
- Model a IoT & Embedded problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Threshold then readings below

```text
30
25,31,29,35
```

## Expected output
```json
[
  {
    "sample": 1,
    "value": 25,
    "alert": false
  },
  {
    "sample": 2,
    "value": 31,
    "alert": true
  },
  {
    "sample": 3,
    "value": 29,
    "alert": false
  },
  {
    "sample": 4,
    "value": 35,
    "alert": true
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
