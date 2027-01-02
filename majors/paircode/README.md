# PairCode

Edit code live with a partner, pass editing control and save a source file. Session data stays in memory. Save before closing. Use two Chrome windows on the same machine for the simplest setup.

## Run locally

From the directory containing shared.mjs run `python3 -m http.server 8080 --bind 127.0.0.1`. Open http://127.0.0.1:8080/paircode/ in Chrome. Run `node --test paircode/test.mjs` with Node 22.

## Workflow

Create an offer on the host. Paste it into the guest’s received code field and accept. Paste the guest answer back into the host and finish. Keep both windows open. The WebRTC data channel uses local candidates without a signaling server or TURN relay. Share connection codes privately with trusted peers. Reload both sides for a fresh connection.

## Assignment

Give control to the guest, edit there and verify the host receives the new text. Add line numbers without changing the shared source. Follow the event handlers in app.mjs and add a test in test.mjs for a boundary of engine.mjs.
