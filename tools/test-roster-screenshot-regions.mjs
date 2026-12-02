import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const context = vm.createContext({ console });
context.window = context;
for (const file of ['roster-screenshot-ocr.js', 'roster-screenshot-import.js']) vm.runInContext(read(file), context, { filename: file });
const { canonicalLines, REGIONS, REF } = context.EvertaleScreenshotOCR;
const { parseRosterText, buildResolver, similarity } = context.EvertaleScreenshotImport;
const json = value => JSON.parse(JSON.stringify(value));
const catalog = JSON.parse(read('apkfiles/entries/bundles/character_families.bundle.json').replace(/^﻿/, '')).entries;
const { resolve } = buildResolver(catalog);

test('region boxes fit inside the 1280 x 588 reference layout', () => {
  assert.deepEqual(json(REF), { width: 1280, height: 588 });
  for (const [key, [x, y, w, h]] of Object.entries(REGIONS)) {
    assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1280 && y + h <= 588, key);
  }
});

test('region reads become labelled lines, each number taken only from its own box', () => {
  const lines = json(canonicalLines({
    title: 'Goddess of Love', name: 'Venus', counter: 'Awakenings 2/4', ascensions: '',
    level: 'Lv.120/120', boost: 'Boost 155', potential: 'Potential 51.18 %', mastery: 'Increase Mastery\n21 / 40'
  }));
  assert.deepEqual(lines, ['Goddess of Love', 'Venus', 'Awakenings 2/4', 'Lv. 120', 'Boost 155', 'Potential 51.18%', 'Mastery 21']);
  assert.deepEqual(json(parseRosterText(lines.join('\n'))), { level: 120, potential: 51.18, boost: 155, mastery: 21, awakening: 2, ascended: null });
});

test('ascended screens report the ascension counter and never invent awakening', () => {
  const lines = json(canonicalLines({ counter: '', ascensions: 'Ascensions 1/1', level: '140/140', mastery: '' }));
  assert.deepEqual(lines, ['Ascensions 1/1', 'Lv. 140']);
  const parsed = json(parseRosterText(lines.join('\n')));
  assert.equal(parsed.ascended, true);
  assert.equal(parsed.awakening, null);
});

test('n/40 outside the mastery box is not read as mastery, and missing reads stay blank', () => {
  assert.deepEqual(json(canonicalLines({ level: 'Lv. 40/40', mastery: 'Increase Mastery' })), ['Lv. 40']);
  assert.deepEqual(json(canonicalLines({})), []);
  assert.equal(parseRosterText(canonicalLines({ level: 'Lv. 40/40' }).join('\n')).mastery, null);
});

test('a comma decimal in potential is normalised', () => {
  assert.ok(canonicalLines({ potential: '51,18%' }).includes('Potential 51.18%'));
});

test('similarity is a normalised edit distance', () => {
  assert.equal(similarity('venus', 'venus'), 1);
  assert.equal(similarity('', 'x'), 0);
  assert.ok(similarity('goddess of l0ve', 'goddess of love') > 0.9);
});

test('a near-miss title resolves to its single family and is flagged approximate', () => {
  const exact = resolve('Goddess of Love\nVenus');
  assert.equal(exact.family, 'VenusRegular');
  const near = resolve('Goddess of L0ve\nVenvs');
  assert.equal(near.family, 'VenusRegular');
  assert.equal(near.how, 'title (approximate)');
  const near2 = resolve('The Cold-Blooded Successar');
  assert.equal(near2.family, 'KingArthurModern');
});

test('garbage and ambiguous text stay unresolved against the real catalog', () => {
  assert.equal(resolve('Increase Mastery\n21/40\nBoost 155').family, null);
  assert.equal(resolve('Ludmilla').family, null, 'a shared name alone is never guessed');
  assert.equal(resolve('zzzz qqqq').family, null);
});

