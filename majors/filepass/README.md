# FilePass

Encrypt a file, transfer the package yourself and decrypt it in another browser. Educational demo for disposable data only. No independent security audit or password recovery. Use a unique practice passphrase. Send the downloaded package yourself and communicate its passphrase separately. Only open files from trusted sources.

## Run locally

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/filepass/ in Chrome. Run `node --test filepass/test.mjs` with Node 22.

## Workflow

Use HTTPS or localhost. Enter and confirm a practice passphrase when creating data. Enter it again for retrieval. Backup files are JSON packages with a format ID, salt, IV and encrypted data. The browser derives an AES-GCM key from the passphrase with PBKDF2-SHA256 and a fresh salt. This teaching project shares an origin with other demos. Never use real secrets.

## Assignment

Encrypt a sample file, then open the package on another device. Compare the original and recovered bytes and test an incorrect passphrase. Follow the event handlers in app.mjs and add a test in test.mjs for a boundary of engine.mjs.
