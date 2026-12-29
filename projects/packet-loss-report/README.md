# Packet Loss Report

## Problem
Calculate delivered packets and loss percentage from simulated sequence IDs.

## Learning outcomes
- Model a Networking problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Sent total, then received IDs on next line

```text
6
1,2,4,6
```

## Expected output
```json
{
  "lost": [
    3,
    5
  ],
  "lossPercent": 33.33,
  "duplicates": 0
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
