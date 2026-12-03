import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

// Curated character synergy list: hand-maintained, linked by catalog family id.
// When a new character comes out, only this list changes.
const root = new URL('../', import.meta.url);
const read = name => JSON.parse(readFileSync(new URL(name, root), 'utf8').replace(/^\uFEFF/, ''));
const list = read('data/character_synergy.json');
// The optimizer's own loader must accept the file, otherwise the feature switches off.
import vm from 'node:vm';
const sandbox = vm.createContext({ console, URL });
sandbox.window = sandbox;
vm.runInContext(readFileSync(new URL('optimizer-v6/optimizer-v6-curated-synergy.js', root), 'utf8'), sandbox);
const loader = sandbox.OptimizerV6.curatedSynergy;
const families = new Set(read('apkfiles/entries/bundles/character_families.bundle.json').entries.map(entry => entry.family));

test('synergy list has the expected shape', () => {
  assert.equal(list.schemaVersion, 1);
  assert.match(list.updated, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Array.isArray(list.links));
});

test('every link names two different existing families, sorted, once', () => {
  const seen = new Set();
  for (const link of list.links) {
    const pair = link.families;
    assert.ok(Array.isArray(pair) && pair.length === 2, JSON.stringify(link));
    for (const family of pair) assert.ok(families.has(family), `unknown family ${family}`);
    assert.ok(pair[0] < pair[1], `families must be distinct and sorted: ${pair}`);
    const key = pair.join('|');
    assert.ok(!seen.has(key), `duplicate pair ${key}`);
    seen.add(key);
  }
});

// status: "source-supported" (a guide recommends the pair) or "mechanically-checked"
// (the interaction was verified against the generated skill data). Only checked
// links may influence optimizer ranking; both may be shown as curated pairings.
const STATUSES = new Set(['source-supported', 'mechanically-checked']);
const KEYS = new Set(['families', 'kind', 'status', 'note', 'conditions', 'keywords', 'sources']);

test('every link is a sourced synergy with a short note in our own words', () => {
  for (const link of list.links) {
    const id = link.families.join('|');
    assert.ok(['synergy', 'avoid'].includes(link.kind), `kind ${id}`);
    if ('keywords' in link) {
      assert.ok(Array.isArray(link.keywords) && link.keywords.length >= 1 && link.keywords.length <= 6, `keywords ${id}`);
      assert.equal(new Set(link.keywords).size, link.keywords.length, `duplicate keyword ${id}`);
      for (const word of link.keywords) assert.ok(loader.KEYWORDS.has(word), `unknown keyword ${word} in ${id}`);
    }
    assert.ok(STATUSES.has(link.status), `status ${id}`);
    assert.ok(typeof link.note === 'string' && link.note.trim().length >= 8 && link.note.length <= 280, `note ${id}`);
    if ('conditions' in link) assert.ok(typeof link.conditions === 'string' && link.conditions.trim() && link.conditions.length <= 200, `conditions ${id}`);
    assert.ok(Array.isArray(link.sources) && link.sources.length >= 1, `sources ${id}`);
    for (const url of link.sources) {
      const parsed = new URL(url);
      assert.equal(parsed.protocol, 'https:', `${id} ${url}`);
      assert.ok(!parsed.username && !parsed.password, `${id} ${url}`);
    }
    for (const key of Object.keys(link)) assert.ok(KEYS.has(key), `unexpected field ${key} in ${id}`);
  }
});

test('the optimizer loader accepts every link; avoid links never rank', () => {
  const bundle = read('apkfiles/entries/bundles/character_families.bundle.json');
  const links = loader.validateList(list, bundle);
  assert.ok(Array.isArray(links), 'loader rejected the list');
  assert.equal(links.length, list.links.length);
  for (const link of links) if (link.kind === 'avoid') assert.equal(loader.rankingEligible(link), false);
  assert.ok(links.some(link => link.kind === 'avoid'));
  const bad = JSON.parse(JSON.stringify(list));
  bad.links[0].keywords = ['not-a-keyword'];
  assert.equal(loader.validateList(bad, bundle), null, 'unknown keywords are rejected');
});
