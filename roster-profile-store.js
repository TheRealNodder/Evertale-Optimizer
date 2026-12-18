/* roster-profile-store.js
   Local-only roster profile storage + lightweight stat estimator.

   Raw apkfiles/entries are never mutated. Everything saves to localStorage and can be exported/imported.
*/
(function (global) {
  "use strict";

  const PROFILE_KEY = "evertale_roster_profiles_v1";
  const ACCOUNT_DEFAULTS = {
    playerLevel: 300,
    fellowshipEnabled: true,
    fellowshipHp: 4900,
    fellowshipAtk: 750
  };

  // Leaves room for a formatted full-catalog export while bounding import work.
  const MAX_BACKUP_BYTES = 1024 * 1024;

  const AWAKENING = [1.00, 1.22, 1.44, 1.66, 1.88];

  function safeParse(raw, fallback) {
    try { return JSON.parse(raw); } catch (_) { return fallback; }
  }

  function nowIso() { return new Date().toISOString(); }

  function clamp(n, min, max) {
    const x = Number(n);
    if (!Number.isFinite(x)) return min;
    return Math.min(max, Math.max(min, x));
  }

  function normId(v) { return v == null ? "" : String(v); }

  function defaultProfile() {
    return {
      level: 1,
      stateIndex: -1,
      awakening: 0,
      ascended: false,
      potential: 0,
      boost: 0,
      mastery: 0,
      bonus: 0,
      updatedAt: nowIso()
    };
  }

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function normalizeAccount(account) {
    const source = isRecord(account) ? account : {};
    function integer(key, min, max) {
      const value = source[key];
      // Allow short numeric strings from older backups without coercing large
      // strings or objects, including values already in localStorage.
      if (typeof value !== "number" && !(typeof value === "string" && value.length <= 64)) {
        return ACCOUNT_DEFAULTS[key];
      }
      return Math.round(clamp(value, min, max));
    }
    return {
      playerLevel: integer("playerLevel", 1, 300),
      fellowshipEnabled: typeof source.fellowshipEnabled === "boolean"
        ? source.fellowshipEnabled : ACCOUNT_DEFAULTS.fellowshipEnabled,
      fellowshipHp: integer("fellowshipHp", 0, 999999),
      fellowshipAtk: integer("fellowshipAtk", 0, 999999),
      // The runtime stat engine supports account-level equipment defaults.
      ...(isRecord(source.gear) ? { gear: source.gear } : {})
    };
  }

  function loadState() {
    const parsed = safeParse(localStorage.getItem(PROFILE_KEY), null);
    if (!parsed || typeof parsed !== "object") {
      return { version: 1, account: { ...ACCOUNT_DEFAULTS }, profiles: {} };
    }
    return {
      version: 1,
      account: normalizeAccount(parsed.account),
      profiles: parsed.profiles && typeof parsed.profiles === "object" ? parsed.profiles : {}
    };
  }

  function saveState(state, detail) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({
      version: 1,
      account: { ...ACCOUNT_DEFAULTS, ...(state.account || {}) },
      profiles: state.profiles || {}
    }));
    window.dispatchEvent(new CustomEvent("evertaleRosterProfilesChanged", { detail }));
  }

  function getAccount() {
    return loadState().account;
  }

  function saveAccount(patch) {
    const s = loadState();
    s.account = normalizeAccount({ ...s.account, ...(patch || {}) });
    saveState(s);
    return s.account;
  }

  function getProfile(id) {
    const s = loadState();
    return { ...defaultProfile(), ...(s.profiles[normId(id)] || {}) };
  }

  function smartAscended(profile) {
    const p = { ...defaultProfile(), ...(profile || {}) };
    if (typeof p.ascensionOverride === "boolean") return p.ascensionOverride;
    return !!p.ascended || (Number(p.level) > 100 && Number(p.awakening) >= 4);
  }

  function saveProfile(id, patch) {
    const unitId = normId(id);
    if (!unitId) return null;
    const s = loadState();
    const prev = { ...defaultProfile(), ...(s.profiles[unitId] || {}) };
    const next = { ...prev, ...(patch || {}) };

    next.level = Math.round(clamp(next.level, 1, 200));
    next.stateIndex = Math.round(clamp(next.stateIndex, -1, 99));
    next.awakening = Math.round(clamp(next.awakening, 0, 4));
    next.potential = clamp(next.potential, 0, 100);
    next.boost = Math.round(clamp(next.boost, 0, 300));
    next.mastery = Math.round(clamp(next.mastery, 0, 40));
    next.bonus = Math.round(clamp(next.bonus, 0, 9999999));
    if (typeof prev.ascensionOverride === "boolean" && typeof patch?.ascended === "boolean") {
      next.ascensionOverride = patch.ascended;
    }
    next.ascended = smartAscended(next);
    next.updatedAt = nowIso();

    s.profiles[unitId] = next;
    saveState(s);
    return next;
  }

  function deleteProfile(id) {
    const s = loadState();
    delete s.profiles[normId(id)];
    saveState(s);
  }

  function boostFlat(boost) {
    const b = clamp(boost, 0, 300);
    if (b <= 90) return { hp: b * 14, atk: b * 3 };
    return {
      hp: 1260 + ((b - 90) * 311),
      atk: 270 + ((b - 90) * 73)
    };
  }

  function limitBreakMultiplier(level) {
    const lvl = clamp(level, 1, 200);
    if (lvl <= 100) return 1.00;
    if (lvl <= 120) return 1.08;
    if (lvl <= 140) return 1.16;
    if (lvl <= 160) return 1.24;
    if (lvl <= 180) return 1.32;
    return 1.40;
  }

  function rankBp(rank) {
    const r = clamp(rank, 0, 300);
    return Math.round((2000000 / 27000000) * Math.pow(r, 3));
  }

  function baseNumber(unit, key) {
    const stats = unit && unit.stats ? unit.stats : {};
    const value = stats[key] ?? unit?.[key] ?? 0;
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  function profileRefStat(profile, names) {
    for (const name of names) {
      const parsed = Number(profile && profile[name]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    return null;
  }

  function estimateUnitStats(unit, profileOverride, stateOverride) {
    const id = normId(unit && unit.id);
    const storedState = stateOverride && typeof stateOverride === "object" ? stateOverride : loadState();
    const account = { ...ACCOUNT_DEFAULTS, ...(storedState.account || {}) };
    const profile = { ...defaultProfile(), ...(storedState.profiles?.[id] || {}), ...(profileOverride || {}) };

    // Preferred path: use the runtime-style engine that mirrors the decompiled
    // MonsterInstance cached-stat architecture. Falls back to the legacy local
    // estimator if the engine is unavailable.
    if (global.EvertaleRuntimeStatEngine && typeof global.EvertaleRuntimeStatEngine.calculateUnit === "function") {
      try {
        return global.EvertaleRuntimeStatEngine.calculateUnit(unit, profile, account);
      } catch (err) {
        console.warn("[roster-profile-store] runtime stat engine failed; using fallback estimator", err);
      }
    }

    const level = clamp(profile.level, 1, 200);
    const lb = limitBreakMultiplier(level);
    const awk = AWAKENING[Math.round(clamp(profile.awakening, 0, 4))] || 1;
    const pot = 1 + (clamp(profile.potential, 0, 100) / 100);
    const flat = boostFlat(profile.boost);
    const fellowshipHp = account.fellowshipEnabled ? Number(account.fellowshipHp || 0) : 0;
    const fellowshipAtk = account.fellowshipEnabled ? Number(account.fellowshipAtk || 0) : 0;

    const seedHp = profileRefStat(profile, ["refHP", "refHp", "refStatHP", "anchorHp"]) ?? baseNumber(unit, "hp");
    const seedAtk = profileRefStat(profile, ["refATK", "refAtk", "refStatATK", "anchorAtk"]) ?? baseNumber(unit, "atk");
    const spd = baseNumber(unit, "spd");
    const levelScalar = ((level + 10) / 294) * lb;
    const ascended = smartAscended(profile);

    const ascHp = ascended ? seedHp * 0.05 : 0;
    const ascAtk = ascended ? seedAtk * 0.05 : 0;
    const rawHp = seedHp * levelScalar;
    const rawAtk = seedAtk * levelScalar;
    const baseStackHp = rawHp + flat.hp + fellowshipHp;
    const baseStackAtk = rawAtk + flat.atk + fellowshipAtk;

    const hp = Math.round(baseStackHp * awk * pot) + ascHp;
    const atk = Math.round(baseStackAtk * awk * pot) + ascAtk;

    const characterPower = (hp * 12) + (atk * 60);
    const masteryAnchorHp = baseStackHp * pot;
    const masteryAnchorAtk = baseStackAtk * pot;
    const masteryPower = ((masteryAnchorHp * 12) + (masteryAnchorAtk * 60)) * 0.0025 * clamp(profile.mastery, 0, 40);
    const playerRankPower = rankBp(account.playerLevel);
    const totalPower = Math.round(characterPower + masteryPower + Number(profile.bonus || 0));

    return {
      atk,
      hp,
      spd,
      cost: baseNumber(unit, "cost") || 1,
      power: totalPower,
      level,
      awakening: profile.awakening,
      ascended,
      potential: profile.potential,
      boost: profile.boost,
      mastery: profile.mastery,
      refHp: seedHp,
      refAtk: seedAtk,
      anchorHp: seedHp,
      anchorAtk: seedAtk,
      rawHp,
      rawAtk,
      baseStackHp,
      baseStackAtk,
      playerRankPower,
      battalionPower: totalPower + playerRankPower,
      stateIndex: profile.stateIndex,
      isEstimated: !(profileRefStat(profile, ["refHP", "refHp", "refStatHP", "anchorHp"]) && profileRefStat(profile, ["refATK", "refAtk", "refStatATK", "anchorAtk"])),
      source: "legacy-refstat200-fallback"
    };
  }

  function estimateUnitStates(unit, profileOverride, stateOverride) {
    const id = normId(unit && unit.id);
    const storedState = stateOverride && typeof stateOverride === "object" ? stateOverride : loadState();
    const account = { ...ACCOUNT_DEFAULTS, ...(storedState.account || {}) };
    const profile = { ...defaultProfile(), ...(storedState.profiles?.[id] || {}), ...(profileOverride || {}) };

    if (global.EvertaleRuntimeStatEngine && typeof global.EvertaleRuntimeStatEngine.calculateUnitStates === "function") {
      try {
        const states = global.EvertaleRuntimeStatEngine.calculateUnitStates(unit, profile, account);
        if (Array.isArray(states) && states.length) return states;
      } catch (err) {
        console.warn("[roster-profile-store] runtime state stat engine failed; using single fallback estimate", err);
      }
    }

    return [estimateUnitStats(unit, profileOverride, storedState)];
  }

  function applyToUnit(unit) {
    if (!unit) return unit;
    const estimated = estimateUnitStats(unit);
    return {
      ...unit,
      stats: {
        ...(unit.stats || {}),
        atk: estimated.atk,
        hp: estimated.hp,
        spd: estimated.spd,
        cost: estimated.cost,
        power: estimated.power
      },
      atk: estimated.atk,
      hp: estimated.hp,
      spd: estimated.spd,
      __rosterProfile: getProfile(unit.id),
      __rosterEstimated: estimated
    };
  }

  function exportText() {
    return JSON.stringify(loadState(), null, 2);
  }

  function checkBackupSize(bytes) {
    if (bytes > MAX_BACKUP_BYTES) throw new Error("Roster profile backups must be 1 MiB or smaller.");
  }

  function importText(text) {
    if (typeof text !== "string") throw new Error("Import file is not valid roster profile JSON.");
    checkBackupSize(text.length);
    checkBackupSize(new Blob([text]).size);
    const parsed = safeParse(text, null);
    if (!isRecord(parsed) || (parsed.account != null && !isRecord(parsed.account))
        || (parsed.profiles != null && !isRecord(parsed.profiles))) {
      throw new Error("Import file is not valid roster profile JSON.");
    }
    const next = {
      version: 1,
      account: normalizeAccount(parsed.account),
      profiles: parsed.profiles || {}
    };
    saveState(next, { backupProfileIds: Object.keys(next.profiles) });
    return next;
  }

  // Reviewed screenshot import: explicit-field semantics, all-or-nothing.
  // Only fields present in each row are written. Nothing is inferred (no
  // level -> awakening/ascension rule), and stateIndex (form selection) is
  // never touched. Invalid input throws before anything is saved.
  const IMPORT_FIELDS = {
    level: { min: 1, max: 200, integer: true },
    awakening: { min: 0, max: 4, integer: true },
    potential: { min: 0, max: 100, integer: false },
    boost: { min: 0, max: 300, integer: true },
    mastery: { min: 0, max: 40, integer: true }
  };

  function applyReviewedImport(rows) {
    if (!Array.isArray(rows) || !rows.length) throw new Error("No reviewed rows to import.");
    const s = loadState();
    const cap = Number(s.account && s.account.playerLevel) || ACCOUNT_DEFAULTS.playerLevel;
    const seen = new Set();
    const patches = rows.map((row, index) => {
      const id = normId(row && row.id);
      if (!id) throw new Error(`Row ${index + 1}: missing character id.`);
      if (seen.has(id)) throw new Error(`Row ${index + 1}: ${id} appears twice.`);
      seen.add(id);
      const fields = (row && row.fields) || {};
      const patch = {};
      for (const [key, value] of Object.entries(fields)) {
        if (key === "ascended") {
          if (typeof value !== "boolean") throw new Error(`Row ${index + 1}: ascended must be true or false.`);
          patch.ascended = value;
          continue;
        }
        const rule = IMPORT_FIELDS[key];
        if (!rule) throw new Error(`Row ${index + 1}: ${key} cannot be imported.`);
        if (typeof value !== "number" || !Number.isFinite(value) || value < rule.min || value > rule.max || (rule.integer && !Number.isInteger(value))) {
          throw new Error(`Row ${index + 1}: ${key} ${value} is out of range.`);
        }
        patch[key] = value;
      }
      if ("boost" in patch && patch.boost > cap) throw new Error(`Row ${index + 1}: boost ${patch.boost} exceeds player level ${cap}.`);
      if (!Object.keys(patch).length) throw new Error(`Row ${index + 1}: no reviewed fields.`);
      return [id, patch];
    });
    const stamp = nowIso();
    for (const [id, patch] of patches) {
      const previous = { ...defaultProfile(), ...s.profiles[id] };
      const next = { ...previous, ...patch, updatedAt: stamp };
      // A blank ascension cell preserves the pre-import result, even when
      // reviewed level or awakening changes would trigger the legacy rule.
      if ("ascended" in patch || "level" in patch || "awakening" in patch) {
        next.ascensionOverride = patch.ascended ?? smartAscended(previous);
      }
      s.profiles[id] = next;
    }
    saveState(s, { importedProfileIds: patches.map(([id]) => id) });
    return { updated: patches.length };
  }

  global.EvertaleRosterProfiles = {
    key: PROFILE_KEY,
    loadState,
    saveState,
    getAccount,
    saveAccount,
    getProfile,
    saveProfile,
    deleteProfile,
    smartAscended,
    estimateUnitStats,
    estimateUnitStates,
    applyToUnit,
    exportText,
    importText,
    checkBackupSize,
    applyReviewedImport,
    limitBreakMultiplier,
    boostFlat,
    rankBp
  };
})(window);
