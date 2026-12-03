import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// Keywords and "avoid" rows: avoid rows are display-only and never change a score.
const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const modules = ['policy', 'curated-synergy', 'local-meta', 'evidence', 'skill-model',
  'resource-reasoner', 'feature-model', 'team-evaluator', 'explanations', 'story-search',
  'platoon-generator', 'platoon-allocator', 'engine', 'controller'];
const unit = family => ({id: family, sourceId: family, family, name: family, element: 'Fire',
  stats: {atk: 1000, hp: 5000, spd: 100, cost: 20}});
const units = Array.from({length: 10}, (_, i) => unit('Family' + String.fromCharCode(65 + i)));
const bundle = {entries: units.map((row, i) => ({family: row.family, name: row.name, order: i + 1}))};
const link = (a, b, changes = {}) => ({families: [a, b].sort(), kind: 'synergy',
  note: 'Synthetic pairing for verification.', status: 'mechanically-checked', sources: ['https://example.org/study'], ...changes});
const input = links => ({schemaVersion: 1, updated: '2026-12-02', links});
const context = vm.createContext({console, URL, structuredClone});
context.window = context;
context.OptimizerRuntime = {contracts: {optimizerFoundationReady: true}, chunks: {featureEvidence: {}, skillProfiles: {}, leaderProfiles: {}}};
for (const name of modules) vm.runInContext(read('optimizer-v6/optimizer-v6-' + name + '.js'), context);
const C = context.OptimizerV6.curatedSynergy;
const finalist = {ordered: units.slice(0, 8), evaluation: {valid: true, score: 70, relaxations: []}};
const options = links => ({buildScope: 'story', curatedSynergy: {enabled: true, links: C.validateList(input(links), bundle)}});

test('rows without keywords keep working; keywords and kinds are validated', () => {
  assert.equal(C.validateList(input([link('FamilyA', 'FamilyB')]), bundle).length, 1);
  const tagged = C.validateList(input([link('FamilyA', 'FamilyB', {keywords: ['burn', 'setup-payoff']})]), bundle);
  assert.deepEqual(JSON.parse(JSON.stringify(tagged[0].keywords)), ['burn', 'setup-payoff']);
  for (const bad of [{kind: 'enemy'}, {keywords: []}, {keywords: ['burn', 'burn']}, {keywords: ['made-up']},
    {keywords: 'burn'}, {keywords: ['a', 'b', 'c', 'd', 'e', 'f', 'g']}]) {
    assert.equal(C.validateList(input([link('FamilyA', 'FamilyB', bad)]), bundle), null, JSON.stringify(bad));
  }
});

test('avoid rows are matched for display but never add ranking points', () => {
  const avoidOnly = options([link('FamilyA', 'FamilyB', {kind: 'avoid', keywords: ['status-overwrite']})]);
  assert.equal(C.match(finalist.ordered, avoidOnly.curatedSynergy).length, 1);
  assert.equal(C.adjustment(finalist, avoidOnly), 0);
  const positive = options([link('FamilyA', 'FamilyC', {keywords: ['poison', 'setup-payoff']})]);
  assert.equal(C.adjustment(finalist, positive), 0.25, 'keywords do not change a positive contribution');
  const mixed = options([link('FamilyA', 'FamilyC', {keywords: ['poison']}), link('FamilyA', 'FamilyB', {kind: 'avoid'})]);
  assert.equal(C.adjustment(finalist, mixed), C.adjustment(finalist, positive), 'an avoid row neither adds nor subtracts');
  for (const row of mixed.curatedSynergy.links) assert.equal(C.rankingEligible(row), row.kind === 'synergy');
});

test('a conditional positive row with a conflict keyword earns zero points', () => {
  const conditional = options([link('FamilyA', 'FamilyB', {conditions: 'Reported conflict; check first.', keywords: ['poison', 'kills-imposter']})]);
  assert.equal(C.adjustment(finalist, conditional), 0);
});

test('page loader, worker and controller use the same V6 revision', () => {
  const loader = read('optimizer-v6/optimizer-v6-loader.js');
  const worker = read('optimizer-v6/optimizer-v6-worker.js');
  const controller = read('optimizer-v6/optimizer-v6-controller.js');
  const html = read('optimizer.html');
  const version = loader.match(/version:'v(\d+)'/)[1];
  assert.ok(loader.includes('?v=' + version + '`'), 'loader file URLs');
  const workerTags = [...worker.matchAll(/\?v=(\d+)'/g)].map(m => m[1]);
  assert.ok(workerTags.length >= 10 && workerTags.every(v => v === version), 'worker imports');
  assert.ok(controller.includes("optimizer-v6-worker.js?v=" + version + "'"), 'controller worker URL');
  assert.ok(html.includes('optimizer-v6-loader.js?v=' + version + '"'), 'optimizer.html loader tag');
});
