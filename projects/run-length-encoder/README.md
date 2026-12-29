# Run Length Encoder

## Problem
Compress repeated characters into run counts without ambiguous concatenation.

## Learning outcomes
- Model a Programming & DSA problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Text

```text
AAABCC
```

## Expected output
```json
[
  [
    "A",
    3
  ],
  [
    "B",
    1
  ],
  [
    "C",
    2
  ]
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
