# Phishing Link Awareness

## Problem
Flag simple URL warning signs in a fictional link; not a safety verdict.

## Learning outcomes
- Model a Cybersecurity problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Sample HTTP(S) URL, do not visit it

```text
http://192.0.2.1/login
```

## Expected output
```json
{
  "flags": [
    "No HTTPS",
    "IP address host"
  ],
  "verdict": "Manual verification required"
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
