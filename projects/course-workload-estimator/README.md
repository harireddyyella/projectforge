# Course Workload Estimator

## Problem
Sum weekly lecture and lab hours and flag overload against a chosen limit.

## Learning outcomes
- Model a Academics problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Weekly limit; then subject, lecture hours, lab hours

```text
25
DBMS,4,2
OS,4,3
Math,5,0
```

## Expected output
```json
{
  "hours": 18,
  "remaining": 7,
  "overloaded": false
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
