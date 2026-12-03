import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { webcrypto } from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');

function sandbox() {
  const store = new Map();
  const localStorage = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
  const context = vm.createContext({ console, localStorage, crypto: webcrypto, CustomEvent: class { constructor(type) { this.type = type; } } });
  context.window = context;
  context.dispatchEvent = () => true;
  for (const file of ['runtime-stat-engine.js', 'roster-profile-store.js', 'roster-screenshot-import.js']) vm.runInContext(read(file), context, { filename: file });
  return context;
}

const json = value => JSON.parse(JSON.stringify(value));

test('reviewed import writes only the reviewed fields and never infers ascension', () => {
  const g = sandbox();
  const P = g.EvertaleRosterProfiles;
  P.saveState({ account: { playerLevel: 300 }, profiles: { VenusRegular: { level: 90, stateIndex: 2, bonus: 7, ascended: false } } });
  P.applyReviewedImport([{ id: 'VenusRegular', fields: { level: 120, awakening: 2, potential: 51.18, boost: 155, mastery: 21 } }]);
  const venus = json(P.loadState().profiles.VenusRegular);
  assert.equal(venus.level, 120);
  assert.equal(venus.awakening, 2);
  assert.equal(venus.ascended, false, 'level above 100 must not imply ascension');
  assert.equal(venus.stateIndex, 2, 'form selection is never changed');
  assert.equal(venus.bonus, 7, 'unreviewed fields are preserved');
});

test('explicit ascension is kept both ways, and a new character gets defaults', () => {
  const g = sandbox();
  const P = g.EvertaleRosterProfiles;
  P.applyReviewedImport([{ id: 'A', fields: { level: 140, awakening: 4, ascended: false } }, { id: 'B', fields: { level: 100, ascended: true } }]);
  const state = json(P.loadState());
  assert.equal(state.profiles.A.ascended, false);
  assert.equal(state.profiles.B.ascended, true);
  assert.equal(state.profiles.A.stateIndex, -1);
  for (const [id, expected] of [['A', false], ['B', true]]) {
    const profile = P.getProfile(id);
    assert.equal(P.smartAscended(profile), expected);
    assert.equal(g.EvertaleRuntimeStatEngine.smartAscended(profile), expected);
    assert.equal(P.estimateUnitStats({ id }).ascended, expected);
  }
  assert.equal(P.saveProfile('A', { boost: 80 }).ascended, false, 'ordinary editing preserves the reviewed value');
  assert.equal(P.saveProfile('A', { ascended: true }).ascended, true, 'the editor can explicitly change it');
});

test('a blank ascension cell preserves the previous result across progression changes', () => {
  const g = sandbox();
  const P = g.EvertaleRosterProfiles;
  const legacy = { level: 140, awakening: 4, ascended: false, stateIndex: 2 };
  P.saveState({ profiles: { Legacy: legacy, Untouched: legacy } });
  P.applyReviewedImport([
    { id: 'New', fields: { level: 120, awakening: 4 } },
    { id: 'Legacy', fields: { level: 100 } },
    { id: 'Untouched', fields: { boost: 15 } }
  ]);
  for (const [id, expected] of [['New', false], ['Legacy', true], ['Untouched', true]]) {
    assert.equal(P.smartAscended(P.getProfile(id)), expected);
    assert.equal(P.estimateUnitStats({ id }).ascended, expected);
    assert.equal(P.getProfile(id).ascended, false, 'the omitted field stays unset or unchanged');
  }
  assert.equal(P.getProfile('Legacy').stateIndex, 2);
  assert.equal(P.getProfile('Untouched').ascensionOverride, undefined);
});

test('one invalid row means nothing is saved', () => {
  const g = sandbox();
  const P = g.EvertaleRosterProfiles;
  P.saveState({ account: { playerLevel: 150 }, profiles: { Keep: { level: 50 } } });
  const before = json(P.loadState());
  for (const rows of [
    [{ id: 'X', fields: { level: 10 } }, { id: 'Y', fields: { awakening: 5 } }],
    [{ id: 'X', fields: { boost: 160 } }],
    [{ id: 'X', fields: { level: 10 } }, { id: 'X', fields: { level: 11 } }],
    [{ id: 'X', fields: { stateIndex: 1 } }],
    [{ id: 'X', fields: { ascended: 'yes' } }],
    [{ id: '', fields: { level: 1 } }],
    [{ id: 'X', fields: {} }]
  ]) {
    assert.throws(() => P.applyReviewedImport(rows));
    assert.deepEqual(json(P.loadState()).profiles, before.profiles);
  }
});

