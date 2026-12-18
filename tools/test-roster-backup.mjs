import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

function sandbox(...scripts) {
  const storage = new Map();
  const events = new EventTarget();
  let reads = 0;
  const localStorage = {
    getItem(key) { reads++; return storage.get(key) ?? null; },
    setItem(key, value) { storage.set(key, String(value)); }
  };
  const context = vm.createContext({
    Blob, CustomEvent, console, localStorage,
    addEventListener: events.addEventListener.bind(events),
    dispatchEvent: events.dispatchEvent.bind(events)
  });
  context.window = context;
  for (const file of ['roster-profile-store.js', ...scripts]) {
    vm.runInContext(readFileSync(new URL('../' + file, import.meta.url), 'utf8'), context, { filename: file });
  }
  return { context, storage, reads: () => reads, profiles: context.EvertaleRosterProfiles };
}

test('backup restores bounded account stats, saved forms and aliased ownership', () => {
  const { context, profiles, storage } = sandbox('runtime-stat-engine.js', 'roster-import-owned-sync.js');
  context.__evertaleRosterState = { units: [{ id: 'A', characterAliases: ['old-A'] }] };
  const account = {
    playerLevel: '350',
    fellowshipHp: '9'.repeat(100),
    fellowshipAtk: '120.7',
    fellowshipEnabled: false,
    gear: { wepHP: 80 }
  };
  const savedProfiles = { 'old-A': { level: 60, stateIndex: 2, ascensionOverride: false } };
  profiles.importText(JSON.stringify({ version: 1, account, profiles: savedProfiles }));
  const exported = JSON.parse(profiles.exportText());
  assert.deepEqual(exported.account, {
    playerLevel: 300, fellowshipEnabled: false, fellowshipHp: 4900, fellowshipAtk: 121, gear: { wepHP: 80 }
  });
  assert.deepEqual(exported.profiles, savedProfiles);
  assert.equal(storage.get('evertale_owned_units_v1'), '["A"]');
  assert.equal(storage.get('evertale_owned'), '["A"]');
  assert.equal(profiles.estimateUnitStats({ id: 'A' }).equipmentHp, 80);
});

test('rejected backups leave profiles and ownership unchanged', () => {
  const { profiles, storage } = sandbox('roster-import-owned-sync.js');
  profiles.importText('{"profiles":{"A":{"level":60}}}');
  const before = [...storage];
  const bytes = 1024 * 1024;
  assert.throws(() => profiles.checkBackupSize(bytes + 1), /1 MiB/);
  assert.doesNotThrow(() => profiles.checkBackupSize(bytes));
  // The decoded string is below the code-unit limit but above the byte limit.
  assert.throws(() => profiles.importText(JSON.stringify({
    profiles: { B: {} }, note: 'é'.repeat(bytes / 2)
  })), /1 MiB/);
  assert.throws(() => profiles.importText('{"account":[],"profiles":{"B":{}}}'), /not valid/);
  assert.deepEqual([...storage], before);
});

test('V4 reuses one storage snapshot across V2 enrichment and V4 estimates', () => {
  const { context, profiles, storage, reads } = sandbox(
    'runtime-stat-engine.js', 'optimizerEngineV2.js', 'optimizer-legacy/optimizerEngineV4.js'
  );
  // Model a backup persisted before account normalization was introduced.
  storage.set(profiles.key, JSON.stringify({ account: { fellowshipHp: '9'.repeat(100) } }));
  assert.equal(profiles.getAccount().fellowshipHp, 4900);
  const units = ['A', 'B', 'C'].map(id => ({
    id, name: id, stats: { hp: 100, atk: 20, spd: 10 },
    forms: [{ sourceId: id + '1', stats: { hp: 100, atk: 20 } }]
  }));
  const before = reads();
  const result = context.OptimizerEngineV4.run(units, { storyOnly: true });
  assert.match(result.engineVersion, /^optimizerEngineV4-story/);
  assert.equal(result.story.main.filter(Boolean).length, units.length);
  assert.equal(reads() - before, 1);
});
