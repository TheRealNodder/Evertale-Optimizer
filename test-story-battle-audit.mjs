const paintFall = 'PaintSweepAHokusaiRegular';
const igniteAll = 'BurnAllyAccelerateAttackBoostBurningAlliesAAstridNew';
const overflowingLove = 'AllUnitBuffAVenusRegular';
const leaderElements = new Map([
  ['IsAir', 'storm'], ['IsDeath', 'dark'], ['IsEarth', 'earth'],
  ['IsFire', 'fire'], ['IsLife', 'light'], ['IsWater', 'water']
]);
const elements = new Set(leaderElements.values());
const elementAliases = new Map([['air', 'storm'], ['death', 'dark'], ['life', 'light']]);

function elementOf(value) {
  const key = typeof value === 'string' ? value.toLowerCase() : '';
  return elementAliases.get(key) ?? (elements.has(key) ? key : null);
}

export function readStorySlots(main, backup, units) {
  const byId = new Map(units.map(unit => [String(unit.id), unit]));
  return [[main, true], [backup, false]].flatMap(([grid, onField]) =>
    [...grid.querySelectorAll('select.slotSelect')].map((select, index) => {
      const unit = byId.get(select.value);
      // The merged Story card uses the last form's kit and stats, even when its portrait uses a different form.
      const form = unit?.forms?.at(-1);
      const refs = form ? form.refs : unit?.refs;
      return {
        key: `${onField ? 'main' : 'back'}-${index + 1}`,
        label: `${onField ? 'Main' : 'Backup'} ${index + 1}`,
        locked: select.closest('.storySlotCard')?.querySelector('.slotLock')?.checked === true,
        unitId: select.value,
        name: unit?.name ?? select.value,
        sourceId: form ? form.sourceId : unit?.internal?.sourceId,
        element: elementOf(form ? form.raw?.element : unit?.element),
        leaderId: refs?.leaderBuff,
        leaderCondition: refs?.leaderBuffCondition,
        skillIds: refs?.activeSkills,
        onField
      };
    })
  );
}

export function leaderCoverage(slots, leader, profiles) {
  const profile = leader?.sourceId && profiles?.[leader.sourceId];
  const requiredElement = leaderElements.get(leader?.leaderCondition);
  const exact = profile?.authorityResolved === true &&
    profile.sourceId === leader.sourceId && profile.id === leader.leaderId &&
    profile.condition === leader.leaderCondition && profile.matchKind === 'element' &&
    requiredElement && profile.elements?.length === 1 && profile.elements[0] === requiredElement;
  return {
    effect: exact ? profile.affected : null,
    rows: slots.map(slot => {
      const status = !slot.unitId ? 'empty' : !exact || !slot.sourceId || !slot.element
        ? 'unknown' : slot.element === requiredElement ? 'covered' : 'uncovered';
      return { slot, status };
    })
  };
}

export function classifyBurnLink({ apply, remove, order, variant, sameRecipient } = {}) {
  if (apply?.operation !== 'apply-burn' || remove?.operation !== 'remove-burn' ||
      apply.side !== 'allies' || remove.side !== 'allies') return 'unknown';
  if (apply.onField === false || remove.onField === false) return 'reserve';
  if (apply.onField !== true || remove.onField !== true) return 'unknown';
  if (variant !== 'Burn' || typeof sameRecipient !== 'boolean') return 'conditional';
  if (!sameRecipient || order === 'remove-before-apply') return 'blocked';
  return order === 'apply-before-remove' ? 'conflict' : 'conditional';
}

const validSpirit = value => Number.isFinite(value) && value >= 0;

export function auditSpirit(actions, startingSpirit, cap) {
  let balance = validSpirit(startingSpirit) && validSpirit(cap) && startingSpirit <= cap ? startingSpirit : null;
  let spent = 0;
  let gained = 0;
  const rows = actions.map(action => {
    const { onField, unlocked, legalTarget, cooldown, cost, gain } = action;
    if (onField === false) return { action, status: 'reserve' };
    if (unlocked === false || legalTarget === false || cooldown === true) return { action, status: 'blocked' };
    if (balance !== null && validSpirit(cost) && balance < cost) return { action, status: 'blocked' };
    if (onField !== true || unlocked !== true || legalTarget !== true || cooldown !== false ||
        balance === null || !validSpirit(cost) || !validSpirit(gain)) {
      balance = null;
      return { action, status: 'unknown' };
    }
    const afterCost = balance - cost;
    balance = Math.min(cap, afterCost + gain);
    spent += cost;
    gained += balance - afterCost;
    return { action, status: 'ready' };
  });
  return { rows, balance, spent, gained };
}

function exactSkill(slot, profiles, id, useCondition, targeting) {
  const profile = slot.sourceId && profiles?.[slot.sourceId];
  if (!profile || profile.sourceId !== slot.sourceId || !slot.skillIds?.includes(id)) return null;
  return profile.skills?.find(skill =>
    skill.id === id && skill.useCondition === useCondition && skill.targeting === targeting
  ) ?? null;
}

