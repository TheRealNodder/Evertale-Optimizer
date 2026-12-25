import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const window = {};
vm.runInNewContext(read("runtime-stat-engine.js"), { window, console });
const engine = window.EvertaleRuntimeStatEngine;
const entries = JSON.parse(read("apkfiles/entries/bundles/characters.live.bundle.json").replace(/^\uFEFF/, "")).entries;

// The same shape the data loader gives the roster: names in passiveSkills, IDs in refs.
function unit(...sourceIds) {
  const rows = sourceIds.map(id => entries.find(entry => entry.sourceId === id));
  const names = row => row.refs.passives.map(id => row.resolved.passives[id]?.localization?.name || id);
  const best = rows.at(-1);
  return {
    id: best.internal.family, raw: best.raw, refs: best.refs, stats: best.stats, passiveSkills: names(best),
    forms: rows.map(row => ({ sourceId: row.sourceId, dataSourceId: row.sourceId, stars: row.stars, stats: row.stats, raw: row.raw, refs: row.refs, passiveSkills: names(row) })),
  };
}
const account = { fellowshipEnabled: false };
const stats = (u, profile) => { const r = engine.calculateUnit(u, profile, account); return [r.hp, r.atk]; };

test("maxed Aria matches the published worked example", () => {
  // The published figures are rounded; the engine truncates, so allow 1.
  const [hp, atk] = stats(unit("GothGirl01", "GothGirl02"), { level: 200, awakening: 4, potential: 100, boost: 300 });
  assert.ok(Math.abs(hp - 277545) <= 1 && Math.abs(atk - 55733) <= 1, `${hp} / ${atk}`);
});

test("a level 80 five-star Odin matches the in-game screen", () => {
  const r = engine.calculateUnit(unit("OdinDark01", "OdinDark02"), { level: 80, boost: 2, stateIndex: -1 }, account);
  assert.deepEqual([r.hp, r.atk, r.power], [12279, 2600, 303348]);
});

test("the form follows the level unless one is chosen", () => {
  const odin = unit("OdinDark01", "OdinDark02");
  const form = profile => engine.calculateUnit(odin, profile, account).stateSourceId;
  assert.deepEqual([80, 81, 200].map(level => form({ level })), ["OdinDark01", "OdinDark02", "OdinDark02"]);
  assert.equal(form({ level: 80, stateIndex: 1 }), "OdinDark02");
});

test("a maxed R unit matches the published stats", () => {
  assert.deepEqual(stats(unit("RedScarfFrog02"), { level: 160, awakening: 4, potential: 100, boost: 300, ascensionOverride: false }), [117649, 24018]);
});

test("Venus matches the saved formula check", () => {
  const build = { level: 120, awakening: 4, potential: 20.16, boost: 148, mastery: 21 };
  assert.deepEqual(stats(unit("VenusRegular01", "VenusRegular02"), build), [84952, 16054]);
});

test("each form uses its own base stats, including units newer than the seed list", () => {
  const [five, six] = engine.listUnitStates(unit("OdinDark01", "OdinDark02")).map(state => state.seed);
  for (const [seed, id] of [[five, "OdinDark01"], [six, "OdinDark02"]]) {
    const raw = entries.find(entry => entry.sourceId === id).raw;
    assert.deepEqual([seed.baseMaxHp, seed.baseAttack], [raw.baseMaxHp, raw.baseAttack]);
  }
  assert.notEqual(five.baseMaxHp, six.baseMaxHp);
});

test("awakenings unlock the last four passives", () => {
  const bonus = (u, awakening, stateIndex) => ({ ...engine.calculateUnit(u, { awakening, stateIndex }, account).passiveFlat });
  const fafnir = unit("FafnirRegular01", "FafnirRegular02");
  for (const form of [0, 1]) {
    assert.deepEqual([0, 1, 2].map(n => bonus(fafnir, n, form)), [{ hp: 0, atk: 0 }, { hp: 0, atk: 300 }, { hp: 1200, atk: 300 }]);
  }
});
