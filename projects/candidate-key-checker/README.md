# Candidate Key Checker

## Problem
Test whether chosen columns uniquely identify rows in a JSON relation.

## Learning outcomes
- Model a Databases problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
JSON with columns and rows

```text
{"columns":["id"],"rows":[{"id":1},{"id":2},{"id":1}]}
```

## Expected output
```json
{
  "unique": false,
  "duplicates": 1
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
