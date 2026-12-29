# Roommate Chore Rotation

## Problem
Create a round-robin weekly chore schedule.

## Learning outcomes
- Model a Campus Life problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Weeks, then comma-separated names

```text
4
Anu,Ravi,Hari
```

## Expected output
```json
[
  {
    "week": 1,
    "assigned": "Anu"
  },
  {
    "week": 2,
    "assigned": "Ravi"
  },
  {
    "week": 3,
    "assigned": "Hari"
  },
  {
    "week": 4,
    "assigned": "Anu"
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
