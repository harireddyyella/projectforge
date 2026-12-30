# Cutroom · browser video editor

Extract the ZIP and run `python3 -m http.server 8080 --bind 127.0.0.1` beside shared.mjs. Open http://127.0.0.1:8080/studio/ in recent desktop Chrome. In the repository or combined kit, start in majors. Run `node --test studio/test.mjs` using Node 22.13+. The hosted catalog and ZIP links require the site layout.

## Workflow

Play the original animated sample, or import a browser-decodable file from 0.25 seconds to 30 minutes. Try `trim 1 to 4, warm, portrait, add text "Trip"`. Use commas between supported phrases. Reset and undo are available. Only edit settings, including text and the file identifier, persist locally. Reopen the original file and use Restore saved edit before changing controls. Export in the foreground, then choose Save video. No upload or login is required.

## Student build

1. Implement a pure parser for the supported commands in engine.mjs. Reject the whole edit if a command fails. Compute a centred crop and even canvas dimensions.
2. Use the HTML video clock for imported footage. scene.mjs draws an original animated sample. Render with Canvas 2D at up to 1280 pixels on the long side. A title covers the selected clip. Filters depend on Canvas filter support.
3. On request, use Transformers.js and quantized Xenova/clip-vit-base-patch32 via jsDelivr and Hugging Face. The first download may consume hundreds of MB. The worker compares six sampled raw frames with the prompt and reference labels. Scores are relative, can be low for every frame and do not prove a subject is present. The command parser is deterministic. No Gemini API is used.
4. Capture the canvas and route source audio via Web Audio unless muted. MediaRecorder writes WebM or MP4 depending on the browser. Export is real-time and timing is approximate. Stay in the foreground and avoid long clips on low-memory devices. This version edits one contiguous clip. It does not generate footage or transcribe speech.

## Experiment

Compare manual scene annotations with the first three suggested timestamps across five clips you own. Report recall within one second and the effect of doubling the sample count. Test muted and unmuted exports, landscape and portrait dimensions, undo, unsupported commands and invalid files.
