# FIFO Page Replacement

## Problem
Count virtual-memory page faults using a FIFO frame policy.

## Learning outcomes
- Model a Operating Systems problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Frame capacity and reference string

```text
3
1,2,3,1,4,2,5
```

## Expected output
```json
{
  "faults": 5,
  "frames": [
    "3",
    "4",
    "5"
  ]
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
