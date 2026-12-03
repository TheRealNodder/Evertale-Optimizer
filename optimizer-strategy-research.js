(function (global, document) {
  'use strict';

  const SNAPSHOT_KEY = 'evertale_optimizer_local_meta_snapshot_v1';
  const LOCAL_ENABLED_KEY = 'evertale_optimizer_use_advisory_meta_v1';
  const CURATED_ENABLED_KEY = 'evertale_optimizer_use_curated_story_pairs_v1';
  const refreshButton = document.getElementById('refreshLatestUnitCache');
  const localToggle = document.getElementById('useAdvisoryMetaPrior');
  const localStatus = document.getElementById('localMetaStatus');
  const curatedToggle = document.getElementById('useCuratedStoryPairs');
  const curatedStatus = document.getElementById('curatedPairStatus');
  if (!refreshButton || !localToggle || !localStatus || !curatedToggle || !curatedStatus) return;

  const config = global.EVERTALE_LIVE_CONFIG || {};
  const dataVersion = String(config.dataVersion || config.version || 'live');
  const context = {dataVersion};
  let snapshot = null;
  let curated = null;
  let bundleRequest = null;

  function readStorage(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function saveStorage(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function localModel() {
    return global.OptimizerV6?.localMeta;
  }

  function localAvailable() {
    return localModel()?.validateSnapshot(snapshot, context).valid === true;
  }

  function renderLocalStatus(message) {
    const valid = localAvailable();
    localToggle.disabled = !valid;
    if (!valid) localToggle.checked = false;
    if (message) localStatus.textContent = message;
    else if (!valid) localStatus.textContent = 'Latest-unit cache is unavailable.';
    else {
      const mode = localToggle.checked ? 'enabled' : 'available';
      localStatus.textContent = 'Local newer-unit prior ' + mode + ': ' +
        snapshot.latest.length + ' recent families from the generated release order.';
    }
  }

  function publishLocalSnapshot() {
    global.__optimizerLocalMetaSnapshot = snapshot;
    global.dispatchEvent(new CustomEvent('optimizer-meta-advisory-updated', {detail:{
      localAvailable: localAvailable(), localEnabled: localToggle.checked, dataVersion
    }}));
  }

  function familyBundle() {
    if (!bundleRequest) {
      const base = String(config.bundlesBase || './apkfiles/entries/bundles').replace(/\/$/, '');
      bundleRequest = fetch(base + '/character_families.bundle.json?v=' + encodeURIComponent(dataVersion))
        .then(response => {
          if (!response.ok) throw new Error('Latest-unit bundle request failed');
          return response.json();
        }).finally(() => { bundleRequest = null; });
    }
    return bundleRequest;
  }

  async function refreshLocalSnapshot({quiet = false} = {}) {
    const model = localModel();
    if (!model) throw new Error('V6 local-meta model is unavailable');
    if (!quiet) renderLocalStatus('Refreshing the generated latest-unit cache…');
    const bundle = await familyBundle();
    const next = model.buildSnapshot(bundle, {dataVersion, cachedAt: Date.now()});
    if (!model.validateSnapshot(next, context).valid) throw new Error('Generated latest-unit cache failed validation');
    snapshot = next;
    saveStorage(SNAPSHOT_KEY, JSON.stringify(snapshot));
    localToggle.checked = readStorage(LOCAL_ENABLED_KEY) === 'true';
    publishLocalSnapshot();
    renderLocalStatus();
    return snapshot;
  }

  async function loadCurated() {
    const model = global.OptimizerV6?.curatedSynergy;
    if (!model) throw new Error('Curated pairings module is unavailable');
    const [response, bundle] = await Promise.all([
      fetch('./data/character_synergy.json', {cache: 'no-cache'}),
      familyBundle()
    ]);
    if (!response.ok) throw new Error('Curated pair list is unavailable');
    const source = await response.text();
    if (source.length > 512 * 1024) throw new Error('Curated pair list exceeds its size limit');
    const links = model.validateList(JSON.parse(source), bundle);
    if (!links) throw new Error('Curated pair list failed validation');
    const bytes = new TextEncoder().encode(JSON.stringify(links));
    const hash = await global.crypto.subtle.digest('SHA-256', bytes);
    const revision = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    const eligible = links.filter(model.rankingEligible).length;
    const conflicts = links.filter(link => link.kind === 'avoid').length;
    const pairings = links.length - conflicts;
    curated = {links, revision};
    curatedToggle.disabled = eligible === 0;
    curatedToggle.checked = eligible > 0 && readStorage(CURATED_ENABLED_KEY) === 'true';
    curatedStatus.textContent = links.length
      ? pairings + ' curated ' + (pairings === 1 ? 'pairing' : 'pairings') + ', ' +
        conflicts + ' conflict ' + (conflicts === 1 ? 'warning' : 'warnings') + '. ' +
        eligible + ' eligible for optional Story ranking.'
      : 'No curated pairings have been added yet.';
  }

  async function boot() {
    try { await global.OptimizerV6Loader?.ready; } catch {}
    try { snapshot = JSON.parse(readStorage(SNAPSHOT_KEY)); } catch {}
    localToggle.checked = localAvailable() && readStorage(LOCAL_ENABLED_KEY) === 'true';
    publishLocalSnapshot();
    renderLocalStatus();
    const pending = [loadCurated().catch(() => {
      curated = null;
      curatedToggle.checked = false;
      curatedToggle.disabled = true;
      curatedStatus.textContent = 'Curated pairings are unavailable.';
    })];
    if (!localAvailable()) pending.push(refreshLocalSnapshot({quiet:true}).catch(() => renderLocalStatus()));
    await Promise.all(pending);
  }

  global.OptimizerMetaAdvisory = {
    getSnapshot: () => snapshot,
    isAvailable: localAvailable,
    isEnabled: () => localToggle.checked && localAvailable(),
    getEngineOptions: () => localModel()?.engineOptions(snapshot, localToggle.checked, context) ||
      {enabled:false, schemaVersion:1, dataVersion, source:'generated-release-order'},
    refresh: refreshLocalSnapshot
  };
  global.OptimizerCuratedSynergy = {
    getEngineOptions: () => curated && {...curated, enabled: curatedToggle.checked && !curatedToggle.disabled},
    ready: null
  };

  localToggle.addEventListener('change', () => {
    if (localToggle.disabled) return;
    saveStorage(LOCAL_ENABLED_KEY, String(localToggle.checked));
    publishLocalSnapshot();
    renderLocalStatus();
  });
  curatedToggle.addEventListener('change', () => {
    if (!curatedToggle.disabled) saveStorage(CURATED_ENABLED_KEY, String(curatedToggle.checked));
  });
  refreshButton.addEventListener('click', async () => {
    refreshButton.disabled = true;
    try { await refreshLocalSnapshot(); }
    catch { renderLocalStatus('Could not refresh the latest-unit cache.'); }
    finally { refreshButton.disabled = false; }
  });
  global.OptimizerCuratedSynergy.ready = boot();
})(window, document);
