# SignalLab · Electronics and instrumentation

Locate interference in sensor data, filter the signal and compare time and frequency plots before and after processing.

## Run locally

Unzip the download and open a terminal in the folder containing shared.mjs. In the full repository use the majors directory. Run `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/signal/. Run `node --test signal/test.mjs` with Node 22. No external package or account is needed. The catalog and ZIP links point to the hosted folder structure.

## Build and verify

Start with signal/index.html for input names. Implement analyse in engine.mjs and compare against test.mjs. Connect it to app.mjs with setup in shared.mjs. Successful submissions save inputs in this browser under pf.signal.v1. Load the sample and submit to replace your previous settings. An imported file replaces the text field and is limited to 100 KB. Use plain text without a header or CSV quoting.

Provide 64 to 4096 uniformly sampled amplitudes and their sampling rate. Use comma or newline separators. The sample has 512 points at 1024 Hz.

1. Build a windowed sinc low-pass kernel with an odd tap count. Multiply by a Hamming window and normalize the sum to one for DC preservation. Apply centred convolution with reflected boundaries. This is offline filtering and requires future samples.
2. Subtract the mean for spectral analysis, apply a Hann window, zero-pad to a power of two and implement the radix-2 FFT. Normalize by the window sum and double positive-frequency magnitudes except Nyquist. Padding interpolates the frequency grid without adding information.
3. Check 32 Hz and 180 Hz before and after the default filter. The filtered 32 Hz amplitude should be within 0.05 of one and 180 Hz below 0.01. Export time and frequency CSVs. Compare the FFT against a direct DFT using the same window.
4. Document the tradeoff between transition bandwidth and computation time. Explain why filtering a sampled signal cannot undo aliasing.

Peak values are estimates at FFT bin centres. The input may contain real high-frequency content. Keep a copy of your original data.

## Student project

Sweep the cutoff and filter length. Record the effect on both sample tones and compare boundary behaviour. Repeat with a frequency between FFT bins and explain spectral leakage.

Submit the source, test results, input files, exported results and an explanation of one failure case. Use fictional examples or data you are permitted to process.