test('the parser reads labelled numbers only and leaves the rest blank', () => {
  const { parseRosterText } = sandbox().EvertaleScreenshotImport;
  const parsed = json(parseRosterText('Venus\nGoddess of Love\nLv. 120\nPotential 51.18%\nBoost +155\nMastery Lv. 21\nAscensions 1/1'));
  assert.deepEqual(parsed, { level: 120, potential: 51.18, boost: 155, mastery: 21, awakening: null, ascended: true });
  const empty = json(parseRosterText('no numbers here'));
  assert.ok(Object.values(empty).every(v => v === null));
  assert.equal(parseRosterText('Lv. 999').level, null, 'out-of-range values are dropped');
  assert.equal(parseRosterText('Ascensions 0/1').ascended, false);
});

test('characters resolve by name and title; shared names are never guessed', () => {
  const { buildResolver } = sandbox().EvertaleScreenshotImport;
  const { resolve } = buildResolver([
    { family: 'VenusRegular', name: 'Venus', title: 'Goddess of Love', states: [] },
    { family: 'LudmillaRegular', name: 'Ludmilla', title: 'Crimson Valkyrie', states: [] },
    { family: 'LudmillaBride', name: 'Ludmilla', title: 'The Paladin Bride', states: [] }
  ]);
  assert.equal(resolve('Ludmilla\nThe Paladin Bride\nLv. 100').family, 'LudmillaBride');
  assert.equal(resolve('Ludmilla\nLv. 100').family, null, 'ambiguous name alone stays unresolved');
  assert.equal(resolve('Venus\nLv. 90').family, 'VenusRegular');
  assert.equal(resolve('').family, null);
});

test('reviewed rows keep blanks unset and map the ascension choice', () => {
  const { reviewedRows } = sandbox().EvertaleScreenshotImport;
  const rows = json(reviewedRows([
    { approved: true, family: 'A', fields: { level: '120', awakening: '', potential: '51.18', boost: '', mastery: '21', ascended: '' } },
    { approved: false, family: 'B', fields: { level: '1' } },
    { approved: true, family: 'C', fields: { level: '100', ascended: 'no' } }
  ]));
  assert.deepEqual(rows, [{ id: 'A', fields: { level: 120, potential: 51.18, mastery: 21 } }, { id: 'C', fields: { level: 100, ascended: false } }]);
});

