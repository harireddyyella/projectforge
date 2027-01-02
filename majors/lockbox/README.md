# Lockbox

Keep encrypted files locally and require a passphrase for every retrieval. Educational demo for disposable data only. No independent security audit or password recovery. Use a unique practice passphrase. Stored in this browser. Labels are public. Back up before clearing storage. Each retrieval requires the original passphrase.

## Run locally

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/lockbox/ in Chrome. Run `node --test lockbox/test.mjs` with Node 22.

## Workflow

Use HTTPS or localhost. Enter and confirm a practice passphrase when creating data. Enter it again for retrieval. Backup files are JSON packages with a format ID, salt, IV and encrypted data. The browser derives an AES-GCM key from the passphrase with PBKDF2-SHA256 and a fresh salt. This teaching project shares an origin with other demos. Never use real secrets.

## Assignment

Store two sample files with different passphrases. Verify independent retrieval and restore a backup in a fresh browser. Follow the event handlers in app.mjs and add a test in test.mjs for a boundary of engine.mjs.
