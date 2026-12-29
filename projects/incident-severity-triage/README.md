# Incident Severity Triage

## Problem
Prioritize fictional service incidents by severity then duration.

## Learning outcomes
- Model a DevOps problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Service, severity 1–4 (1 highest), minutes open

```text
API,2,30
DB,1,10
UI,2,50
```

## Expected output
```json
[
  {
    "service": "DB",
    "severity": 1,
    "minutes": 10
  },
  {
    "service": "UI",
    "severity": 2,
    "minutes": 50
  },
  {
    "service": "API",
    "severity": 2,
    "minutes": 30
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
