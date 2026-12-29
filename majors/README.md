# Engineering project guides

[MotorLab](condition/README.md) · [WattWatch](energy/README.md) · [Slotwise](timetable/README.md)

# ProjectForge · Final-year AI labs

Start a static HTTP server from this folder with Python 3.9+ using `python3 -m http.server 8000 --bind 127.0.0.1`. Visit http://localhost:8000/pest/ or http://localhost:8000/sentiment/ for the included project. Camera access requires permission and HTTPS or localhost. Browser-only inference uses WebAssembly and a module worker. An internet connection is required to fetch Transformers.js from jsDelivr and the pretrained ONNX weights from Hugging Face. Allow several hundred MB of memory and download capacity. No API key is required.

## FieldLens · image classification

The browser acquires a still frame through getUserMedia or decodes a selected image. The canvas makes a square centre crop. A background worker runs [CLIP ViT-B/32](https://huggingface.co/Xenova/clip-vit-base-patch32) against a fixed list of text descriptions. The UI ranks the scores and flags a top score below 0.50 or a lead below 0.15. These are exploratory heuristics. The scores depend on the label set and can be misleading outside it. No bounding boxes or validated species diagnosis are provided. Store observations with verified labels, compare crop sensitivity and export predictions for evaluation. No photo is stored by the app.

**Research extension.** Evaluate on independent, locally relevant labelled examples. Keep photos of the same specimen together when splitting datasets. Compare per-class recall and false positives against a supervised image classifier. Report any coverage gaps. Avoid using the results for treatment decisions.

## ReviewLab · sentiment classification

Load English reviews as lines or tab-separated reference label and text. The worker uses [DistilBERT SST-2](https://huggingface.co/Xenova/distilbert-base-uncased-finetuned-sst-2-english). Its tokenizer converts each review to model inputs and the classification head scores two labels. The UI calculates a confusion matrix only for labelled reviews. Low confidence means a top score below 0.80. The sample demonstrates the workflow and does not establish general accuracy. Stored batches contain the text, so use non-sensitive examples and your own browser profile.

**Research extension.** Test a frozen labelled dataset, compare a simple baseline, report macro F1 and categorize errors by negation, sarcasm and domain. Document how you would add a neutral class with new labelled data.

## Architecture and validation

Each app has a separate HTML interface and app.mjs orchestration. shared.mjs implements CSV export. ai.mjs validates predictions and manages worker lifecycle. model.mjs loads the quantized model, reports progress and performs inference. The ZIP includes application source, not third-party model weights. Check the linked model cards for licensing and intended use. In the complete GitHub repository run `node --test tests/ai.test.mjs`. The browser test runs both applications against downloaded model weights using Playwright in CI.

**Viva exercises.** Why does the vision score change with the candidate set? How can class imbalance hide failures in accuracy? How do workers keep the page responsive? Change the thresholds and measure the tradeoff between coverage and error on a held-out dataset.
