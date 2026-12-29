# TF Word Frequency

## Problem
Compute term frequencies for a small text corpus.

## Learning outcomes
- Model a AI & ML problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Text

```text
AI learns from data and AI uses data
```

## Expected output
```json
[
  {
    "term": "ai",
    "count": 2,
    "frequency": 0.25
  },
  {
    "term": "data",
    "count": 2,
    "frequency": 0.25
  },
  {
    "term": "learns",
    "count": 1,
    "frequency": 0.13
  },
  {
    "term": "from",
    "count": 1,
    "frequency": 0.13
  },
  {
    "term": "and",
    "count": 1,
    "frequency": 0.13
  },
  {
    "term": "uses",
    "count": 1,
    "frequency": 0.13
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
