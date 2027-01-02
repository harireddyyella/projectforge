# KeyDesk

Generate practice passwords and manage an encrypted collection with automatic locking. Educational demo for disposable data only. No independent security audit or password recovery. Use a unique practice passphrase. Locks after two minutes. Restore a backup only into an empty profile.

## Run locally

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/keydesk/ in Chrome. Run `node --test keydesk/test.mjs` with Node 22.

## Workflow

Use HTTPS or localhost. Enter and confirm a practice passphrase when creating data. Enter it again for retrieval. Backup files are JSON packages with a format ID, salt, IV and encrypted data. The browser derives an AES-GCM key from the passphrase with PBKDF2-SHA256 and a fresh salt. This teaching project shares an origin with other demos. Never use real secrets.

## Assignment

Create sample entries, lock the vault and inspect the stored ciphertext. Restore a backup in a fresh profile and test incorrect input. Follow the event handlers in app.mjs and add a test in test.mjs for a boundary of engine.mjs.
