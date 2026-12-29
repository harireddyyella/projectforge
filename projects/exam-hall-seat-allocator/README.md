# Exam Hall Seat Allocator

## Problem
Allocate fictional roll numbers across rooms in capacity order.

## Learning outcomes
- Model a Academics problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Room capacity, then roll numbers separated by commas

```text
3
S01,S02,S03,S04,S05,S06,S07
```

## Expected output
```json
[
  {
    "student": "S01",
    "room": 1,
    "seat": 1
  },
  {
    "student": "S02",
    "room": 1,
    "seat": 2
  },
  {
    "student": "S03",
    "room": 1,
    "seat": 3
  },
  {
    "student": "S04",
    "room": 2,
    "seat": 1
  },
  {
    "student": "S05",
    "room": 2,
    "seat": 2
  },
  {
    "student": "S06",
    "room": 2,
    "seat": 3
  },
  {
    "student": "S07",
    "room": 3,
    "seat": 1
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
