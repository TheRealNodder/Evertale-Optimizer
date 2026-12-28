import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8').replace(/^\uFEFF/, '');
const rules = JSON.parse(read('data/synergy_rules.json'));
const list = JSON.parse(read('data/character_synergy.json'));

function page(files) {
  const saved = new Map();
  const window = vm.createContext({ console, CustomEvent: class {}, dispatchEvent() {}, localStorage: {
    getItem: key => saved.get(key) ?? null, setItem: (key, value) => saved.set(key, String(value))
  } });
  window.window = window;
  for (const file of files) vm.runInContext(read(file), window, { filename: file });
  return { window, saved };
}
const plain = value => JSON.parse(JSON.stringify(value));
const scan = page(['optimizer-synergy-scan.js']).window.EvertaleSynergyScan;
const unit = (id, text, extra) => ({ id, family: id, name: id, activeSkills: [{ description: text }], passiveSkillDetails: [], ...extra });
const poisoner = unit('Poisoner', 'Super Poisons all enemies.');
const payoff = unit('Payoff', '400% damage to 2 enemies if they are poisoned.');
const plainUnit = unit('Plain', '400% damage to 1 enemy.\nRemoves Poison and grants a Poison Ward.');
const pairs = (units, options) => plain(scan.findPairs(units, { rules, ...options }));

test('finds who causes a status and who gains from it', () => {
  const result = pairs([payoff, poisoner, plainUnit]);
  assert.equal(result.total, 1);
  assert.deepEqual(result.pairs[0].ids, ['Payoff', 'Poisoner']);
  assert.equal(result.pairs[0].reason, 'Poisoner causes Poison, and Payoff gains from it.');
});

test('reviewed pairs lead, known conflicts and same characters are left out', () => {
  const links = [{ families: ['Payoff', 'Plain'], kind: 'synergy', note: 'Reviewed.' }, { families: ['Payoff', 'Poisoner'], kind: 'avoid', note: 'No.' }];
  const result = pairs([payoff, poisoner, plainUnit], { links });
  assert.deepEqual(result.pairs.map(pair => [pair.listed, pair.reason]), [[true, 'Reviewed.']]);
  assert.equal(pairs([payoff, poisoner], { conflicts: () => true }).total, 0);
});

test('stronger copies come first, and one unit does not fill the top', () => {
  const others = ['A', 'B', 'C'].map(id => unit(id, '400% damage to 2 enemies if they are poisoned.'));
  const second = unit('Second', 'Super Poisons all enemies.');
  const power = u => ({ Poisoner: 900, A: 900, B: 500 })[u.id] || 10;
  const top = pairs([...others, poisoner, second], { power }).pairs.map(pair => pair.ids.join('+'));
  assert.equal(top[0], 'A+Poisoner');
  assert.ok(top.slice(0, 4).filter(name => name.includes('Poisoner')).length <= 2);
});

test('the site and the entry build read the live skill text the same way', () => {
  const entries = JSON.parse(read('apkfiles/entries/bundles/characters.live.bundle.json')).entries;
  const live = id => {
    const entry = entries.find(row => row.sourceId === id);
    const skills = group => Object.values(entry.resolved[group]).map(row => ({ description: row.localization?.description }));
    return { id: entry.internal.family, family: entry.internal.family, name: entry.name, activeSkills: skills('activeSkills'), passiveSkillDetails: skills('passives') };
  };
  const result = pairs([live('OdinDark02'), live('FafnirRegular02')], { links: list.links });
  assert.deepEqual([result.pairs[0].statuses, result.pairs[0].listed], [['poison'], true]);
});

test('damaged or foreign findings are ignored', () => {
  const good = { schemaVersion: 1, key: 'k', scannedAt: '2026-12-28T00:00:00.000Z', total: 1, pairs: [{ ids: ['A', 'B'], statuses: ['poison'], listed: false, reason: 'x' }] };
  assert.equal(scan.validFindings(good), true);
  for (const bad of [null, [], { ...good, pairs: [{}] }, { ...good, scannedAt: 'soon' }, { ...good, pairs: 'x' }]) assert.equal(scan.validFindings(bad), false);
});

test('backups carry the owned list and findings; older backups leave them alone', () => {
  const from = page(['roster-profile-store.js']);
  from.saved.set('evertale_owned_units_v1', '["OdinDark","FafnirRegular"]');
  from.saved.set('evertale_synergy_findings_v1', '{"schemaVersion":1}');
  from.window.EvertaleRosterProfiles.saveProfile('OdinDark', { level: 80 });
  const backup = from.window.EvertaleRosterProfiles.exportText();
  const to = page(['roster-profile-store.js']);
  to.window.EvertaleRosterProfiles.importText(backup);
  for (const key of ['evertale_owned_units_v1', 'evertale_owned']) assert.deepEqual(JSON.parse(to.saved.get(key)), ['OdinDark', 'FafnirRegular']);
  assert.deepEqual(JSON.parse(to.saved.get('evertale_synergy_findings_v1')), { schemaVersion: 1 });
  assert.equal(to.window.EvertaleRosterProfiles.getProfile('OdinDark').level, 80);
  to.window.EvertaleRosterProfiles.importText('{"profiles":{}}');
  assert.deepEqual(JSON.parse(to.saved.get('evertale_owned_units_v1')), ['OdinDark', 'FafnirRegular']);
});

test('text that only mentions a status is not a pairing', () => {
  const read1 = text => plain(scan.readStatuses(text, rules));
  for (const text of ['Damage from this attack does not wake up sleeping enemies.', 'All non-sleeping enemies take 100% damage.', 'Minus 100% damage for each sleeping, burning or poisoned ally on the battlefield.']) {
    for (const [status, row] of Object.entries(read1(text))) assert.equal(row.gains, false, `${status}: ${text}`);
  }
  for (const text of ['The user is granted Sleep Immunity for 50TU, Stun Immunity for 50TU, Poison Immunity for 50TU.', 'All allies are granted Sleep Thorns.', 'Removes Poison and grants the user a Burn Shield.']) {
    for (const [status, row] of Object.entries(read1(text))) assert.equal(row.inflicts, false, `${status}: ${text}`);
  }
  assert.deepEqual([read1('Then all allies are granted the Burn status effect.').burn.inflicts, read1('Then all allies are granted the Burn status effect.').allyBurn.inflicts], [false, true]);
});

test('a big roster keeps only the best few pairs for each unit', () => {
  const team = Array.from({ length: 30 }, (_, i) => unit(`U${i}`, 'Super Poisons all enemies.\n400% damage to 2 enemies if they are poisoned.'));
  const result = pairs(team);
  assert.ok(result.total <= 90 && result.total >= 30, String(result.total));
  assert.equal(new Set(result.pairs.flatMap(pair => pair.ids)).size, 30);
});
