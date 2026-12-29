# Elective Preference Allocator

## Problem
Simulate first-come first-served elective allocation for fictional students; not actual college policy.

## Learning outcomes
- Model a Academics problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Capacity per elective on first line, then student and ranked electives

```text
AI:1,Cloud:2
S1,AI,Cloud
S2,AI,Cloud
S3,Cloud
```

## Expected output
```json
[
  {
    "student": "S1",
    "elective": "AI"
  },
  {
    "student": "S2",
    "elective": "Cloud"
  },
  {
    "student": "S3",
    "elective": "Cloud"
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
