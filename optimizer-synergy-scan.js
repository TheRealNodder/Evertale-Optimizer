/* optimizer-synergy-scan.js
   Checks every pair of owned characters for status synergies and suggests the
   best ones. One unit causes a status, the other gains from it. Runs entirely
   in the browser from the game's own skill text, saves its findings locally,
   and never changes team ranking.
*/
(function (global) {
  'use strict';

  const FINDINGS_KEY = 'evertale_synergy_findings_v1';
  const MAX_SAVED = 200;
  const SHOWN_FIRST = 6;
  const PER_UNIT_FIRST = 2;
  const PER_UNIT_KEPT = 3;

  function skillText(unit) {
    return [...(unit?.activeSkills || []), ...(unit?.passiveSkillDetails || [])]
      .map(skill => String(skill?.description || '')).join('\n');
  }

  function readStatuses(text, rules) {
    const own = rules.ignore.reduce((rest, phrase) => rest.replace(new RegExp(phrase, 'gi'), ''), text);
    const blocked = new RegExp(rules.notCausing, 'i');
    const sentences = own.replace(/\.\s+/g, '.\n').split(/\n+/).filter(line => !blocked.test(line));
    const result = {};
    for (const [status, rule] of Object.entries(rules.statuses)) {
      const inflict = new RegExp(rule.inflict, 'i');
      result[status] = { inflicts: sentences.some(line => inflict.test(line)), gains: new RegExp(rule.gain, 'i').test(own) };
    }
    return result;
  }

  const shortName = unit => unit.name || unit.id;

  // Add the title only when two different units share a name.
  function pairNames(a, b) {
    return [a, b].map(unit => shortName(a) === shortName(b) && unit.title ? `${shortName(unit)} (${unit.title})` : shortName(unit));
  }

  function describe(a, b, statuses, rules) {
    const [x, y] = pairNames(a.unit, b.unit);
    return statuses.map(status => {
      const label = rules.statuses[status].label;
      const forward = a.statuses[status].inflicts && b.statuses[status].gains;
      const back = b.statuses[status].inflicts && a.statuses[status].gains;
      if (forward && back) return `${x} and ${y} both cause ${label}, and both gain from it.`;
      return forward ? `${x} causes ${label}, and ${y} gains from it.` : `${y} causes ${label}, and ${x} gains from it.`;
    }).join(' ');
  }

  // options: rules, links (curated list), conflicts(a, b), power(unit)
  function findPairs(units, options) {
    const { rules, links = [], conflicts = () => false, power = () => 0 } = options;
    const listed = new Map(links.map(link => [[...link.families].sort().join('|'), link]));
    const rows = units.map(unit => ({ unit, family: String(unit.family || unit.id), statuses: readStatuses(skillText(unit), rules), power: Number(power(unit)) || 0 }));
    const strongest = Math.max(1, ...rows.map(row => row.power));
    const found = [];
    for (let i = 0; i < rows.length; i++) {
      for (let j = i + 1; j < rows.length; j++) {
        const a = rows[i], b = rows[j];
        const link = listed.get([a.family, b.family].sort().join('|'));
        if (link?.kind === 'avoid' || conflicts(a.unit, b.unit)) continue;
        const statuses = Object.keys(rules.statuses).filter(status =>
          (a.statuses[status].inflicts && b.statuses[status].gains) || (b.statuses[status].inflicts && a.statuses[status].gains));
        if (!statuses.length && !link) continue;
        const mutual = statuses.filter(status => a.statuses[status].inflicts && b.statuses[status].gains && b.statuses[status].inflicts && a.statuses[status].gains).length;
        const score = (link ? 10 : 0) + statuses.length + mutual * 0.5 +
          (a.unit.element && a.unit.element === b.unit.element ? 0.25 : 0) +
          // The stronger your copies are, the higher the pair goes.
          (a.power + b.power) / (2 * strongest);
        found.push({
          ids: [String(a.unit.id), String(b.unit.id)], statuses, listed: !!link, score: Math.round(score * 1000) / 1000,
          reason: link ? link.note : describe(a, b, statuses, rules)
        });
      }
    }
    found.sort((a, b) => b.score - a.score || a.ids.join('|').localeCompare(b.ids.join('|')));
    // Keep each unit's best few pairs, reviewed ones always.
    const kept = [], keptFor = new Map();
    for (const pair of found) {
      if (!pair.listed && pair.ids.every(id => (keptFor.get(id) || 0) >= PER_UNIT_KEPT)) continue;
      for (const id of pair.ids) keptFor.set(id, (keptFor.get(id) || 0) + 1);
      kept.push(pair);
    }
    // Lead with variety, so one flexible unit does not fill the top of the list.
    const uses = new Map(), first = [], rest = [];
    for (const pair of kept) {
      const fits = pair.ids.every(id => (uses.get(id) || 0) < PER_UNIT_FIRST);
      if (fits) for (const id of pair.ids) uses.set(id, (uses.get(id) || 0) + 1);
      (fits ? first : rest).push(pair);
    }
    const pairs = [...first, ...rest].slice(0, MAX_SAVED);
    return { total: pairs.length, pairs };
  }

  function validFindings(value) {
    return !!value && value.schemaVersion === 1 && typeof value.key === 'string' && typeof value.scannedAt === 'string' &&
      Number.isFinite(Date.parse(value.scannedAt)) && Number.isInteger(value.total) &&
      Array.isArray(value.pairs) && value.pairs.length <= MAX_SAVED && value.pairs.every(pair =>
        Array.isArray(pair?.ids) && pair.ids.length === 2 && pair.ids.every(id => typeof id === 'string') &&
        Array.isArray(pair.statuses) && pair.statuses.every(status => typeof status === 'string') &&
        typeof pair.listed === 'boolean' && typeof pair.reason === 'string');
  }

  function loadFindings() {
    try {
      const value = JSON.parse(global.localStorage.getItem(FINDINGS_KEY) || 'null');
      return validFindings(value) ? value : null;
    } catch { return null; }
  }

  function saveFindings(value) {
    try { global.localStorage.setItem(FINDINGS_KEY, JSON.stringify(value)); return true; } catch { return false; }
  }

  let sources = null;
  function loadSources() {
    sources ||= Promise.all(['./data/synergy_rules.json', './data/character_synergy.json'].map(async url => {
      const response = await fetch(url, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`${url} is unavailable`);
      return response.json();
    })).catch(error => { sources = null; throw error; });
    return sources;
  }

  // Changes whenever the roster, its levels, the game data or the rules change.
  function scanKey(powers, rules, list) {
    const config = global.EVERTALE_LIVE_CONFIG || {};
    const text = JSON.stringify([config.dataVersion || config.version || '', rules.version, list.updated, list.links.length, powers]);
    let hash = 5381;
    for (let i = 0; i < text.length; i++) hash = (hash * 33 ^ text.charCodeAt(i)) >>> 0;
    return `${powers.length}-${hash.toString(36)}`;
  }

  let units = [], shown = SHOWN_FIRST, run = 0;
  const $ = id => global.document.getElementById(id);

  function render(findings) {
    const list = $('synergyScanList'), more = $('synergyScanMore'), status = $('synergyScanStatus');
    if (!list || !status) return;
    const byId = new Map(units.map(unit => [String(unit.id), unit]));
    const pairs = (findings?.pairs || []).filter(pair => pair.ids.every(id => byId.has(id)));
    const summary = $('synergyScanSummary');
    if (summary) summary.textContent = pairs.length ? `${pairs.length} best pairs` : 'From your roster';
    list.replaceChildren(...pairs.slice(0, shown).map(pair => {
      const names = pairNames(...pair.ids.map(id => byId.get(id)));
      const item = global.document.createElement('li');
      item.className = 'synergyScanPair';
      const title = global.document.createElement('strong');
      title.textContent = names.join(' + ');
      const reason = global.document.createElement('div');
      reason.className = 'muted';
      reason.textContent = pair.listed ? `On the synergy list. ${pair.reason}` : pair.reason;
      const build = global.document.createElement('button');
      build.type = 'button';
      build.className = 'btn mini';
      build.textContent = 'Build around this pair';
      build.setAttribute('aria-label', `Build a team around ${names.join(' and ')}`);
      build.addEventListener('click', () => global.buildOptimizerAroundPair?.(pair.ids));
      item.append(title, reason, build);
      return item;
    }));
    if (more) {
      more.hidden = pairs.length <= SHOWN_FIRST;
      more.textContent = shown > SHOWN_FIRST ? 'Show fewer' : `Show ${pairs.length - SHOWN_FIRST} more`;
    }
    if (units.length < 2) status.textContent = 'Tick at least two owned characters in Roster to find pairs.';
    else if (!findings) status.textContent = 'Not scanned yet.';
    else status.textContent = `${units.length} owned characters checked ${new Date(findings.scannedAt).toLocaleString()}. Each one's best pairs are listed. ` +
      (pairs.length ? 'Suggestions only; they do not change team scores.' : 'No status pairs found.');
  }

  // Rescans only when something changed, unless forced.
  async function refresh(ownedUnits, force = false) {
    if (ownedUnits) units = ownedUnits;
    const current = ++run;
    const button = $('synergyScanRun');
    if (units.length < 2) { render(null); if (button) button.disabled = true; return null; }
    if (button) button.disabled = true;
    try {
      const [rules, list] = await loadSources();
      try { await global.OptimizerV6Loader?.ready; } catch {}
      if (current !== run) return null;
      const store = global.EvertaleRosterProfiles, saved = store?.loadState?.();
      const powers = new Map(units.map(unit => [String(unit.id), Math.round(store?.estimateUnitStats?.(unit, undefined, saved)?.power || 0)]));
      const key = scanKey([...powers].sort(), rules, list);
      let findings = force ? null : loadFindings();
      if (findings?.key !== key) {
        const policy = global.OptimizerV6?.policy;
        findings = {
          schemaVersion: 1, key, scannedAt: new Date().toISOString(),
          ...findPairs(units, { rules, links: list.links, power: unit => powers.get(String(unit.id)), conflicts: (a, b) => policy?.identityConflicts?.(a, b) === true })
        };
        shown = SHOWN_FIRST;
        const stored = saveFindings(findings);
        render(findings);
        if (!stored) $('synergyScanStatus').textContent += ' This browser could not save them.';
      } else render(findings);
      return findings;
    } catch (error) {
      console.warn('[Synergy scan] unavailable', error);
      const status = $('synergyScanStatus');
      if (status) status.textContent = 'The synergy scan could not load its data. Check your connection and scan again.';
      return null;
    } finally {
      if (button && current === run) button.disabled = units.length < 2;
    }
  }

  global.document?.addEventListener?.('DOMContentLoaded', () => {
    $('synergyScanRun')?.addEventListener('click', () => refresh(null, true));
    $('synergyScanMore')?.addEventListener('click', () => {
      shown = shown > SHOWN_FIRST ? SHOWN_FIRST : MAX_SAVED;
      render(loadFindings());
    });
  });

  global.EvertaleSynergyScan = { FINDINGS_KEY, readStatuses, skillText, findPairs, validFindings, loadFindings, refresh };
})(window);
