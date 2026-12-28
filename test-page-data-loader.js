(function(){
  const LIVE_CONFIG = window.EVERTALE_LIVE_CONFIG || {};
  const ENTRY_BASE = LIVE_CONFIG.entryBase || './apkfiles/entries';
  const DATA_VERSION = LIVE_CONFIG.dataVersion || LIVE_CONFIG.version || '';
  const DEFAULT_CACHE_MODE = LIVE_CONFIG.cacheMode || 'default';
  const BUNDLE_CACHE_MODE = LIVE_CONFIG.bundleCacheMode || DEFAULT_CACHE_MODE;
  const MAP_CACHE_MODE = LIVE_CONFIG.mapCacheMode || DEFAULT_CACHE_MODE;
  const USE_GLOBAL_LOCALIZATION = LIVE_CONFIG.useGlobalLocalization === true;

  function versionedUrl(url) {
    if (!DATA_VERSION) return url;
    const sep = String(url).includes('?') ? '&' : '?';
    return `${url}${sep}v=${encodeURIComponent(DATA_VERSION)}`;
  }

  const CONCURRENCY = 48;
  let catalogBundleCache = undefined;
  let categoryBundleCache = Object.create(null);
  let characterOrderCache = null;
  let characterFamiliesCache = null;
  let characterImageMapCache = null;
  let localizationGroupsCache = null;
  const inflightJson = new Map();
  const categoryBundleMeta = Object.create(null);

  function toArray(json, key) { if (Array.isArray(json)) return json; if (json && Array.isArray(json[key])) return json[key]; if (json && Array.isArray(json.items)) return json.items; return []; }
  async function fetchJson(url, optional = false, cacheMode = 'default') {
    const requestKey = `${cacheMode}|${url}`;
    try {
      let pending = inflightJson.get(requestKey);
      if (!pending) {
        pending = fetch(url, { cache: cacheMode }).then(async res => {
          if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
          return await res.json();
        });
        inflightJson.set(requestKey, pending);
        pending.finally(() => inflightJson.delete(requestKey)).catch(() => {});
      }
      return await pending;
    } catch (err) { if (optional) return null; throw err; }
  }
  function dedupeById(rows) { const seen = new Set(); const out = []; for (const row of rows || []) { const id = String(row?.id ?? '').trim(); if (!id || seen.has(id)) continue; seen.add(id); out.push(row); } return out; }
  function numericValue(value) { const n = Number(value); return Number.isFinite(n) && n > 0 ? n : null; }
  function handleFromFile(file) { const m = String(file || '').split('/').pop().match(/^(\d+)_/); return m ? numericValue(m[1]) : null; }
  function entryOrder(entry) { return numericValue(entry?.fileHandleOrder) || numericValue(entry?.sourceOrder) || numericValue(entry?.order) || numericValue(entry?.visualOrder) || handleFromFile(entry?._bundleSourceFile || entry?.file || entry?.path); }
  function maxEntryOrder(rows) { let best = null; for (const row of rows || []) { const value = entryOrder(row); if (value !== null) best = best === null ? value : Math.max(best, value); } return best; }
  function normalizeElementValue(value) { const e = String(value || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, ''); if (e === 'fire' || e === 'flame') return 'fire'; if (e === 'water' || e === 'ice') return 'water'; if (e === 'storm' || e === 'air' || e === 'wind' || e === 'thunder' || e === 'lightning' || e === 'electric') return 'storm'; if (e === 'earth' || e === 'terra' || e === 'ground') return 'earth'; if (e === 'light' || e === 'life' || e === 'holy') return 'light'; if (e === 'dark' || e === 'death' || e === 'shadow') return 'dark'; return e || String(value || ''); }
  function normalizeElementTag(tag) { const raw = String(tag || ''); if (!raw.startsWith('elem_')) return raw; return 'elem_' + normalizeElementValue(raw.slice(5)); }
  function passiveNamesFromArray(passives) { if (!Array.isArray(passives)) return []; return passives.map(p => typeof p === 'string' ? p : String(p?.name ?? '')).filter(Boolean); }
  function stripFormSuffix(sourceId) { return String(sourceId || '').replace(/\d+$/, ''); }
  function titleFromInternalId(sourceId) { return stripFormSuffix(sourceId).replace(/Boss(?=\d+$)/, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2').trim(); }
  function characterImageUrl(name) { return `https://ik.imagekit.io/r8fsa98s9/characters/${name}.png`; }
  function bossImageName(sourceId) { return String(sourceId || '').replace(/Boss(?=\d+$)/, '') + '.png'; }
  function inferRarity(raw, entry) { if (String(entry?.rarity || '').trim()) return entry.rarity; const stars = Number(raw?.stars ?? entry?.stars ?? raw?.accessoryStars ?? 0); if (stars >= 5) return 'SSR'; if (stars === 4) return 'SR'; if (stars === 3) return 'R'; return 'N'; }
  function weaponRarity(raw, entry) {
    const explicit = raw?.rarity || (entry?.fieldSources?.rarity?.source === 'raw.rarity' ? entry?.rarity : null);
    if (explicit) return explicit;
    const maximum = raw?.evolvedStars ?? entry?.evolvedStars;
    if (maximum !== null && maximum !== undefined && maximum !== '' && Number.isFinite(Number(maximum))) {
      const stars = Number(maximum);
      return stars >= 6 ? 'SSR' : stars === 5 ? 'SR' : stars >= 3 ? 'R' : 'N';
    }
    return inferRarity(raw, entry);
  }
  function getFamily(entry, sourceId) { return entry?.internal?.family || entry?.raw?.family || stripFormSuffix(sourceId); }
  function formRank(row) { const source = String(row?.sourceId || row?.internal?.sourceId || row?.name || ''); const suffix = Number((source.match(/(\d+)$/) || [0, 0])[1]); const stars = Number(row?.raw?.stars || row?.stars || 0); return suffix || stars || 1; }
  function stateNameForForm(row) { const rank = formRank(row); return rank >= 3 ? 'final' : rank === 2 ? 'evolved' : 'base'; }
  function starsForState(row) { return Number(row?.raw?.stars ?? row?.stars ?? 0); }
  function imageSourceForState(family, state) { if (state === 'final') return `${family}03`; if (state === 'evolved') return `${family}02`; return `${family}01`; }
  function buildImageVariantsFromFamily(family) { const sourceId = `${family}01`; return [{ state:'base', url:characterImageUrl(sourceId), stars:null, sourceId, dataSourceId:sourceId, imageSourceId:sourceId }]; }
  function variantsFromCharacterImageMap(family, imageMap) { const mapped = imageMap?.[family]; if (!mapped || !Array.isArray(mapped.states) || !mapped.states.length) return null; return mapped.states.map(s => ({ state: s.state || 'base', url: s.url || s.image || characterImageUrl(s.imageSourceId || s.sourceId), stars: s.stars, sourceId: s.sourceId, dataSourceId: s.dataSourceId || s.sourceId, imageSourceId: s.imageSourceId || s.sourceId, title: s.title || '', description: s.description || '' })).filter(v => v.url); }
  function buildImageVariants(entry, category, sourceId, characterImageMap = null) { if (category === 'characters') { const raw = entry?.raw || {}; const family = getFamily(entry, sourceId); return variantsFromCharacterImageMap(family, characterImageMap) || [{ state:stateNameForForm(entry), url:entry?.image || characterImageUrl(sourceId), stars:Number(raw?.stars ?? entry?.stars ?? 0), sourceId, dataSourceId:sourceId, imageSourceId:sourceId }]; } const variants = []; const add = (state, url, stars) => { if (url && !variants.some(v => v.url === url)) variants.push({ state, url, stars, sourceId }); }; if (entry?.image) add('default', entry.image, null); if (category === 'weapons' && sourceId) add('default', `https://ik.imagekit.io/r8fsa98s9/weapons/${sourceId}.png`, null); if (category === 'accessories' && sourceId) add('default', `https://ik.imagekit.io/r8fsa98s9/accessories/${sourceId}.png`, null); if (category === 'bosses') add('hd', `https://ik.imagekit.io/r8fsa98s9/characters/${bossImageName(sourceId)}`, null); return variants; }

  async function mapLimit(items, limit, worker) { const results = new Array(items.length); let index = 0; const workers = Array.from({ length: Math.min(limit, items.length) }, async () => { while (index < items.length) { const current = index++; results[current] = await worker(items[current], current); } }); await Promise.all(workers); return results; }

  async function getCatalogBundle() { if (catalogBundleCache !== undefined) return catalogBundleCache; const json = await fetchJson(versionedUrl(`${ENTRY_BASE}/bundles/catalog.bundle.json`), true, BUNDLE_CACHE_MODE); catalogBundleCache = json && json.categories ? json : null; return catalogBundleCache; }
  async function getCategoryBundle(category) {
    if (categoryBundleCache[category] !== undefined) return categoryBundleCache[category];
    const preferredFile = category === 'characters' ? 'characters.live.bundle.json' : `${category}.bundle.json`;
    let bundle = await fetchJson(versionedUrl(`${ENTRY_BASE}/bundles/${preferredFile}`), true, BUNDLE_CACHE_MODE);
    let bundleFile = preferredFile;
    if (!Array.isArray(bundle?.entries) && preferredFile !== `${category}.bundle.json`) {
      bundleFile = `${category}.bundle.json`;
      bundle = await fetchJson(versionedUrl(`${ENTRY_BASE}/bundles/${bundleFile}`), true, BUNDLE_CACHE_MODE);
    }
    if (Array.isArray(bundle?.entries)) {
      categoryBundleMeta[category] = { source:'category-bundle', bundleFile, count:bundle.entries.length, sourceIndexCount:Number(bundle.sourceIndexCount)||bundle.entries.length, contentHash:bundle.contentHash||'' };
      categoryBundleCache[category] = bundle.entries;
      return categoryBundleCache[category];
    }
    const catalog = await getCatalogBundle();
    if (catalog?.categories && Array.isArray(catalog.categories[category])) {
      const rows=catalog.categories[category];
      categoryBundleMeta[category] = { source:'catalog-fallback', bundleFile:'catalog.bundle.json', count:rows.length, sourceIndexCount:rows.length, contentHash:catalog.contentHash||'' };
      categoryBundleCache[category] = rows;
      return categoryBundleCache[category];
    }
    categoryBundleMeta[category] = { source:'index-fallback', bundleFile:'', count:0, sourceIndexCount:0, contentHash:'' };
    categoryBundleCache[category] = null;
    return categoryBundleCache[category];
  }
  async function getCategoryBundleStatus(category) { if(category==='characters') return {source:'category-bundle', bundleFile:'raw Monster.json',count:0,sourceIndexCount:0}; await getCategoryBundle(category); return { ...(categoryBundleMeta[category]||{}) }; }

  async function getCharacterOrderMap() { if (characterOrderCache) return characterOrderCache; const json = await fetchJson(versionedUrl(`${ENTRY_BASE}/maps/explorer_character_order.json`), true, MAP_CACHE_MODE); const orderRows = Array.isArray(json?.order) ? json.order : []; const order = new Map(); const names = new Map(); orderRows.forEach((row, idx) => { if (!row || !row.key) return; const key = String(row.key); order.set(key, idx); names.set(key, row.displayName || key); }); characterOrderCache = { order, names }; return characterOrderCache; }
  async function getCharacterImageMap() { if (characterImageMapCache) return characterImageMapCache; const json = await fetchJson(versionedUrl(`${ENTRY_BASE}/maps/character_image_map.json`), true, MAP_CACHE_MODE); characterImageMapCache = json && json.families && typeof json.families === 'object' ? json.families : {}; return characterImageMapCache; }
  async function getCharacterFamiliesMap() { if (characterFamiliesCache) return characterFamiliesCache; const bundle = await fetchJson(versionedUrl(`${ENTRY_BASE}/bundles/character_families.bundle.json`), true, BUNDLE_CACHE_MODE); let loaded = Array.isArray(bundle?.entries) ? bundle.entries : null; if (!loaded) { const catalog = await getCatalogBundle(); loaded = Array.isArray(catalog?.characterFamilies) ? catalog.characterFamilies : null; } if (!loaded) { const index = await fetchJson(versionedUrl(`${ENTRY_BASE}/characters/families/index.json`), true, BUNDLE_CACHE_MODE); const rows = Array.isArray(index?.entries) ? index.entries : []; loaded = await mapLimit(rows, CONCURRENCY, async row => { const file = String(row.file || '').replace(/^\.\//, '').replace(/^families\//, ''); if (!file) return null; try { return await fetchJson(versionedUrl(`${ENTRY_BASE}/characters/families/${file}`), false, DEFAULT_CACHE_MODE); } catch (err) { console.warn('[EvertaleData] Skipping broken family entry:', file, err); return null; } }); } const byFamily = new Map(); for (const fam of (loaded || []).filter(Boolean)) if (fam.family) byFamily.set(String(fam.family), fam); characterFamiliesCache = byFamily; return byFamily; }
  async function getLocalizationGroupsMap() { if (localizationGroupsCache) return localizationGroupsCache; const json = await fetchJson(versionedUrl(`${ENTRY_BASE}/localization/localizable_groups.json`), true, MAP_CACHE_MODE); const groups = json && json.groups && typeof json.groups === 'object' ? json.groups : {}; localizationGroupsCache = groups; return groups; }
  function localizationForEntry(sourceId, family, category, groups) { const exact = groups?.[sourceId]; if (exact) return exact; const fam = family || stripFormSuffix(sourceId); const famExact = groups?.[fam]; if (famExact) return famExact; return groups?.[`${fam}01`] || groups?.[`${sourceId}01`] || null; }
  function familyOrderIndex(family, sourceId, order) { const fam = String(family || '').trim(); const srcFamily = stripFormSuffix(sourceId); if (order.has(fam)) return order.get(fam); if (order.has(srcFamily)) return order.get(srcFamily); return 999999; }
  async function sortCharactersByMap(rows) { const { names } = await getCharacterOrderMap(); return [...rows].sort((a, b) => { const ao = entryOrder(a) || 0; const bo = entryOrder(b) || 0; if (ao !== bo) return bo - ao; return String(a.sourceId || '').localeCompare(String(b.sourceId || '')); }).map(row => { const fam = row.family || stripFormSuffix(row.sourceId); const displayName = names.get(fam) || names.get(stripFormSuffix(row.sourceId)); return displayName ? { ...row, name: displayName, displayName } : row; }); }

  function deriveTags(entry, category) { const tags = new Set(); const element = normalizeElementValue(entry?.element || entry?.raw?.element); const weapon = String(entry?.weaponType || entry?.raw?.weaponPref || '').toLowerCase(); const attackType = String(entry?.raw?.attackType || '').toLowerCase(); if (element) tags.add(`elem_${element}`); if (weapon) tags.add(`weapon_${weapon}`); if (attackType) tags.add(`attack_${attackType}`); if (category) tags.add(`category_${category}`); const refs = entry?.refs || {}; const raw = entry?.raw || {}; const allSkillIds = [...(refs.activeSkills || []), ...(refs.passives || [])].map(String); for (const id of allSkillIds) { const s = id.toLowerCase(); if (s.includes('burn')) tags.add('burn'); if (s.includes('poison')) tags.add('poison'); if (s.includes('sleep')) tags.add('sleep'); if (s.includes('stun')) tags.add('stun'); if (s.includes('blood')) tags.add('blood_mechanic'); if (s.includes('token') || s.includes('minion')) tags.add('token_generation'); if (s.includes('buff')) tags.add('buff'); if (s.includes('heal')) tags.add('heal'); if (s.includes('guard')) tags.add('guard'); } if (Array.isArray(raw.summonableMonsters) && raw.summonableMonsters.length) { tags.add('summoner'); tags.add('token_generation'); } if (refs.leaderBuff || raw.leaderBuff) tags.add('leader_skill'); if (refs.leaderBuffCondition || raw.leaderBuffCondition) tags.add(`leader_condition_${String(refs.leaderBuffCondition || raw.leaderBuffCondition).toLowerCase()}`); if (Array.isArray(entry?.derivedTags)) for (const t of entry.derivedTags) tags.add(normalizeElementTag(t)); return Array.from(tags).filter(Boolean); }

  function normalizeEntryForOldSite(entry, category, localizationGroups = {}, characterImageMap = null) { const sourceId = String(entry?.internal?.sourceId || entry?.name || entry?.id || '').trim(); const raw = entry?.raw || {}; const family = getFamily(entry, sourceId); const loc = localizationForEntry(sourceId, family, category, localizationGroups) || {}; const id = entry?.id || sourceId.toLowerCase(); const element = normalizeElementValue(entry?.element || raw.element); const stats = entry?.stats || {}; const resolved = entry?.resolved || {}; const activeSkills = []; const passiveSkills = []; if (resolved.activeSkills && typeof resolved.activeSkills === 'object') for (const [skillId, detail] of Object.entries(resolved.activeSkills)) { const locSkill = detail?.localization || {}; activeSkills.push({ id: skillId, name: locSkill.name || skillId, description: locSkill.description || '' }); } else if (Array.isArray(entry?.refs?.activeSkills)) for (const skillId of entry.refs.activeSkills) activeSkills.push({ id: skillId, name: skillId, description: '' }); if (resolved.passives && typeof resolved.passives === 'object') for (const [skillId, detail] of Object.entries(resolved.passives)) { const locSkill = detail?.localization || {}; passiveSkills.push({ id: skillId, name: locSkill.name || skillId, description: locSkill.description || '' }); } else if (Array.isArray(entry?.refs?.passives)) for (const skillId of entry.refs.passives) passiveSkills.push({ id: skillId, name: skillId, description: '' }); const variants = buildImageVariants(entry, category, sourceId, characterImageMap); const localizedName = loc.name || entry?.name || titleFromInternalId(sourceId); const localizedTitle = loc.title || loc.secondName || entry?.title || ''; const localizedDescription = loc.description || entry?.description || entry?.effect || entry?.profile || entry?.raw?.profile || ''; const atk = stats.atk ?? entry?.atk ?? raw.baseAttack ?? raw.flatAttack ?? raw.attack ?? ''; const hp = stats.hp ?? entry?.hp ?? raw.baseMaxHp ?? raw.flatMaxHp ?? raw.hp ?? ''; const spd = stats.spd ?? entry?.spd ?? raw.speed ?? raw.flatSpeed ?? ''; const resolvedOrder = entryOrder(entry); const out = { id, sourceId, family, name: localizedName, title: localizedTitle, subtitle: localizedTitle, description: localizedDescription, flavorText: localizedDescription, type: category, category, element, image: variants[0]?.url || entry?.image || '', stats: { atk, hp, spd, cost: stats.cost ?? entry?.cost ?? raw.cost ?? '' }, atk, hp, spd, cost: stats.cost ?? entry?.cost ?? raw.cost ?? '', rarity: category === 'weapons' ? weaponRarity(raw, entry) : (entry?.rarity || inferRarity(raw, entry)), stars: entry?.stars ?? raw.stars ?? raw.accessoryStars, evolvedStars: entry?.evolvedStars ?? raw.evolvedStars, weaponType: entry?.weaponType || raw.weaponPref, fileHandleOrder: resolvedOrder, sourceOrder: resolvedOrder, visualOrder: resolvedOrder, order: resolvedOrder, activeSkills, passiveSkills: passiveSkills.map(p => p.name || p.id), passiveSkillDetails: passiveSkills, leaderSkill: entry?.leaderSkill || { internalId: entry?.refs?.leaderBuff || raw.leaderBuff || '', condition: entry?.refs?.leaderBuffCondition || raw.leaderBuffCondition || '' }, raw, refs: entry?.refs || {}, internal: entry?.internal || {}, localization: loc, _entryBased: true }; out._testLike = entry?._testLike === true; out.imageVariants = variants; out.imagesLarge = variants.map(v => v.url); out.derivedTags = deriveTags({ ...entry, derivedTags: entry?.derivedTags }, category); out.tags = out.derivedTags; return out; }

  function formRuntimeData(form, rarity, family, familyState) { const state = familyState?.state || stateNameForForm(form); const passives = Array.isArray(form.passiveSkillDetails) ? form.passiveSkillDetails : []; const visiblePassives = state === 'base' && passives.length > 4 ? passives.slice(0, Math.max(0, passives.length - 4)) : passives; const imageSourceId = familyState?.imageSourceId || familyState?.sourceId || imageSourceForState(family, state); return { sourceId: form.sourceId, dataSourceId: familyState?.dataSourceId || form.sourceId, imageSourceId, state, stars: familyState?.stars ?? starsForState(form), rarity, image: familyState?.url || familyState?.image || characterImageUrl(imageSourceId), title: form.title || familyState?.title || '', description: familyState?.description || form.description || '', stats: form.stats, activeSkills: form.activeSkills || [], passiveSkillDetails: visiblePassives, passiveSkills: visiblePassives.map(p => p.name || p.id), allPassiveSkillDetails: passives, allPassiveSkills: passives.map(p => p.name || p.id), raw: form.raw, refs: form.refs, tags: form.tags || form.derivedTags || [], fileHandleOrder: form.fileHandleOrder, sourceOrder: form.sourceOrder, visualOrder: form.visualOrder, order: form.order }; }

  function addUniqueVariant(target, seenVariantKeys, variant) {
    if (!variant) return;
    const sourceId = String(variant.sourceId || variant.imageSourceId || variant.dataSourceId || '').trim();
    const dataSourceId = String(variant.dataSourceId || variant.sourceId || '').trim();
    const state = String(variant.state || '').trim();
    const url = variant.url || variant.image || (sourceId ? characterImageUrl(sourceId) : '');
    // State identity is independent from its image URL. The explicit image map
    // is added first, so a stale family/raw URL must not create a second bubble
    // for the same state or override the audited image choice.
    const key = `${state}|${sourceId}|${dataSourceId}`;
    if (seenVariantKeys.has(key)) return;
    const stored = {
      state: state || 'base',
      url,
      image: url,
      stars: variant.stars,
      sourceId: sourceId || dataSourceId,
      dataSourceId: dataSourceId || sourceId,
      imageSourceId: variant.imageSourceId || sourceId || dataSourceId,
      title: variant.title || '',
      description: variant.description || ''
    };
    target.push(stored);
    // Match the previous lookup against stored values, including their fallbacks.
    seenVariantKeys.add(`${stored.state || ''}|${stored.sourceId || stored.imageSourceId || ''}|${stored.dataSourceId || stored.sourceId || ''}`);
  }

  function rawFormVariant(form) {
    const state = stateNameForForm(form);
    const sourceId = form.sourceId || form.internal?.sourceId;
    return {
      state,
      sourceId,
      dataSourceId: sourceId,
      imageSourceId: sourceId,
      url: form.image || characterImageUrl(sourceId),
      stars: starsForState(form),
      title: form.title || '',
      description: form.description || ''
    };
  }

  async function mergeCharacterForms(rows) { const familiesMap = new Map(); const imageMap = await window.OptimizerRawLab.overrideArt(await getCharacterImageMap()); const groups = new Map(); for (const row of rows || []) { const key = row.family || stripFormSuffix(row.sourceId) || row.id; if (!groups.has(key)) groups.set(key, []); groups.get(key).push(row); } const merged = []; for (const [family, forms] of groups.entries()) { forms.sort((a,b) => formRank(a) - formRank(b) || String(a.sourceId).localeCompare(String(b.sourceId))); const familyRuntime = familiesMap.get(family); const imageRuntime = imageMap?.[family]; const best = forms[forms.length - 1] || forms[0]; const familyOrder = maxEntryOrder(forms) || entryOrder(best); const rarity = imageRuntime?.rarity || familyRuntime?.rarity || inferRarity(best.raw || {}, best); const mapStates = Array.isArray(imageRuntime?.states) ? imageRuntime.states : null; const familyStates = Array.isArray(familyRuntime?.states) ? familyRuntime.states : null; const variants = [];
      // Overrides/maps are hints, not authorities. Always merge raw discovered forms
      // after map/family states so stale override files cannot hide newly added units.
      const seenVariantKeys = new Set();
      if (mapStates?.length) for (const s of mapStates) if (forms.some(f=>f.sourceId===(s.dataSourceId||s.sourceId))) addUniqueVariant(variants, seenVariantKeys, s);
      if (familyStates?.length) for (const s of familyStates) addUniqueVariant(variants, seenVariantKeys, s);
      for (const f of forms) { const v = rawFormVariant(f, rarity); if (!mapStates?.some(s=>s.sourceId===f.sourceId||s.dataSourceId===f.sourceId)) v.url=window.OptimizerRawLab.placeholder; addUniqueVariant(variants, seenVariantKeys, v); }
      if (!variants.length) for (const s of buildImageVariantsFromFamily(family, rarity)) addUniqueVariant(variants, seenVariantKeys, s);
      const formsBySource = new Map(forms.map(f => [String(f.sourceId), f])); const formsByRank = new Map(forms.map(f => [formRank(f), f])); const nearestForm = (state) => formsBySource.get(String(state?.dataSourceId || '')) || formsBySource.get(String(state?.sourceId || '')) || formsByRank.get(Number(String(state?.sourceId || '').match(/(\d+)$/)?.[1] || 0)) || best; const runtimeForms = variants.length ? variants.map(s => formRuntimeData(nearestForm(s), rarity, family, s)) : forms.map(f => formRuntimeData(f, rarity, family, null)); const finalForm = runtimeForms[runtimeForms.length - 1] || runtimeForms[0]; const firstTitle = forms.map(f=>f.title).find(Boolean) || best.title || ''; const firstDescription = runtimeForms.map(f => f.description).find(Boolean) || best.description || ''; const allTags = Array.from(new Set(forms.flatMap(f => f.tags || f.derivedTags || []))); merged.push({ ...best, id: family, sourceId: family, family, rarity, name: best.name || titleFromInternalId(family), title: firstTitle, subtitle: firstTitle, description: finalForm?.description || firstDescription, image: variants[0]?.url || best.image, imageVariants: variants, imagesLarge: variants.map(v => v.url), forms: runtimeForms, formSourceIds: forms.map(f => f.sourceId), tags: allTags, derivedTags: allTags, stats: finalForm?.stats || best.stats, activeSkills: finalForm?.activeSkills || best.activeSkills, passiveSkillDetails: finalForm?.passiveSkillDetails || best.passiveSkillDetails, passiveSkills: finalForm?.passiveSkills || best.passiveSkills, fileHandleOrder: familyOrder, sourceOrder: familyOrder, visualOrder: familyOrder, order: familyOrder, statsByForm: runtimeForms.map(f => ({ sourceId: f.sourceId, dataSourceId: f.dataSourceId, imageSourceId: f.imageSourceId, state: f.state, stars: f.stars, rarity: f.rarity, stats: f.stats, order: f.order })), skillsByForm: runtimeForms.map(f => ({ sourceId: f.sourceId, dataSourceId: f.dataSourceId, imageSourceId: f.imageSourceId, state: f.state, activeSkills: f.activeSkills, passiveSkillDetails: f.passiveSkillDetails, order: f.order })), descriptionByForm: runtimeForms.map(f => ({ sourceId: f.sourceId, dataSourceId: f.dataSourceId, imageSourceId: f.imageSourceId, state: f.state, title: f.title, description: f.description, order: f.order })) }); } return merged; }

  async function loadRawEntryCategory(category, optional = false) { if(category==='characters') return window.OptimizerRawLab.load(); const bundled = await getCategoryBundle(category); if (Array.isArray(bundled)) return bundled; const index = await fetchJson(versionedUrl(`${ENTRY_BASE}/${category}/index.json`), optional, BUNDLE_CACHE_MODE); if (!index || !Array.isArray(index.entries)) return []; const loaded = await mapLimit(index.entries, CONCURRENCY, async (row) => { const file = String(row.file || '').replace(/^\.\//, ''); if (!file) return null; try { const entry = await fetchJson(versionedUrl(`${ENTRY_BASE}/${category}/${file}`), false, DEFAULT_CACHE_MODE); const sourceId = String(row?.sourceId || row?.internal?.sourceId || '').trim(); const rowOrder = numericValue(row?.fileHandleOrder) || numericValue(row?.sourceOrder) || numericValue(row?.order) || numericValue(row?.visualOrder) || handleFromFile(row?.file); if (entry) { if (sourceId && !entry?.internal?.sourceId) entry.internal = { ...(entry.internal || {}), sourceId, family: entry?.internal?.family || stripFormSuffix(sourceId) }; if (rowOrder) { entry.fileHandleOrder = entry.fileHandleOrder || rowOrder; entry.sourceOrder = entry.sourceOrder || rowOrder; entry.visualOrder = entry.visualOrder || rowOrder; entry.order = entry.order || rowOrder; entry._bundleSourceFile = entry._bundleSourceFile || file; } } return entry; } catch (err) { console.warn('[EvertaleData] Skipping broken entry:', category, file, err); return null; } }); return loaded.filter(Boolean); }
  async function loadEntryCategory(category, optional = false) { const rawRows = await loadRawEntryCategory(category, optional); if (!rawRows.length) return []; const [localizationGroups, characterImageMap] = await Promise.all([USE_GLOBAL_LOCALIZATION ? getLocalizationGroupsMap() : Promise.resolve({}), category === 'characters' ? getCharacterImageMap() : Promise.resolve(null)]); let out = rawRows.map(entry => normalizeEntryForOldSite(entry, category, localizationGroups, characterImageMap)).filter(Boolean); if (category === 'characters') out = (await mergeCharacterForms(out)).sort((a,b)=>(entryOrder(b)||0)-(entryOrder(a)||0)); return out; }
  async function loadAllEntries() { const [characters, weapons, accessories, bosses] = await Promise.all([loadEntryCategory('characters', false), loadEntryCategory('weapons', true), loadEntryCategory('accessories', true), loadEntryCategory('bosses', true)]); return { characters, weapons, accessories, bosses }; }

  async function loadCharactersMerged() {
    const entries = await loadEntryCategory('characters', false);
    if (!entries.length) {
      throw new Error('Live APK character dataset is empty. Check apkfiles/entries/bundles/catalog.bundle.json or apkfiles/entries/characters/families/index.json.');
    }
    return entries;
  }
  window.EvertaleData = { fetchJson, toArray, normalizeElementValue, normalizeElementTag, loadCharactersMerged, loadEntryCategory, loadAllEntries, getCategoryBundleStatus, getCharacterFamiliesMap, getCharacterImageMap };
})();
