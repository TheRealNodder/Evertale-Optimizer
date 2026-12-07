import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  auditSpirit, classifyBurnLink, freshStoryAudit, leaderCoverage, readStorySlots
} from '../test-story-battle-audit.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const json = file => JSON.parse(read(file));
const runtime = name => json(`apkfiles/entries/runtime/optimizer_runtime_${name}.json`).data;
const leaders = runtime('leader_profiles');
const skills = runtime('skill_profiles');
const configs = json('apkfiles/AbilityConfig.json').AbilityConfig;
const buffs = json('apkfiles/Buff.json').Buff;
const entries = runtime('character_entries');

function unit(id) {
  const entry = entries[id];
  assert.ok(entry, id);
  return Object.freeze({
    id: entry.internal.family,
    name: entry.name,
    forms: Object.freeze([Object.freeze({
      sourceId: entry.internal.sourceId,
      raw: Object.freeze({ element: entry.raw.element }),
      refs: Object.freeze({ ...entry.refs, activeSkills: Object.freeze([...entry.refs.activeSkills]) })
    })])
  });
}

const kaguya = unit('KaguyahimeRegular02');
const hokusai = unit('HokusaiRegular02');
const astrid = unit('AstridNew02');
const venus = unit('VenusRegular02');
const units = Object.freeze([kaguya, hokusai, astrid, venus]);

function grid(...cards) {
  return {
    querySelectorAll: () => cards.map(card => Object.freeze({
      value: card.id,
      closest: () => ({ querySelector: () => Object.freeze({ checked: card.locked }) })
    }))
  };
}

test('empty and incomplete links remain unknown', () => {
  assert.equal(classifyBurnLink(), 'unknown');
  assert.equal(classifyBurnLink({ apply: { operation: 'apply-burn' } }), 'unknown');
  assert.equal(classifyBurnLink({ apply: { operation: 'apply-burn', side: 'enemies' } }), 'unknown');
});

const apply = Object.freeze({ operation: 'apply-burn', side: 'allies', onField: true });
const remove = Object.freeze({ operation: 'remove-burn', side: 'allies', onField: true });
test('known reserve absence and unknown entry have different outcomes', () => {
  assert.equal(classifyBurnLink({ apply, remove: { ...remove, onField: false } }), 'reserve');
  assert.equal(classifyBurnLink({ apply, remove: { ...remove, onField: undefined } }), 'unknown');
  assert.equal(classifyBurnLink({ apply, remove }), 'conditional');
});

const action = Object.freeze({ onField: true, unlocked: true, legalTarget: true, cooldown: false, cost: 1, gain: 2 });
test('the Spirit audit requires finite numeric operands, including gain and cap', () => {
  for (const invalid of [undefined, null, NaN, Infinity, -1, '0']) {
    for (const [candidate, initial, cap] of [
      [{ ...action, gain: invalid }, 3, 5], [{ ...action, cost: invalid }, 3, 5],
      [action, invalid, 5], [action, 3, invalid]
    ]) {
      const ledger = auditSpirit([candidate], initial, cap);
      assert.equal(ledger.rows[0].status, 'unknown');
      assert.equal(ledger.balance, null);
      assert.equal(ledger.spent, 0);
      assert.equal(ledger.gained, 0);
    }
  }
  assert.equal(auditSpirit([action], 0, 5).rows[0].status, 'blocked');
  assert.equal(auditSpirit([{ ...action, gain: undefined }], 0, 5).rows[0].status, 'blocked');
  const capped = auditSpirit([action], 3, 3);
  assert.deepEqual([capped.balance, capped.spent, capped.gained], [3, 1, 1]);
});

test('exact Kaguya form covers Earth with +15% Attack and leaves other elements uncovered', () => {
  const slots = readStorySlots(grid(kaguya, venus), grid({ id: '' }), units);
  const kaguyaLeader = slots[0];
  assert.equal(kaguyaLeader.sourceId, 'KaguyahimeRegular02');
  const resolved = leaderCoverage(slots, kaguyaLeader, leaders);
  assert.equal(buffs.AttackUpEarthD.behaviorOverrides[0].scalor, 0.15);
  assert.equal(resolved.effect, 'Attack +15%');
  assert.deepEqual(resolved.rows.map(row => row.status), ['covered', 'uncovered', 'empty']);

  const unresolved = leaderCoverage(slots, { ...kaguyaLeader, sourceId: 'KaguyahimeRegular' }, leaders);
  assert.equal(unresolved.effect, null);
  assert.deepEqual(unresolved.rows.map(row => row.status), ['unknown', 'unknown', 'empty']);
});

