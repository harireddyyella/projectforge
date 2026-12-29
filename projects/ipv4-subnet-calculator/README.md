# IPv4 Subnet Calculator

## Problem
Find network and broadcast of an IPv4 CIDR block.

## Learning outcomes
- Model a Networking problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
IPv4/CIDR

```text
192.168.1.75/26
```

## Expected output
```json
{
  "network": "192.168.1.64",
  "broadcast": "192.168.1.127",
  "addresses": 64
}
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