test('fractions survive a slash misread as 1, l, I or |', () => {
  const { fraction } = context.EvertaleScreenshotOCR;
  const f = (t, max, caps) => json(fraction(t, max, caps));
  assert.deepEqual(f('27140', 40, [40]), { cur: 27, cap: 40 });
  assert.deepEqual(f('1140', 40, [40]), { cur: 1, cap: 40 });
  assert.deepEqual(f('Increase Mastery 27/40', 40, [40]), { cur: 27, cap: 40 });
  assert.deepEqual(f('1351140', 200), { cur: 135, cap: 140 });
  assert.deepEqual(f('Lv.80180', 200), { cur: 80, cap: 80 });
  assert.deepEqual(f('991100', 200), { cur: 99, cap: 100 });
  assert.deepEqual(f('Awakenings 2l4', 4, [4]), { cur: 2, cap: 4 });
  assert.equal(fraction('no digits', 40, [40]), null);
  assert.equal(fraction('41/40', 40, [40]), null, 'current above cap is rejected');
});

test('misread counters still become labelled lines', () => {
  const lines = json(canonicalLines({ counter: 'Awakenings 214', level: 'Lv.1351140', mastery: 'Increase Mastery\n27140', ascensions: '' }));
  assert.deepEqual(lines, ['Awakenings 2/4', 'Lv. 135', 'Mastery 27']);
  assert.deepEqual(json(canonicalLines({ ascensions: 'Ascensions 111' })), ['Ascensions 1/1']);
});

// Paint 7x7 windows on a virtual 1280 x 588 grid.
function grid(paint) {
  const px = new Map();
  for (const [[cx, cy], rgb] of paint) for (let y = cy - 3; y <= cy + 3; y++) for (let x = cx - 3; x <= cx + 3; x++) px.set(`${x},${y}`, rgb);
  return (x, y) => px.get(`${x},${y}`) || [20, 24, 30];
}
const GOLD = [235, 190, 60], GREY = [150, 150, 152], CYAN = [129, 228, 200];

test('pre-ascension dots count filled gold dots, in order, or stay blank', () => {
  const { readPreDots, DOTS } = context.EvertaleScreenshotOCR;
  const P = DOTS.pre;
  assert.equal(readPreDots(grid([[P[0], GOLD], [P[1], GOLD], [P[2], GREY], [P[3], GREY]])), 2);
  assert.equal(readPreDots(grid(P.map(p => [p, GOLD]))), 4);
  assert.equal(readPreDots(grid(P.map(p => [p, GREY]))), 0);
  assert.equal(readPreDots(grid([[P[0], GREY], [P[1], GOLD], [P[2], GREY], [P[3], GREY]])), null, 'out of order');
  assert.equal(readPreDots(grid([[P[0], GOLD], [P[1], GOLD], [P[2], GREY]])), null, 'a missing dot leaves it blank');
});

test('ascended cyan dots need all four', () => {
  const { readAscendedDots, DOTS } = context.EvertaleScreenshotOCR;
  const A = DOTS.ascended;
  assert.equal(readAscendedDots(grid(A.map(p => [p, CYAN]))), 4);
  assert.equal(readAscendedDots(grid(A.slice(0, 3).map(p => [p, CYAN]))), null);
});

test('counter and dots: agree -> value, disagree -> blank with a note, dots alone -> value with a note', () => {
  const run = (reads, dots) => { const notes = []; const lines = json(canonicalLines(reads, dots, notes)); return { lines, notes: json(notes) }; };
  assert.deepEqual(run({ counter: 'Awakenings 2/4' }, { pre: 2 }).lines, ['Awakenings 2/4']);
  const conflict = run({ counter: 'Awakenings 2/4' }, { pre: 3 });
  assert.deepEqual(conflict.lines, []);
  assert.equal(conflict.notes.length, 1);
  const dotsOnly = run({ counter: '' }, { pre: 3 });
  assert.deepEqual(dotsOnly.lines, ['Awakenings 3/4']);
  assert.equal(dotsOnly.notes.length, 1);
  assert.deepEqual(run({ ascensions: 'Ascensions 1/1' }, { ascended: 4, pre: null }).lines, ['Ascensions 1/1', 'Awakenings 4/4']);
  assert.deepEqual(run({ ascensions: 'Ascensions 1/1' }, { ascended: null }).lines, ['Ascensions 1/1']);
  assert.deepEqual(run({ counter: '' }, { ascended: 4, pre: null }).lines, [], 'cyan dots only count on a verified ascended screen');
});