test('SHA-256 identifies exact bytes', async () => {
  const { sha256 } = sandbox().EvertaleScreenshotImport;
  const a = await sha256(new TextEncoder().encode('abc'));
  assert.equal(a, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.notEqual(await sha256(new TextEncoder().encode('abd')), a);
});

test('the importer sends nothing over the network except the same-origin catalog', () => {
  const source = read('roster-screenshot-import.js');
  assert.equal(source.split('fetch(').length - 1, 1, 'exactly one fetch call');
  assert.ok(source.includes('fetch(`./apkfiles/entries/bundles/character_families.bundle.json?v='), 'the only fetch is the same-origin catalog');
  assert.ok(!/XMLHttpRequest|sendBeacon|WebSocket|https?:\/\//.test(source), 'no other network paths');
});

test('the parser handles the real screen layout (title above name, n/4, Lv. cur/cap, Mastery on the next line)', () => {
  const g = sandbox();
  const { parseRosterText, buildResolver } = g.EvertaleScreenshotImport;
  const text = ['Goddess of Love', 'Venus', 'Awakenings 2/4', 'Limit Breaks 6/6', 'Lv. 120/120', 'Boost 155', 'Potential 51.18%', 'Increase Mastery', '21/40'].join('\n');
  assert.deepEqual(json(parseRosterText(text)), { level: 120, potential: 51.18, boost: 155, mastery: 21, awakening: 2, ascended: null });
  const maxed = json(parseRosterText(['Ascensions 1/1', 'Lv. 140/140'].join('\n')));
  assert.equal(maxed.ascended, true);
  assert.equal(maxed.awakening, null, 'awakening is never inferred from level or ascension');
  const { resolve } = buildResolver([{ family: 'VenusRegular', name: 'Venus', title: 'Goddess of Love', states: [] }, { family: 'VenusOther', name: 'Venus', title: 'Other Venus', states: [] }]);
  assert.equal(resolve(text).family, 'VenusRegular');
});

test('the OCR adapter loads only same-origin vendored files', () => {
  const source = read('roster-screenshot-ocr.js');
  assert.ok(!/https?:\/\/|XMLHttpRequest|sendBeacon|WebSocket|fetch\(/.test(source), 'no network calls of its own');
  for (const path of ['tesseract.min.js', 'worker.min.js', 'tesseract-core-simd-lstm.js', 'tesseract-core-simd-lstm.wasm', 'eng.traineddata.gz']) {
    assert.ok(readFileSync(new URL(`vendor/tesseract/${path}`, root)).length > 1000, `${path} is vendored`);
  }
  assert.ok(source.includes('"./vendor/tesseract/"'));
});

const blank = { level: '', awakening: '', potential: '', boost: '', mastery: '', ascended: '' };
const readRow = (hash, family, values, changes = {}) => ({ hash, family, how: 'name + title', competing: false, confidence: 88, duplicate: false, ocrError: '', ocrNotes: [], fields: { ...blank, ...values }, ...changes });

test('OCR with two exact name and title matches leaves the character unselected', () => {
  const { buildResolver, holdReason } = sandbox().EvertaleScreenshotImport;
  const { resolve } = buildResolver([
    { family: 'FixtureA', name: 'First', title: 'The First' },
    { family: 'FixtureB', name: 'Second', title: 'The Second' }
  ]);
  const match = resolve('The First\nFirst\nThe Second\nSecond\nLv. 90');
  assert.equal(match.family, null);
  assert.equal(holdReason({ ...match, confidence: 99, fields: { level: 90 } }), 'the text also matches another character');
});

test('only clear reads are saved automatically; every hold has a reason', () => {
  const { holdReason, autoApprovable } = sandbox().EvertaleScreenshotImport;
  assert.equal(holdReason(readRow('a', 'VenusRegular', { level: '120' })), '');
  assert.equal(autoApprovable(readRow('a', 'VenusRegular', { awakening: '0' })), true, '0 is a value');
  assert.equal(autoApprovable(readRow('a', 'VenusRegular', { ascended: 'no' })), true, 'an explicit No is a value');
  const held = {
    'character not recognised': { family: null },
    'text reading failed': { ocrError: 'boom' },
    'already imported': { duplicate: 'imported' },
    'character matched by title (approximate) only': { how: 'title (approximate)' },
    'character matched by title only': { how: 'title' },
    'the text also matches another character': { competing: true },
    'low reading confidence': { confidence: 69.9 },
    'awakening counter and dots disagree': { ocrNotes: ['Awakening counter and dots disagree; please enter awakenings'] }
  };
  for (const [reason, changes] of Object.entries(held)) assert.equal(holdReason(readRow('a', 'VenusRegular', { level: '120' }, changes)), reason);
  assert.equal(holdReason(readRow('a', 'VenusRegular', { level: '120' }, { confidence: null })), 'low reading confidence', 'unknown confidence is held');
  assert.equal(holdReason(readRow('a', 'VenusRegular', {})), 'no values were read');
  const pair = [readRow('a', 'VenusRegular', { level: '120' }), readRow('b', 'VenusRegular', { level: '100' })];
  assert.equal(holdReason(pair[0], pair), 'another screenshot in this batch is the same character');
  assert.equal(holdReason(pair[1], pair), 'another screenshot in this batch is the same character');
});

test('a mixed batch saves the clear rows, holds the rest, and never touches blanks', () => {
  const g = sandbox();
  const { autoSave } = g.EvertaleScreenshotImport;
  const store = g.EvertaleRosterProfiles;
  store.saveProfile('VenusRegular', { mastery: 7 });
  const rows = [
    readRow('a', 'VenusRegular', { level: '120', potential: '51.18' }),
    readRow('b', 'KingArthurModern', { level: '999' }),
    readRow('c', 'CyrusRegular', { awakening: '3' }),
    readRow('d', 'JeanneRegular', { level: '50' }, { confidence: 40 })
  ];
  const { saved, changes } = autoSave(rows, store);
  assert.deepEqual(json(saved.map(r => r.hash)), ['a', 'c']);
  assert.equal(changes.length, 2);
  assert.equal(rows[1].approved, false);
  assert.match(rows[1].saveError, /level 999 is out of range/);
  assert.equal(rows[3].approved, undefined, 'held rows are left for review');
  const venus = store.getProfile('VenusRegular');
  assert.equal(venus.level, 120);
  assert.equal(venus.potential, 51.18);
  assert.equal(venus.mastery, 7, 'a blank cell keeps the existing value');
  assert.equal(store.getProfile('CyrusRegular').awakening, 3);
  assert.notEqual(store.getProfile('JeanneRegular').level, 50);
});

test('a clean batch is saved in one store write', () => {
  const g = sandbox();
  const { autoSave } = g.EvertaleScreenshotImport;
  let writes = 0;
  const real = g.EvertaleRosterProfiles;
  const store = { loadState: real.loadState, applyReviewedImport: rows => { writes++; return real.applyReviewedImport(rows); } };
  const { saved } = autoSave([readRow('a', 'VenusRegular', { level: '100' }), readRow('b', 'CyrusRegular', { mastery: '12' })], store);
  assert.equal(saved.length, 2);
  assert.equal(writes, 1);
});

test('undo reverts only untouched imported profiles and keeps later edits and account settings', () => {
  const g = sandbox();
  const { autoSave, undoImport } = g.EvertaleScreenshotImport;
  const store = g.EvertaleRosterProfiles;
  store.saveProfile('VenusRegular', { level: 80, mastery: 7 });
  store.saveProfile('JeanneRegular', { level: 60 });
  const { changes } = autoSave([readRow('a', 'VenusRegular', { level: '120' }), readRow('b', 'CyrusRegular', { level: '90' }), readRow('c', 'KingArthurModern', { level: '70' })], store);
  store.saveProfile('KingArthurModern', { mastery: 30 });
  store.saveAccount({ playerLevel: 160 });
  const record = { changes: changes.map((change, index) => ({ ...change, hash: 'screenshot-' + index })) };
  const { restored, kept, hashes } = undoImport(record, store);
  assert.deepEqual(json(restored), ['VenusRegular', 'CyrusRegular']);
  assert.deepEqual(json(kept), ['KingArthurModern']);
  assert.deepEqual(json(hashes), ['screenshot-0', 'screenshot-1'], 'the kept profile retains its screenshot marker');
  const state = store.loadState();
  assert.equal(state.profiles.VenusRegular.level, 80);
  assert.equal(state.profiles.VenusRegular.mastery, 7);
  assert.equal(state.profiles.CyrusRegular, undefined, 'a profile the import created is removed');
  assert.equal(state.profiles.KingArthurModern.level, 70, 'a profile edited after the import is kept');
  assert.equal(state.profiles.JeanneRegular.level, 60, 'unrelated profiles are untouched');
  assert.equal(state.account.playerLevel, 160, 'account settings are untouched');
});

test('saved characters are ticked Owned; undo un-ticks only ones this import added', () => {
  const g = sandbox();
  const { setOwned, undoImport, autoSave, OWNED_KEY } = g.EvertaleScreenshotImport;
  const store = g.EvertaleRosterProfiles;
  g.localStorage.setItem(OWNED_KEY, JSON.stringify(['VenusRegular', 'JeanneRegular']));
  const { changes } = autoSave([readRow('a', 'VenusRegular', { level: '120' }), readRow('b', 'CyrusRegular', { level: '90' })], store);
  const { changed: added, warning } = setOwned(['VenusRegular', 'CyrusRegular'], true);
  assert.deepEqual(json(added), ['CyrusRegular'], 'only newly owned ids are reported');
  assert.equal(warning, '');
  const owned = () => json(JSON.parse(g.localStorage.getItem(OWNED_KEY)));
  assert.deepEqual(owned(), ['VenusRegular', 'JeanneRegular', 'CyrusRegular']);
  assert.deepEqual(owned(), json(JSON.parse(g.localStorage.getItem('evertale_owned'))), 'legacy key kept in sync');
  const record = { changes: changes.map(c => ({ ...c, hash: c.id + '-hash', newlyOwned: added.includes(c.id) })) };
  const { unowned, hashes } = undoImport(record, store);
  assert.deepEqual(json(unowned), ['CyrusRegular']);
  assert.deepEqual(json(hashes), ['VenusRegular-hash', 'CyrusRegular-hash']);
  assert.deepEqual(owned(), ['VenusRegular', 'JeanneRegular'], 'characters owned before the import stay owned');
});

test('the saved Owned list is the base: another tab\'s changes survive and the live Set is refreshed', () => {
  const g = sandbox();
  const { setOwned, OWNED_KEY } = g.EvertaleScreenshotImport;
  let renders = 0;
  g.__evertaleRosterState = { owned: new Set(['VenusRegular']) };
  g.renderRoster = () => { renders++; };
  // Another tab owned Jeanne and un-owned Venus after this tab loaded.
  g.localStorage.setItem(OWNED_KEY, JSON.stringify(['JeanneRegular']));
  const { changed } = setOwned(['CyrusRegular'], true);
  assert.deepEqual(json(changed), ['CyrusRegular']);
  assert.deepEqual(json(JSON.parse(g.localStorage.getItem(OWNED_KEY))), ['JeanneRegular', 'CyrusRegular']);
  assert.deepEqual(json([...g.__evertaleRosterState.owned]), ['JeanneRegular', 'CyrusRegular'], 'live Set mirrors the saved list');
  assert.equal(renders, 1);
  assert.equal(setOwned(['CyrusRegular'], true).changed.length, 0, 'no change, no write');
  assert.equal(renders, 1);

  // Another tab removes Jeanne before re-importing already-Owned Cyrus here.
  g.localStorage.setItem(OWNED_KEY, JSON.stringify(['CyrusRegular']));
  g.localStorage.setItem = () => { throw new Error('A no-op must not write Owned storage'); };
  assert.equal(setOwned(['CyrusRegular'], true).changed.length, 0);
  assert.deepEqual([...g.__evertaleRosterState.owned], ['CyrusRegular']);
  assert.equal(renders, 2, 'the stale live Set is refreshed even without a write');
});

test('a legacy-key failure still tracks the change and warns; an Undo ownership failure still unmarks screenshots', () => {
  const g = sandbox();
  const { setOwned, undoImport, autoSave, OWNED_KEY } = g.EvertaleScreenshotImport;
  const realSet = g.localStorage.setItem;
  g.localStorage.setItem = (k, v) => { if (k === 'evertale_owned') throw new Error('quota'); return realSet(k, v); };
  const result = setOwned(['CyrusRegular'], true);
  assert.deepEqual(json(result.changed), ['CyrusRegular']);
  assert.match(result.warning, /older copy/);
  assert.deepEqual(json(JSON.parse(g.localStorage.getItem(OWNED_KEY))), ['CyrusRegular']);
  g.localStorage.setItem = realSet;
  const store = g.EvertaleRosterProfiles;
  const { changes } = autoSave([readRow('a', 'VenusRegular', { level: '120' })], store);
  setOwned(['VenusRegular'], true);
  g.localStorage.setItem = (k, v) => { if (k === OWNED_KEY) throw new Error('quota'); return realSet(k, v); };
  const undone = undoImport({ changes: changes.map(c => ({ ...c, hash: 'h1', newlyOwned: true })) }, store);
  g.localStorage.setItem = realSet;
  assert.deepEqual(json(undone.restored), ['VenusRegular']);
  assert.deepEqual(json(undone.hashes), ['h1'], 'the screenshot is still unmarked');
  assert.match(undone.ownedWarning, /could not be un-ticked/);
});
