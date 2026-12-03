/* roster-screenshot-import.js
   Import character progress from roster screenshots, entirely in the browser.

   - Screenshots never leave the device: nothing is uploaded.
   - SHA-256 of the exact file bytes skips screenshots that were already imported.
   - Text is read by an optional same-origin OCR adapter (window.EvertaleScreenshotOCR).
     Without it, every field is entered by hand in the review table.
   - A screenshot is saved automatically when its name and title together
     identify exactly one character with no competing match, reading confidence
     is at least 70%, the awakening counter and dots agree, no other screenshot
     in the batch is the same character, and at least one value was read. Saves
     go through EvertaleRosterProfiles.applyReviewedImport (explicit fields
     only, range checks apply; the form selection is never changed and nothing
     is inferred from level). Blank values stay unchanged; 0 and "No" are values.
   - Anything else stays in the table, with the reason, to be fixed and saved by
     hand. Readable rows in the same batch are still saved.
   - Every saved character is also ticked Owned on the roster (the same list the
     Owned checkboxes use). Undo un-ticks only characters that this import newly
     marked Owned and whose profile it restores.
   - "Undo Last Import" reverts only the profiles that import wrote, and only
     while they still hold the imported values; later edits and account settings
     are kept. Those screenshots can then be imported again.
*/
(function (global) {
  "use strict";

  const HASH_KEY = "evertale_screenshot_hashes_v1";
  const UNDO_KEY = "evertale_screenshot_undo_v1";
  // Owned list used by the roster cards (app.js); the legacy key is kept in sync.
  const OWNED_KEY = "evertale_owned_units_v1";
  const OWNED_LEGACY_KEY = "evertale_owned";

  // Tick (or un-tick) Owned for character ids. The saved list is the base, so
  // ownership changes made in another tab are kept. The open roster page's
  // live Set is then refreshed so its checkboxes update at once.
  // Returns { changed, warning }: changed = ids whose saved Owned state changed
  // (the primary key was written); warning = text when something partly failed.
  // Throws only when nothing could be saved.
  function setOwned(ids, owned) {
    const read = key => { try { return JSON.parse(global.localStorage.getItem(key) || "null"); } catch (_) { return null; } };
    const current = read(OWNED_KEY);
    const list = Array.isArray(current) && current.length ? current : (read(OWNED_LEGACY_KEY) || []);
    const set = new Set(Array.isArray(list) ? list.map(String) : []);
    const changed = [];
    for (const id of ids) {
      if (!id || set.has(id) === owned) continue;
      if (owned) set.add(id); else set.delete(id);
      changed.push(id);
    }
    const result = { changed, warning: "" };
    if (!changed.length) return result;
    const text = JSON.stringify([...set]);
    global.localStorage.setItem(OWNED_KEY, text);
    try { global.localStorage.setItem(OWNED_LEGACY_KEY, text); }
    catch (_) { result.warning = "Owned was saved, but the older copy of the Owned list could not be updated."; }
    const live = global.__evertaleRosterState && global.__evertaleRosterState.owned;
    if (live && typeof live.add === "function") {
      live.clear();
      for (const id of set) live.add(id);
      try { if (typeof global.renderRoster === "function") global.renderRoster(); } catch (_) {}
      try { if (typeof global.refreshOptimizerFromOwned === "function") global.refreshOptimizerFromOwned(); } catch (_) {}
    }
    return result;
  }
  const FIELDS = ["level", "awakening", "potential", "boost", "mastery"];
  const LABELS = { level: "Level", awakening: "Awakenings", potential: "Potential %", boost: "Boost", mastery: "Mastery" };

  function norm(value) {
    return String(value == null ? "" : value).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();
  }

  // ---- pure helpers (exported for tests) ----

  function toHex(buffer) {
    return Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, "0")).join("");
  }

  async function sha256(buffer) {
    return toHex(await global.crypto.subtle.digest("SHA-256", buffer));
  }

  function numberAfter(text, pattern) {
    const match = text.match(pattern);
    return match ? Number(match[1]) : null;
  }

  // Parse OCR text from a character detail screen. Every field is optional:
  // a value is returned only when a labelled number is found, never guessed.
  function parseRosterText(text) {
    const flat = String(text || "").replace(/[ \t]+/g, " ");
    const out = {
      level: numberAfter(flat, /\bLv\.?\s*(\d{1,3})\b/i),
      potential: numberAfter(flat, /\bPotential\b[^0-9]{0,12}(\d{1,3}(?:\.\d{1,2})?)\s*%/i),
      boost: numberAfter(flat, /\bBoosts?\b[^0-9]{0,12}\+?\s*(\d{1,3})\b/i),
      mastery: numberAfter(flat, /\bMastery\b[^0-9]{0,12}(?:Lv\.?\s*)?(\d{1,2})\b/i),
      awakening: numberAfter(flat, /\bAwaken(?:ing|ings)?\b[^0-9]{0,12}([0-4])\s*(?:\/\s*4)?\b/i),
      ascended: null
    };
    const ascension = flat.match(/\bAscen\w*\b[^0-9]{0,12}([01])\s*\/\s*1\b/i);
    if (ascension) out.ascended = ascension[1] === "1";
    const ranges = { level: [1, 200], potential: [0, 100], boost: [0, 300], mastery: [0, 40], awakening: [0, 4] };
    for (const [key, [lo, hi]] of Object.entries(ranges)) {
      if (out[key] !== null && !(out[key] >= lo && out[key] <= hi)) out[key] = null;
    }
    return out;
  }

  // Normalised edit-distance similarity, 1 = identical.
  function similarity(a, b) {
    if (a === b) return 1;
    const m = a.length, n = b.length;
    if (!m || !n) return 0;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return 1 - prev[n] / Math.max(m, n);
  }

  // Build a resolver from the family bundle. Name + title must identify one
  // family; a name shared by several families is never guessed.
  function buildResolver(entries) {
    const byPair = new Map();
    const byName = new Map();
    const byTitle = new Map();
    const add = (map, key, family) => {
      if (!key) return;
      if (!map.has(key)) map.set(key, new Set());
      map.get(key).add(family);
    };
    const families = [];
    for (const entry of entries || []) {
      const family = entry && entry.family;
      if (!family) continue;
      families.push({ family, name: entry.name || family, title: entry.title || "" });
      const names = new Set([entry.name, ...(entry.states || []).map(s => s.name)].map(norm).filter(Boolean));
      const titles = new Set([entry.title, ...(entry.states || []).map(s => s.title)].map(norm).filter(Boolean));
      for (const n of names) {
        add(byName, n, family);
        for (const t of titles) add(byPair, `${n}|${t}`, family);
      }
      for (const t of titles) add(byTitle, t, family);
    }
    const unique = set => (set && set.size === 1 ? [...set][0] : null);
    function resolve(text) {
      const lines = String(text || "").split(/\r?\n/).map(norm).filter(Boolean);
      const pairHits = new Set();
      const titleHits = new Set();
      const nameHits = new Set();
      for (let i = 0; i < lines.length; i++) {
        for (let j = Math.max(0, i - 2); j <= Math.min(lines.length - 1, i + 2); j++) {
          if (i === j) continue;
          for (const hit of byPair.get(`${lines[i]}|${lines[j]}`) || []) pairHits.add(hit);
        }
        // A line that is also a name shared by several families (e.g. "Ludmilla",
        // which is both a basic unit's title and many units' name) is not a title hit.
        const sharedName = (byName.get(lines[i]) || new Set()).size > 1;
        const t = sharedName ? null : unique(byTitle.get(lines[i])); if (t) titleHits.add(t);
        const n = unique(byName.get(lines[i])); if (n) nameHits.add(n);
      }
      if (pairHits.size > 1) return { family: null, how: "unresolved", competing: true };
      const pairHit = unique(pairHits);
      if (pairHit) {
        const others = [...titleHits, ...nameHits].filter(f => f !== pairHit);
        return { family: pairHit, how: "name + title", competing: others.length > 0 };
      }
      if (titleHits.size === 1) return { family: [...titleHits][0], how: "title" };
      if (nameHits.size === 1) return { family: [...nameHits][0], how: "name" };
      // OCR often misreads a letter or two. Accept the closest catalog title only
      // when it is clearly better than any other title and names one family.
      let best = null;
      let second = 0;
      for (const line of lines.slice(0, 6)) {
        if (line.length < 4 || (byName.get(line) || new Set()).size > 1) continue;
        for (const [title, set] of byTitle) {
          const score = similarity(line, title);
          if (!best || score > best.score) { if (best) second = Math.max(second, best.score); best = { score, title, set }; }
          else if (score > second) second = score;
        }
      }
      if (best && best.score >= 0.85 && best.score - second >= 0.05 && best.set.size === 1) {
        return { family: [...best.set][0], how: "title (approximate)" };
      }
      return { family: null, how: "unresolved" };
    }
    return { resolve, families };
  }

  function loadHashes() {
    try { return new Set(JSON.parse(global.localStorage.getItem(HASH_KEY) || "[]")); } catch (_) { return new Set(); }
  }

  function saveHashes(set) {
    global.localStorage.setItem(HASH_KEY, JSON.stringify([...set]));
  }

  // Turn reviewed table rows into store rows. Blank cells stay unset.
  function reviewedRows(rows) {
    return rows.filter(row => row.approved).map(row => {
      const fields = {};
      for (const key of FIELDS) {
        const raw = row.fields[key];
        if (raw === "" || raw === null || raw === undefined) continue;
        fields[key] = Number(raw);
      }
      if (row.fields.ascended === "yes") fields.ascended = true;
      if (row.fields.ascended === "no") fields.ascended = false;
      return { id: row.family, fields };
    });
  }

  const AUTO_MIN_CONFIDENCE = 70;
  const hasValue = v => v !== "" && v !== null && v !== undefined;

  // Why a row cannot be saved automatically ("" when it can). `rows` is the
  // whole batch, used to hold screenshots that name the same character.
  function holdReason(row, rows = [row]) {
    if (!row || row.duplicate) return "already imported";
    if (row.ocrError) return "text reading failed";
    if (row.competing) return "the text also matches another character";
    if (!row.family) return "character not recognised";
    if (row.how !== "name + title") return `character matched by ${row.how} only`;
    if (!Number.isFinite(row.confidence) || row.confidence < AUTO_MIN_CONFIDENCE) return "low reading confidence";
    if ((row.ocrNotes || []).some(note => /disagree/i.test(note))) return "awakening counter and dots disagree";
    if (rows.some(other => other !== row && !other.duplicate && other.family === row.family)) return "another screenshot in this batch is the same character";
    const f = row.fields || {};
    if (!FIELDS.some(key => hasValue(f[key])) && f.ascended !== "yes" && f.ascended !== "no") return "no values were read";
    return "";
  }

  const autoApprovable = (row, rows) => holdReason(row, rows) === "";

  // Save rows (all-or-nothing first, then one at a time so a rejected value
  // never blocks the others). Records exactly what each saved profile was
  // before and after, for a targeted undo. Rejected rows get row.saveError.
  function saveRows(candidates, store) {
    if (!candidates.length) return { saved: [], changes: [] };
    const ids = candidates.map(r => r.family);
    const snapshot = () => { const p = store.loadState().profiles || {}; return Object.fromEntries(ids.map(id => [id, p[id] ? JSON.parse(JSON.stringify(p[id])) : null])); };
    const before = snapshot();
    let saved;
    try {
      store.applyReviewedImport(reviewedRows(candidates));
      saved = candidates;
    } catch (_) {
      saved = [];
      for (const row of candidates) {
        try { store.applyReviewedImport(reviewedRows([row])); saved.push(row); }
        catch (error) { row.approved = false; row.saveError = error && error.message ? error.message : "not saved"; }
      }
    }
    const after = snapshot();
    return { saved, changes: saved.map(r => ({ id: r.family, before: before[r.family], after: after[r.family] })) };
  }

  function autoSave(rows, store) {
    const candidates = rows.filter(row => autoApprovable(row, rows));
    for (const row of candidates) row.approved = true;
    return saveRows(candidates, store);
  }

  // Revert profiles that still hold exactly what the import wrote.
  function undoImport(record, store) {
    const s = store.loadState();
    const restored = [];
    const kept = [];
    const hashes = [];
    for (const change of (record && record.changes) || []) {
      const current = s.profiles[change.id];
      if (JSON.stringify(current ?? null) !== JSON.stringify(change.after ?? null)) { kept.push(change.id); continue; }
      if (change.before) s.profiles[change.id] = change.before; else delete s.profiles[change.id];
      restored.push(change.id);
      if (change.hash) hashes.push(change.hash);
    }
    if (restored.length) store.saveState(s, { importedProfileIds: restored });
    // An ownership failure never stops the restored screenshots being unmarked.
    let unowned = [];
    let ownedWarning = "";
    try {
      const result = setOwned(((record && record.changes) || []).filter(c => c.newlyOwned && restored.includes(c.id)).map(c => c.id), false);
      unowned = result.changed;
      ownedWarning = result.warning;
    } catch (_) { ownedWarning = "The Owned boxes could not be un-ticked; please un-tick them by hand if needed."; }
    // Older local records did not associate each hash with a profile.
    if (!kept.length && Array.isArray(record?.hashes)) hashes.push(...record.hashes);
    return { restored, kept, hashes, unowned, ownedWarning };
  }

  // ---- browser UI ----

  let resolverPromise = null;
  function resolver() {
    if (!resolverPromise) {
      const version = (global.EVERTALE_LIVE_CONFIG && global.EVERTALE_LIVE_CONFIG.dataVersion) || "";
      resolverPromise = fetch(`./apkfiles/entries/bundles/character_families.bundle.json?v=${encodeURIComponent(version)}`, { credentials: "same-origin" })
        .then(r => { if (!r.ok) throw new Error(`catalog ${r.status}`); return r.json(); })
        .then(bundle => buildResolver(bundle.entries));
    }
    return resolverPromise;
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "text") node.textContent = v;
      else if (k === "class") node.className = v;
      else node.setAttribute(k, v);
    }
    for (const child of children) node.append(child);
    return node;
  }

  function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = el("a", { href: url, download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function analyse(files, status) {
    const hashes = loadHashes();
    const { resolve } = await resolver();
    const ocr = global.EvertaleScreenshotOCR;
    const rows = [];
    const batch = new Set();
    for (const file of files) {
      const hash = await sha256(await file.arrayBuffer());
      if (hashes.has(hash) || batch.has(hash)) { rows.push({ file, hash, duplicate: hashes.has(hash) ? "imported" : "batch" }); continue; }
      batch.add(hash);
      status.textContent = `Reading ${file.name}…`;
      let text = "";
      let confidence = null;
      let ocrError = "";
      let ocrNotes = [];
      if (ocr && typeof ocr.recognize === "function") {
        try {
          const result = await ocr.recognize(file);
          text = typeof result === "string" ? result : String((result && result.text) || "");
          confidence = result && typeof result === "object" ? Number(result.confidence) : null;
          ocrNotes = result && Array.isArray(result.notes) ? result.notes.map(String) : [];
        } catch (error) { ocrError = error && error.message ? error.message : "text reading failed"; }
      }
      const parsed = parseRosterText(text);
      const match = resolve(text);
      rows.push({
        file, hash, duplicate: false, family: match.family, how: match.how, competing: !!match.competing, approved: false, confidence, ocrError, ocrNotes,
        fields: {
          level: parsed.level ?? "", awakening: parsed.awakening ?? "", potential: parsed.potential ?? "",
          boost: parsed.boost ?? "", mastery: parsed.mastery ?? "",
          ascended: parsed.ascended === null ? "" : (parsed.ascended ? "yes" : "no")
        }
      });
    }
    return rows;
  }

  function renderTable(host, rows, families, status) {
    host.replaceChildren();
    const table = el("table", { class: "screenshotImportTable" });
    table.append(el("tr", { class: "screenshotImportHead" }, ["Screenshot", "Character", "Level", "Awakenings", "Potential %", "Boost", "Mastery", "Ascended", "Approve"].map(h => el("th", { text: h }))));
    for (const row of rows) {
      const tr = el("tr");
      const thumb = el("img", { alt: row.file.name, class: "screenshotThumb" });
      thumb.src = URL.createObjectURL(row.file);
      tr.append(el("td", { "data-label": "Screenshot" }, [thumb, el("div", { class: "muted", text: row.file.name })]));
      if (row.duplicate) {
        tr.append(el("td", { colspan: "8", class: "muted", text: row.duplicate === "batch" ? "Same file as another screenshot in this batch. Skipped." : "Already imported (same file). Skipped." }));
        table.append(tr); continue;
      }
      const select = el("select", { class: "input", "aria-label": `Character for ${row.file.name}` });
      select.append(el("option", { value: "", text: "Choose character…" }));
      for (const f of families) select.append(el("option", { value: f.family, text: `${f.name}${f.title ? " – " + f.title : ""}` }));
      select.value = row.family || "";
      select.addEventListener("change", () => { row.family = select.value || null; });
      const notes = [row.family ? `Matched by ${row.how}` : "Not recognised – please choose"];
      const held = row.saveError ? `the value was rejected (${row.saveError})` : holdReason(row, rows);
      // These reasons already have their own note below.
      if (held && !["character not recognised", "text reading failed", "low reading confidence", "awakening counter and dots disagree"].includes(held)) notes.push(`Needs a check: ${held}`);
      if (row.ocrError) notes.push(`Text reading failed (${row.ocrError}); enter values by hand`);
      else if (row.confidence !== null && row.confidence < 70) notes.push(`Low reading confidence (${Math.round(row.confidence)}%) – check every value`);
      for (const note of row.ocrNotes || []) notes.push(note);
      tr.append(el("td", { "data-label": "Character" }, [select, el("div", { class: "muted", text: notes.join(". ") })]));
      for (const key of FIELDS) {
        const input = el("input", { class: "input", type: "number", inputmode: "decimal", "aria-label": key, value: String(row.fields[key]) });
        input.addEventListener("input", () => { row.fields[key] = input.value; });
        tr.append(el("td", { "data-label": LABELS[key] }, [input]));
      }
      const asc = el("select", { class: "input", "aria-label": "ascended" });
      for (const [v, t] of [["", "Unchanged"], ["yes", "Yes"], ["no", "No"]]) asc.append(el("option", { value: v, text: t }));
      asc.value = row.fields.ascended;
      asc.addEventListener("change", () => { row.fields.ascended = asc.value; });
      tr.append(el("td", { "data-label": "Ascended" }, [asc]));
      const ok = el("input", { type: "checkbox", "aria-label": `Approve ${row.file.name}` });
      ok.addEventListener("change", () => { row.approved = ok.checked; });
      tr.append(el("td", { "data-label": "Approve" }, [ok]));
      table.append(tr);
    }
    host.append(table);
    status.textContent = global.EvertaleScreenshotOCR
      ? "These screenshots need a hand: fix the values, then tick Approve and Save Approved."
      : "Automatic text reading is not available yet: enter the values from each screenshot, then tick Approve.";
  }

  function mount() {
    const toolbar = document.getElementById("deselectAll");
    if (!toolbar || document.getElementById("screenshotImportButton")) return;
    const style = el("style", { text: ".screenshotImportDialog{max-width:min(1100px,96vw);width:100%;color:inherit;background:var(--panel,#111);border:1px solid rgba(255,255,255,.2);border-radius:12px}.screenshotImportDialog::backdrop{background:rgba(0,0,0,.6)}.screenshotImportRows{overflow-x:auto;margin:10px 0}.screenshotImportTable{border-collapse:collapse;width:100%}.screenshotImportTable th,.screenshotImportTable td{padding:6px;border-bottom:1px solid rgba(255,255,255,.12);vertical-align:top;text-align:left}.screenshotImportTable input.input{width:5.5em}.screenshotThumb{max-width:110px;max-height:110px;display:block}.screenshotImportActions{display:flex;gap:8px;flex-wrap:wrap}@media (max-width:700px){.screenshotImportDialog{padding:12px}.screenshotImportTable,.screenshotImportTable tbody,.screenshotImportTable tr,.screenshotImportTable td{display:block;width:100%}.screenshotImportHead{display:none!important}.screenshotImportTable tr{border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:8px;margin-bottom:10px}.screenshotImportTable td{border:0;padding:4px 0;display:flex;gap:10px;align-items:center;justify-content:space-between}.screenshotImportTable td::before{content:attr(data-label);font-weight:600;flex:0 0 40%}.screenshotImportTable td[colspan]::before{content:none}.screenshotImportTable td>select.input,.screenshotImportTable input.input{flex:1;width:auto;min-width:0}.screenshotImportTable td[data-label=Character]{flex-wrap:wrap}.screenshotImportTable td[data-label=Character] .muted{flex-basis:100%}.screenshotImportTable td[data-label=Screenshot]{justify-content:flex-start}.screenshotImportTable input[type=checkbox]{width:24px;height:24px}}" });
    document.head.append(style);
    const button = el("button", { id: "screenshotImportButton", class: "btn", type: "button", text: "Import Screenshots" });
    toolbar.after(button);
    const dialog = el("dialog", { id: "screenshotImportDialog", class: "screenshotImportDialog", "aria-label": "Import screenshots" });
    const picker = el("input", { type: "file", accept: "image/png,image/jpeg,image/webp", multiple: "" });
    const status = el("div", { class: "muted", role: "status", "aria-live": "polite", text: "Clearly read screenshots are saved as soon as they are read; anything unclear is listed for you to check. Screenshots stay on this device. Nothing is uploaded." });
    const host = el("div", { class: "screenshotImportRows" });
    const backup = el("button", { class: "btn", type: "button", text: "Download Backup First" });
    const apply = el("button", { class: "btn", type: "button", text: "Save Approved" });
    const undo = el("button", { class: "btn", type: "button", text: "Undo Last Import" });
    const savedList = el("div", { class: "screenshotImportSaved" });
    const close = el("button", { class: "btn", type: "button", text: "Close" });
    dialog.append(el("h2", { text: "Import Screenshots" }), picker, status, savedList, host, el("div", { class: "screenshotImportActions" }, [backup, apply, undo, close]));
    document.body.append(dialog);

    let rows = [];
    let families = [];
    let unsavedUndo = null;
    // Keep undo available in this tab even if storage cannot persist its record.
    const remember = (saved, changes) => {
      const hashes = loadHashes();
      const added = new Map(saved.filter(row => !hashes.has(row.hash)).map(row => [row.family, row.hash]));
      const notes = [];
      let newlyOwned = new Set();
      try {
        const result = setOwned(saved.map(row => row.family), true);
        newlyOwned = new Set(result.changed);
        if (result.warning) notes.push(result.warning);
      } catch (_) { notes.push("The Owned boxes could not be updated."); }
      const record = { changes: changes.map(change => ({ ...change, hash: added.get(change.id), newlyOwned: newlyOwned.has(change.id) })) };
      try {
        global.localStorage.setItem(UNDO_KEY, JSON.stringify(record));
        unsavedUndo = null;
      } catch (_) {
        unsavedUndo = record;
        notes.push("Undo is available until you reload or close this page.");
      }
      try {
        for (const hash of added.values()) hashes.add(hash);
        if (added.size) saveHashes(hashes);
      } catch (_) { notes.push("Duplicate detection could not be updated."); }
      refreshUndo();
      return notes.length ? " " + notes.join(" ") : "";
    };
    const loadUndo = () => {
      if (unsavedUndo) return unsavedUndo;
      try { return JSON.parse(global.localStorage.getItem(UNDO_KEY) || "null"); } catch (_) { return null; }
    };
    const refreshUndo = () => { undo.disabled = picker.disabled || !loadUndo(); };
    refreshUndo();
    const familyName = id => { const f = families.find(x => x.family === id); return f ? `${f.name}${f.title ? " – " + f.title : ""}` : id; };
    const describe = row => {
      const parts = FIELDS.filter(k => row.fields[k] !== "" && row.fields[k] !== null && row.fields[k] !== undefined).map(k => `${LABELS[k]} ${row.fields[k]}`);
      if (row.fields.ascended === "yes") parts.push("Ascended");
      return `${familyName(row.family)}: ${parts.join(", ")}`;
    };
    undo.addEventListener("click", () => {
      const record = loadUndo();
      if (!record) return;
      try {
        const { restored, kept, hashes: revertedHashes, ownedWarning } = undoImport(record, global.EvertaleRosterProfiles);
        let hashNote = "";
        try {
          if (revertedHashes.length) {
            const hashes = loadHashes();
            for (const hash of revertedHashes) hashes.delete(hash);
            saveHashes(hashes);
          }
        } catch (_) { hashNote = " The screenshots could not be unmarked, so re-importing them may be skipped."; }
        global.localStorage.removeItem(UNDO_KEY);
        unsavedUndo = null;
        savedList.replaceChildren();
        const parts = [`Undone: ${restored.length} character${restored.length === 1 ? "" : "s"} restored.`];
        if (kept.length) parts.push(`${kept.length} kept because they were changed after the import (${kept.map(familyName).join(", ")}).`);
        if (ownedWarning) parts.push(ownedWarning);
        status.textContent = parts.join(" ") + hashNote;
      } catch (error) { status.textContent = `Undo failed: ${error.message}`; }
      refreshUndo();
    });
    button.addEventListener("click", () => dialog.showModal());
    close.addEventListener("click", () => dialog.close());
    backup.addEventListener("click", () => download(`evertale-roster-backup-${new Date().toISOString().slice(0, 10)}.json`, global.EvertaleRosterProfiles.exportText()));
    picker.addEventListener("change", async () => {
      const files = [...picker.files];
      if (picker.disabled || !files.length) return;
      picker.disabled = true;
      apply.disabled = true;
      refreshUndo();
      try {
        status.textContent = "Checking screenshots…";
        rows = await analyse(files, status);
        families = (await resolver()).families;
        savedList.replaceChildren();
        const { saved, changes } = autoSave(rows, global.EvertaleRosterProfiles);
        const hashNote = saved.length ? remember(saved, changes) : "";
        if (saved.length) savedList.append(el("h3", { text: `Saved automatically and marked Owned (${saved.length})` }), el("ul", {}, saved.map(r => el("li", { text: describe(r) }))));
        rows = rows.filter(r => !saved.includes(r));
        const pending = rows.filter(r => !r.duplicate).length;
        const skipped = rows.length - pending;
        if (rows.length) renderTable(host, rows, families, status);
        else host.replaceChildren();
        const summary = [saved.length ? `Saved ${saved.length} character${saved.length === 1 ? "" : "s"} automatically and marked ${saved.length === 1 ? "it" : "them"} Owned.` : "Nothing was clear enough to save automatically."];
        if (pending) summary.push(`${pending} need${pending === 1 ? "s" : ""} a hand below: fix the values, tick Approve, then Save Approved.`);
        if (skipped) summary.push(`${skipped} skipped (same file imported before or repeated).`);
        status.textContent = summary.join(" ") + hashNote;
      } catch (error) { status.textContent = `Could not read screenshots: ${error.message}`; }
      finally {
        picker.value = "";
        picker.disabled = false;
        apply.disabled = false;
        refreshUndo();
      }
    });
    apply.addEventListener("click", () => {
      try {
        const approved = rows.filter(r => !r.duplicate && r.approved);
        if (approved.some(r => !r.family)) throw new Error("Choose a character for every approved row.");
        if (new Set(approved.map(r => r.family)).size !== approved.length) throw new Error("Two approved rows are the same character; approve only one.");
        const store = global.EvertaleRosterProfiles;
        const ids = approved.map(r => r.family);
        const grab = () => { const p = store.loadState().profiles || {}; return Object.fromEntries(ids.map(id => [id, p[id] ? JSON.parse(JSON.stringify(p[id])) : null])); };
        const before = grab();
        const result = store.applyReviewedImport(reviewedRows(approved));
        const after = grab();
        const hashNote = remember(approved, ids.map(id => ({ id, before: before[id], after: after[id] })));
        rows = rows.filter(r => !approved.includes(r));
        renderTable(host, rows, families, status);
        status.textContent = `Saved ${result.updated} character${result.updated === 1 ? "" : "s"} and marked ${result.updated === 1 ? "it" : "them"} Owned.` + hashNote;
      } catch (error) { status.textContent = `Nothing saved: ${error.message}`; }
    });
  }

  global.EvertaleScreenshotImport = { parseRosterText, buildResolver, reviewedRows, holdReason, autoApprovable, autoSave, undoImport, setOwned, similarity, toHex, sha256, HASH_KEY, UNDO_KEY, OWNED_KEY };
  if (typeof document !== "undefined" && document.addEventListener) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  }
})(window);
