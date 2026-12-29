# K Means Assignment

## Problem
Perform one assignment and centroid update step for two-dimensional points.

## Learning outcomes
- Model a AI & ML problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
JSON points and centroids

```text
{"points":[[1,1],[2,2],[8,8],[9,9]],"centroids":[[0,0],[10,10]]}
```

## Expected output
```json
{
  "labels": [
    0,
    0,
    1,
    1
  ],
  "centroids": [
    [
      1.5,
      1.5
    ],
    [
      8.5,
      8.5
    ]
  ]
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
