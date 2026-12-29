# Lab Record Tracker

## Problem
Find missing lab experiments from a checklist.

## Learning outcomes
- Model a Academics problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Required experiment IDs on line 1, completed IDs on line 2

```text
1,2,3,4,5
1,3,5
```

## Expected output
```json
{
  "missing": [
    "2",
    "4"
  ],
  "completed": 3
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
