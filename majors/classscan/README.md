# ClassScan

Create a roster, mark late arrivals and compare attendance across sessions.

## Start

From the folder containing shared.mjs, run `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/classscan/ in Chrome. Use Node 22 for `node --test classscan/test.mjs`.

## Try it

Open Show QR for Demo A, download the PNG and select it under Upload QR image. Repeat the upload and verify rejection. Use HTTPS or localhost and grant camera permission to scan directly. Export the roster before clearing storage.

## Design

engine.mjs handles session and roster transitions. app.mjs renders QR images, decodes camera or file pixels locally and saves to localStorage. Codes contain random session and entry identifiers. Use one organizer browser profile and one tab. This is a practice project with no server, identity verification or protection against sharing screenshots. Use aliases only.

## Exercise

Close a session and start another with the same roster. Check that the prior QR fails. Compare the attendance percentages after closing both sessions.

The ZIP includes QR Code Generator by Kazuhiko Arase and jsQR. See qr-licenses.txt for attribution and licenses.
