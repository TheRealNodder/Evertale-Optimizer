/* roster-screenshot-ocr.js
   Same-origin OCR adapter for roster screenshot import.

   Loads the vendored tesseract.js engine from ./vendor/tesseract only when an
   import starts. Images are read in the browser; nothing is uploaded. Every
   result still goes through the review table before anything is saved.

   The character detail screen has a fixed layout, so each field is read from
   its own small region first (much more reliable than one pass over the whole
   screenshot). Region reads are turned into canonical labelled lines; the
   whole-image text is appended as a fallback.
*/
(function (global) {
  "use strict";

  const BASE = "./vendor/tesseract/";
  // Boxes [x, y, width, height] on the 1280 x 588 character detail layout.
  const REF = { width: 1280, height: 588 };
  const REGIONS = {
    title: [116, 21, 250, 24],
    name: [116, 42, 250, 30],
    counter: [468, 42, 166, 26],
    ascensions: [467, 53, 168, 27],
    level: [867, 169, 176, 34],
    boost: [466, 171, 169, 37],
    potential: [465, 289, 175, 36],
    mastery: [867, 279, 175, 52]
  };
  let workerPromise = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (global.Tesseract) return resolve();
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("OCR engine could not be loaded"));
      document.head.append(script);
    });
  }

  function worker() {
    if (!workerPromise) {
      workerPromise = loadScript(`${BASE}tesseract.min.js?v=7.0.0`).then(() => global.Tesseract.createWorker("eng", 1, {
        workerPath: `${BASE}worker.min.js`,
        corePath: `${BASE}tesseract-core-simd-lstm.wasm.js`,
        langPath: BASE.replace(/\/$/, ""),
        gzip: true,
        workerBlobURL: false
      })).catch(error => { workerPromise = null; throw error; });
    }
    return workerPromise;
  }

  // Draw a source rectangle scaled up, in greyscale, inverted to dark text on a
  // light background when the source is mostly dark (game UI text is light).
  function render(bitmap, sx, sy, sw, sh, scale) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(sw * scale));
    canvas.height = Math.max(1, Math.round(sh * scale));
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const px = image.data;
    let total = 0;
    for (let i = 0; i < px.length; i += 4) {
      const y = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
      px[i] = px[i + 1] = px[i + 2] = y;
      total += y;
    }
    if (total / (px.length / 4) < 128) {
      for (let i = 0; i < px.length; i += 4) px[i] = px[i + 1] = px[i + 2] = 255 - px[i];
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  }

  function matchesLayout(bitmap) {
    const ratio = (bitmap.width / bitmap.height) / (REF.width / REF.height);
    return Math.abs(ratio - 1) <= 0.04;
  }

  // Read "current/cap" even when OCR turns the slash into 1, l, I or |
  // ("27/40" -> "27140"). A split is accepted only when exactly one reading is
  // valid (1 <= current <= cap <= maxCap, and cap in allowedCaps when given).
  function fraction(text, maxCap, allowedCaps) {
    const source = String(text || "");
    const clean = source.match(/(\d{1,3})\s*\/\s*(\d{1,3})/);
    const ok = (cur, cap) => cur >= 0 && cap >= 1 && cur <= cap && cap <= maxCap && (!allowedCaps || allowedCaps.includes(cap));
    if (clean && ok(Number(clean[1]), Number(clean[2]))) return { cur: Number(clean[1]), cap: Number(clean[2]) };
    const found = [];
    for (const run of source.match(/\d[\d1lI|]{2,7}/g) || []) {
      for (let i = 1; i < run.length - 1; i++) {
        if (!"1lI|".includes(run[i])) continue;
        const left = run.slice(0, i), right = run.slice(i + 1);
        if (!/^\d+$/.test(left) || !/^\d+$/.test(right) || left.length > 3 || right.length > 3) continue;
        if (ok(Number(left), Number(right))) found.push({ cur: Number(left), cap: Number(right) });
      }
    }
    return found.length === 1 ? found[0] : null;
  }

  // Awakening dots, read from pixels (calibrated on real 1280 x 588 screens).
  // Pre-ascension: four gold (filled) / grey (empty) dots at y 76.
  // Ascended: four cyan dots at y 126, only checked when "Ascensions 1/1" is read.
  const DOTS = {
    pre: [[524, 76], [542, 76], [559, 76], [577, 76]],
    ascended: [[182, 126], [193, 126], [205, 126], [216, 126]]
  };
  const isGold = (r, g, b) => r >= 200 && g >= 150 && r - b >= 75 && g - b >= 50;
  const isGrey = (r, g, b) => r >= 100 && r <= 200 && Math.abs(r - g) <= 21 && Math.abs(g - b) <= 24;
  const isCyan = (r, g, b) => g >= 159 && b >= 124 && g - r >= 40 && b - r >= 25;

  // pixel(x, y) -> [r, g, b] on the 1280 x 588 reference grid.
  function countWindow(pixel, cx, cy, test) {
    let n = 0;
    for (let y = cy - 3; y <= cy + 3; y++) for (let x = cx - 3; x <= cx + 3; x++) { const [r, g, b] = pixel(x, y); if (test(r, g, b)) n++; }
    return n;
  }

  // Number of filled pre-ascension dots, or null when any dot is unclear or
  // the order is not "filled first, then empty".
  function readPreDots(pixel) {
    const states = DOTS.pre.map(([x, y]) => {
      const gold = countWindow(pixel, x, y, isGold) >= 25;
      const grey = countWindow(pixel, x, y, isGrey) >= 25;
      return gold && !grey ? "filled" : grey && !gold ? "empty" : null;
    });
    if (states.includes(null)) return null;
    const filled = states.filter(s => s === "filled").length;
    return states.every((s, i) => (i < filled ? s === "filled" : s === "empty")) ? filled : null;
  }

  // 4 when all four cyan ascended dots are visible, otherwise null.
  function readAscendedDots(pixel) {
    return DOTS.ascended.every(([x, y]) => countWindow(pixel, x, y, isCyan) >= 12) ? 4 : null;
  }

  // Region text -> canonical labelled lines that parseRosterText understands.
  // Numbers are taken only from the region where that field is displayed.
  function canonicalLines(reads, dots = {}, notes = []) {
    const lines = [];
    const clean = text => String(text || "").replace(/\s+/g, " ").trim();
    if (clean(reads.title)) lines.push(clean(reads.title));
    if (clean(reads.name)) lines.push(clean(reads.name));
    const counterText = `${reads.counter || ""} ${reads.ascensions || ""}`;
    if (/asc/i.test(counterText)) {
      const asc = fraction(counterText.slice(counterText.search(/asc/i)), 1, [1]);
      if (asc) lines.push(`Ascensions ${asc.cur}/1`);
    }
    const ascended = lines.some(line => line === "Ascensions 1/1");
    const printed = /awak/i.test(counterText) ? fraction(counterText.slice(counterText.search(/awak/i)), 4, [4]) : null;
    const dotCount = ascended ? (dots.ascended ?? null) : (dots.pre ?? null);
    if (printed && dotCount !== null && printed.cur !== dotCount) {
      notes.push("Awakening counter and dots disagree; please enter awakenings");
    } else if (printed) {
      lines.push(`Awakenings ${printed.cur}/4`);
    } else if (dotCount !== null) {
      lines.push(`Awakenings ${dotCount}/4`);
      notes.push(ascended ? "Awakenings read from the four cyan dots" : "Awakenings read from the dots");
    }
    const level = fraction(reads.level, 200);
    if (level && level.cur >= 1) lines.push(`Lv. ${level.cur}`);
    else {
      const lv = String(reads.level || "").match(/lv\.?\s*(\d{1,3})(?!\d)/i);
      if (lv) lines.push(`Lv. ${lv[1]}`);
    }
    const boost = String(reads.boost || "").match(/(\d{1,3})(?!.*\d)/);
    if (boost) lines.push(`Boost ${boost[1]}`);
    const potential = String(reads.potential || "").match(/(\d{1,3}(?:[.,]\d{1,2})?)\s*%/);
    if (potential) lines.push(`Potential ${potential[1].replace(",", ".")}%`);
    const mastery = fraction(reads.mastery, 40, [40]);
    if (mastery) lines.push(`Mastery ${mastery.cur}`);
    return lines;
  }

  async function recognize(file) {
    const w = await worker();
    const bitmap = await createImageBitmap(file);
    try {
      const reads = {};
      const confidences = [];
      if (matchesLayout(bitmap)) {
        const sx = bitmap.width / REF.width;
        const sy = bitmap.height / REF.height;
        await w.setParameters({ tessedit_pageseg_mode: "6" });
        for (const [key, [x, y, width, height]] of Object.entries(REGIONS)) {
          const canvas = render(bitmap, x * sx, y * sy, width * sx, height * sy, 3 / Math.max(sx, 0.5));
          const { data } = await w.recognize(canvas);
          reads[key] = (data && data.text) || "";
          if (["title", "name", "level", "boost", "potential"].includes(key)) confidences.push(Number(data && data.confidence) || 0);
        }
      }
      await w.setParameters({ tessedit_pageseg_mode: "3" });
      const scale = Math.min(2, 2600 / Math.max(bitmap.width, bitmap.height)) || 1;
      const full = await w.recognize(render(bitmap, 0, 0, bitmap.width, bitmap.height, scale));
      const fullText = (full.data && full.data.text) || "";
      const notes = [];
      const dots = {};
      if (confidences.length) {
        const ref = document.createElement("canvas");
        ref.width = REF.width; ref.height = REF.height;
        const rctx = ref.getContext("2d", { willReadFrequently: true });
        rctx.drawImage(bitmap, 0, 0, REF.width, REF.height);
        const data = rctx.getImageData(0, 0, REF.width, REF.height).data;
        const pixel = (x, y) => { const i = (Math.min(REF.height - 1, Math.max(0, y)) * REF.width + Math.min(REF.width - 1, Math.max(0, x))) * 4; return [data[i], data[i + 1], data[i + 2]]; };
        dots.pre = readPreDots(pixel);
        dots.ascended = readAscendedDots(pixel);
      }
      const regionLines = canonicalLines(reads, dots, notes);
      const confidence = confidences.length
        ? confidences.reduce((a, b) => a + b, 0) / confidences.length
        : Number(full.data && full.data.confidence) || 0;
      // When the region pass ran, the full-image text must not supply an awakening
      // value of its own: the counter/dots decision above is authoritative.
      const fallback = confidences.length ? fullText.replace(/awak[a-z]*/gi, "") : fullText;
      return { text: [...regionLines, fallback].join("\n"), confidence, regionLayout: confidences.length > 0, notes };
    } finally {
      bitmap.close && bitmap.close();
    }
  }

  global.EvertaleScreenshotOCR = { recognize, canonicalLines, fraction, readPreDots, readAscendedDots, DOTS, REGIONS, REF };
})(window);
