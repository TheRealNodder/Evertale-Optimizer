# Vendored OCR engine (screenshot import)

Served from this site so screenshots are read entirely in the browser and never uploaded.

| File | Package | Version | Licence |
| --- | --- | --- | --- |
| tesseract.min.js, worker.min.js | tesseract.js (dist) | 7.0.0 | Apache-2.0 |
| tesseract-core-simd-lstm.js, tesseract-core-simd-lstm.wasm | tesseract.js-core | 6.1.2 | Apache-2.0 |
| eng.traineddata.gz | @tesseract.js-data/eng (4.0.0_best_int) | 1.0.0 | Apache-2.0 |

Only the SIMD + LSTM engine build is included. Browsers without WebAssembly SIMD fall back to typing values by hand.
