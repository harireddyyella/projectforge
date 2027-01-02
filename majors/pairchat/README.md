# PairChat

Exchange messages with a classmate, track receipts and export a transcript. Session data stays in memory. Save before closing. Use two Chrome windows on the same machine for the simplest setup.

## Run locally

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/pairchat/ in Chrome. Run `node --test pairchat/test.mjs` with Node 22.

## Workflow

Create an offer on the host. Paste it into the guest’s received code field and accept. Paste the guest answer back into the host and finish. Keep both windows open. The WebRTC data channel uses local candidates without a signaling server or TURN relay. Share connection codes privately with trusted peers. Reload both sides for a fresh connection.

## Assignment

Send a message in each direction and inspect delivery receipts. Disconnect one side and test how the sender handles failure. Follow the event handlers in app.mjs and add a test in test.mjs for a boundary of engine.mjs.