test('a verified fresh start blocks Paint Fall before any Spirit is credited', () => {
  const slots = readStorySlots(grid(hokusai), grid(), units);
  const { spirit } = freshStoryAudit(slots, skills);
  const [row] = spirit.rows;
  assert.equal(configs.PaintSweepAHokusaiRegular.useCondition, 'HasDamagedWithAttack');
  assert.equal(row.action.slot.sourceId, 'HokusaiRegular02');
  assert.deepEqual([row.status, row.action.cost, row.action.gain], ['blocked', 1, 0]);
  assert.deepEqual([spirit.balance, spirit.spent, spirit.gained], [null, 0, 0]);
  assert.equal(freshStoryAudit([{ ...slots[0], sourceId: 'HokusaiRegular99' }], skills).spirit.rows.length, 0);
});

test('Astrid applies allied Burn and Venus removes it with order and variant kept separate', () => {
  const slots = readStorySlots(grid(astrid, venus), grid(), units);
  const result = freshStoryAudit(slots, skills);
  const [astridEffect, venusEffect] = result.burn;
  assert.deepEqual(configs.BurnAllyAccelerateAttackBoostBurningAlliesAAstridNew.componentOverrides[0].buffs, ['Burn']);
  assert.equal(configs.BurnAllyAccelerateAttackBoostBurningAlliesAAstridNew.componentOverrides[0].applyConditions, 'IsNotSleeping');
  assert.ok(configs.AllUnitBuffAVenusRegular.componentOverrides.some(row => row.buffs?.includes('RemoveBurn') && row.applyToTargetType === 'Friendly'));
  assert.equal(buffs.RemoveMegaHealingBurnApplyHealingBurn.applyConditions, 'IsMegaHealingBurn');
  assert.equal(astridEffect.slot.sourceId, 'AstridNew02');
  assert.equal(venusEffect.slot.sourceId, 'VenusRegular02');
  assert.equal(result.burnStatus, 'conditional');
  const pair = { apply: astridEffect, remove: venusEffect, sameRecipient: true, variant: 'Burn' };
  assert.equal(classifyBurnLink({ ...pair, order: 'apply-before-remove' }), 'conflict');
  assert.equal(classifyBurnLink({ ...pair, order: 'remove-before-apply' }), 'blocked');
  assert.equal(classifyBurnLink({ ...pair, order: 'apply-before-remove', variant: 'MegaHealingBurn' }), 'conditional');
});

test('a manual swap and retained lock are read from displayed slots without changing inputs', () => {
  const locked = Object.freeze({ id: kaguya.id, locked: true });
  const before = JSON.stringify(units);
  const previous = readStorySlots(grid(locked, hokusai, astrid), grid(venus), units);
  assert.equal(freshStoryAudit(previous, skills).spirit.rows[0].status, 'blocked');
  assert.equal(freshStoryAudit(previous, skills).burnStatus, 'reserve');

  const swapped = readStorySlots(grid(locked, venus, astrid), grid(hokusai), units);
  const result = freshStoryAudit(swapped, skills);
  assert.equal(result.spirit.rows[0].status, 'reserve');
  assert.equal(result.spirit.rows[0].action.slot.label, 'Backup 1');
  assert.equal(result.burnStatus, 'conditional');
  assert.deepEqual(swapped[0], previous[0]);
  assert.equal(swapped[0].locked, true);
  assert.equal(JSON.stringify(units), before);
  assert.deepEqual(locked, { id: kaguya.id, locked: true });
});

test('only the test optimizer page loads the Story audit', () => {
  assert.match(read('test-page-three.html'), /id="storyBattleAudit"/);
  assert.match(read('test-page-three.html'), /src="\.\/test-story-battle-audit\.mjs\?/);
  assert.doesNotMatch(read('optimizer.html'), /storyBattleAudit|test-story-battle-audit/);
  assert.doesNotMatch(read('optimizer.js'), /storyBattleAudit|test-story-battle-audit/);
});
