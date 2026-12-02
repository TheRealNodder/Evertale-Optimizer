import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

// Curated character synergy list: hand-maintained, linked by catalog family id.
// When a new character comes out, only this list changes.
const root = new URL('../', import.meta.url);
const read = name => JSON.parse(readFileSync(new URL(name, root), 'utf8').replace(/^\uFEFF/, ''));
const list = read('data/character_synergy.json');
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
const KEYS = new Set(['families', 'kind', 'status', 'note', 'conditions', 'sources']);

test('every link is a sourced synergy with a short note in our own words', () => {
  for (const link of list.links) {
    const id = link.families.join('|');
    assert.equal(link.kind, 'synergy', id);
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
