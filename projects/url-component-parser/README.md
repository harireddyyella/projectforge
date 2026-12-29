# URL Component Parser

## Problem
Inspect the components of a regular HTTP or HTTPS URL locally.

## Learning outcomes
- Model a Web Development problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Example URL

```text
https://example.com:8443/docs?q=api#intro
```

## Expected output
```json
{
  "protocol": "https:",
  "host": "example.com",
  "port": "8443",
  "path": "/docs",
  "query": [
    [
      "q",
      "api"
    ]
  ],
  "fragment": "#intro"
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
