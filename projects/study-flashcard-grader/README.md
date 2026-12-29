# Study Flashcard Grader

## Problem
Check short-answer flashcards against learner-provided answers.

## Learning outcomes
- Model a Academics problem as a deterministic function.
- Validate input and compare the output against a known fixture.

## Run
From repository root, run `python3 -m http.server 8000`, open `http://localhost:8000` and search for this title. No API key is required.

## Sample input
Question; expected answer; actual answer per line

```text
SQL stands for;Structured Query Language;structured query language
2+2;4;5
```

## Expected output
```json
[
  {
    "question": "sql stands for",
    "correct": true
  },
  {
    "question": "2+2",
    "correct": false
  }
]
```

## Source and testing
The algorithm is in `logic.mjs`; sample fixture is in `fixture.json`. Run `node --test tests/projects.test.mjs` from the repository root.

## Viva / extension
Explain the input assumptions and output. Test the boundary of each input field. Explain how the result would change with a different sample. Extend with an accessible UI, visualization, persistent storage or API as appropriate.

## Scope
Educational prototype using sample data; not a safety-critical design, real institutional system or professional decision tool.
