(function (global) {
  'use strict';

  const root = global.OptimizerV6 = global.OptimizerV6 || {};
  const POINTS_PER_PAIR = 0.25;
  const MAX_TEAM_ADJUSTMENT = 0.50;
  const MAX_LINKS = 512;
  const LINK_FIELDS = new Set(['families', 'kind', 'status', 'note', 'conditions', 'keywords', 'sources']);
  // "synergy" pairs can add to Story ranking; "avoid" pairs are known conflicts, shown only.
  const KINDS = new Set(['synergy', 'avoid']);
  // Fixed vocabulary so the optimizer and players know what kind of link it is.
  const KEYWORDS = new Set(['burn', 'poison', 'sleep', 'stun', 'frostburn', 'stealth', 'charge', 'setup-payoff', 'turn-support', 'healing', 'regen', 'instant-death', 'status-overwrite', 'wakes-sleep', 'cancels-buff', 'kills-imposter', 'removes-status']);

  function publicSource(value) {
    if (typeof value !== 'string' || value.length > 2048) return null;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
    } catch {
      return null;
    }
  }

  function validateList(list, bundle) {
    if (list?.schemaVersion !== 1 || typeof list.updated !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(list.updated) ||
        !Array.isArray(list.links) || list.links.length > MAX_LINKS ||
        !Array.isArray(bundle?.entries) || !bundle.entries.length) return null;

    const families = new Set(bundle.entries.map(entry => entry?.family));
    const seen = new Set();
    const links = [];
    for (const link of list.links) {
      if (!link || typeof link !== 'object' || Object.keys(link).some(key => !LINK_FIELDS.has(key))) return null;
      const pair = link.families;
      if (!Array.isArray(pair) || pair.length !== 2 ||
          !pair.every(id => typeof id === 'string' && families.has(id)) || pair[0] >= pair[1]) return null;
      const key = JSON.stringify(pair);
      if (seen.has(key) || !KINDS.has(link.kind) ||
          !['source-supported', 'mechanically-checked'].includes(link.status) ||
          typeof link.note !== 'string' || link.note.trim().length < 8 || link.note.length > 280) return null;
      if ('conditions' in link &&
          (typeof link.conditions !== 'string' || !link.conditions.trim() || link.conditions.length > 200)) return null;
      if ('keywords' in link && (!Array.isArray(link.keywords) || !link.keywords.length || link.keywords.length > 6 ||
          new Set(link.keywords).size !== link.keywords.length || link.keywords.some(word => !KEYWORDS.has(word)))) return null;
      if (!Array.isArray(link.sources) || !link.sources.length || link.sources.length > 8) return null;
      const sources = link.sources.map(publicSource);
      if (sources.some(url => !url)) return null;
      seen.add(key);
      links.push({
        families: [...pair], kind: link.kind, status: link.status, note: link.note.trim(),
        keywords: Array.isArray(link.keywords) ? [...link.keywords] : [],
        conditions: link.conditions?.trim() || '', sources: [...new Set(sources)]
      });
    }
    return links.sort((a, b) => {
      const first = a.families[0].localeCompare(b.families[0]);
      return first || a.families[1].localeCompare(b.families[1]);
    });
  }

  function rankingEligible(link) {
    // Human-readable conditions are displayed but cannot be evaluated by this hook.
    return link.kind === 'synergy' && link.status === 'mechanically-checked' && !link.conditions;
  }

  function match(team, data) {
    if (!Array.isArray(data?.links) || !Array.isArray(team)) return [];
    const byFamily = new Map(team.map(unit => [unit?.family, unit]));
    return data.links.filter(link => link.families.every(id => byFamily.has(id))).map(link => ({
      ...link,
      names: link.families.map(id => {
        const unit = byFamily.get(id);
        return [unit.name || id, unit.title].filter(Boolean).join(' · ');
      })
    }));
  }

  function adjustment(finalist, options, links = match(finalist?.ordered, options?.curatedSynergy)) {
    const evaluation = finalist?.evaluation;
    if (options?.buildScope !== 'story' || options?.curatedSynergy?.enabled !== true ||
        evaluation?.valid !== true || finalist.ordered?.length !== root.policy?.story.total ||
        !root.policy.distinctIdentity(finalist.ordered) || evaluation.relaxations?.length ||
        (evaluation.engine?.required && !evaluation.engine.coherent) ||
        evaluation.archetypes?.valid === false) return 0;
    const count = links.filter(rankingEligible).length;
    return Math.min(MAX_TEAM_ADJUSTMENT, POINTS_PER_PAIR * count, Math.max(0, 100 - evaluation.score));
  }

  function pickFinalist(finalists, options) {
    const baseline = finalists[0];
    if (!baseline || options?.buildScope !== 'story' || options?.curatedSynergy?.enabled !== true) return baseline;
    let best = baseline;
    let bestRank = baseline.evaluation.score + adjustment(baseline, options);
    for (const finalist of finalists.slice(1)) {
      const bonus = adjustment(finalist, options);
      if (!bonus) continue;
      const rank = finalist.evaluation.score + bonus;
      if (rank > bestRank) {
        best = finalist;
        bestRank = rank;
      }
    }
    return best;
  }

  root.curatedSynergy = {validateList, publicSource, rankingEligible, match, adjustment, pickFinalist, KEYWORDS, KINDS};
})(window);