export function freshStoryAudit(slots, profiles) {
  const actions = [];
  const burn = [];
  for (const slot of slots) {
    const paint = exactSkill(slot, profiles, paintFall, 'HasDamagedWithAttack', 'AllEnemy');
    if (paint) actions.push({ slot, onField: slot.onField, unlocked: false, cost: paint.spiritCost, gain: paint.spiritGain });
    if (exactSkill(slot, profiles, igniteAll, '', 'AllAlly')) {
      burn.push({ slot, operation: 'apply-burn', side: 'allies', onField: slot.onField });
    }
    if (exactSkill(slot, profiles, overflowingLove, 'NotInstantCooldown2And1AllyIsSleepingBurningOrPoisoned', 'AllAlly')) {
      burn.push({ slot, operation: 'remove-burn', side: 'allies', onField: slot.onField });
    }
  }
  const apply = burn.find(row => row.operation === 'apply-burn' && row.onField) ?? burn.find(row => row.operation === 'apply-burn');
  const remove = burn.find(row => row.operation === 'remove-burn' && row.onField) ?? burn.find(row => row.operation === 'remove-burn');
  return { spirit: auditSpirit(actions), burn, burnStatus: classifyBurnLink({ apply, remove }) };
}

const slotText = slot => `${slot.label}${slot.locked ? ' (locked)' : ''} — ${slot.name || 'Empty'}${slot.sourceId ? ` (${slot.sourceId})` : ''}`;

function fillList(list, lines) {
  list.replaceChildren(...lines.map(line => {
    const item = list.ownerDocument.createElement('li');
    item.textContent = line;
    return item;
  }));
}

function renderLeader(panel, slots, profiles) {
  const select = panel.querySelector('#storyAuditLeader');
  const picked = select.value;
  const leaders = slots.filter(slot => slot.unitId && slot.leaderId);
  select.replaceChildren(...leaders.map(slot => {
    const option = panel.ownerDocument.createElement('option');
    option.value = slot.key;
    option.textContent = slotText(slot);
    return option;
  }));
  const leader = leaders.find(slot => slot.key === picked) ?? leaders[0];
  if (leader) select.value = leader.key;
  select.disabled = !leader;

  const { effect, rows } = leaderCoverage(slots, leader, profiles);
  const covered = rows.filter(row => row.status === 'covered').length;
  const unknown = rows.filter(row => row.status === 'unknown').length;
  const summary = panel.querySelector('#storyAuditLeaderSummary');
  summary.textContent = effect
    ? `${covered} of ${rows.length} slots match · ${effect}${unknown ? ` · ${unknown} unresolved` : ''}. Backup timing is unverified.`
    : leader ? 'Exact coverage for this leader rule is unknown.' : 'Choose units in Story slots to inspect leader coverage.';
  const labels = { covered: 'Eligible', uncovered: 'Off element', unknown: 'Unknown', empty: '' };
  fillList(panel.querySelector('#storyAuditCoverage'), rows.map(({ slot, status }) =>
    `${slotText(slot)}${labels[status] ? ` · ${labels[status]}` : ''}`));
}

function renderOpening(panel, slots, profiles) {
  const { spirit, burn, burnStatus } = freshStoryAudit(slots, profiles);
  panel.querySelector('#storyAuditSpirit').textContent = spirit.rows.length
    ? `Audited opening actions spend ${spirit.spent} and gain ${spirit.gained} Spirit. Starting Spirit is unknown.`
    : 'No verified Paint Fall skill in the shown slots.';
  fillList(panel.querySelector('#storyAuditActions'), spirit.rows.map(({ action, status }) =>
    `${slotText(action.slot)} · Paint Fall · ${status === 'reserve'
      ? 'in reserve at the start'
      : 'unavailable at the start until Hokusai damages an enemy with another attack (excluded from Spirit)'}`));
  const lines = burn.map(({ slot, operation }) => `${slotText(slot)} · ${operation === 'apply-burn'
    ? 'Ignite All+ applies Burn to non-sleeping allies.'
    : 'Overflowing Love removes allied Burn when an ally is Burning, Sleeping or Poisoned and the skill is off cooldown.'}`);
  if (burnStatus === 'conditional') lines.push('Conditional conflict. Venus can undo Astrid’s setup if her cleanse resolves after Burn lands. Action order and the Mega Healing Burn transition are unresolved.');
  if (burnStatus === 'reserve') lines.push('The two skills cannot interact at the start while one unit is in reserve. Later entry is unverified.');
  if (!lines.length) lines.push('No verified Astrid or Venus Burn skill in the shown slots.');
  fillList(panel.querySelector('#storyAuditBurn'), lines);
}

const panel = globalThis.document?.getElementById('storyBattleAudit');
if (panel) {
  const main = document.getElementById('storyMain');
  const backup = document.getElementById('storyBack');
  const read = () => readStorySlots(main, backup, typeof state === 'undefined' ? [] : state.all);
  const refresh = () => {
    const slots = read();
    const chunks = window.OptimizerRuntime?.chunks;
    renderLeader(panel, slots, chunks?.leaderProfiles);
    renderOpening(panel, slots, chunks?.skillProfiles);
  };
  // The shared optimizer replaces these grids after builds, swaps and lock changes.
  // Observe the rendered slots rather than intercepting any roster or save action.
  const observer = new MutationObserver(refresh);
  observer.observe(main, { childList: true });
  observer.observe(backup, { childList: true });
  panel.querySelector('#storyAuditLeader').addEventListener('change', () =>
    renderLeader(panel, read(), window.OptimizerRuntime?.chunks?.leaderProfiles));
  refresh();
}
