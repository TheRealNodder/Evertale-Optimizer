import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const json = value => JSON.parse(JSON.stringify(value));
const parse = file => JSON.parse(read(file).replace(/^\uFEFF/, ''));
const modules = ['policy', 'curated-synergy', 'local-meta', 'evidence', 'skill-model',
  'resource-reasoner', 'feature-model', 'team-evaluator', 'explanations', 'story-search',
  'platoon-generator', 'platoon-allocator', 'engine', 'controller'];
const load = (context, names) => {
  for (const name of names) vm.runInContext(read('optimizer-v6/optimizer-v6-' + name + '.js'), context);
};
const unit = family => ({id: family, sourceId: family, family, name: family, element: 'Fire',
  stats: {atk: 1000, hp: 5000, spd: 100, cost: 20}});
const units = Array.from({length: 10}, (_, i) => unit('Family' + String.fromCharCode(65 + i)));
const bundle = {entries: units.map((row, i) => ({family:row.family, name:row.name, order:i+1}))};
const link = (a, b, changes = {}) => ({families: [a,b].sort(), kind:'synergy',
  note:'Synthetic pairing for verification.', status:'mechanically-checked', sources:['https://example.org/study'], ...changes});
const input = links => ({schemaVersion:1, updated:'2026-12-02', links});
const context = vm.createContext({console, URL, structuredClone});
context.window = context;
context.OptimizerRuntime = {contracts:{optimizerFoundationReady:true}, chunks:{featureEvidence:{}, skillProfiles:{}, leaderProfiles:{}}};
load(context, modules);
const V6 = context.OptimizerV6;
const C = V6.curatedSynergy;

test('the curated list validates against the real catalog and rejects malformed rows', () => {
  const live = parse('data/character_synergy.json');
  const catalog = parse('apkfiles/entries/bundles/character_families.bundle.json');
  assert.equal(C.validateList(live, catalog)?.length, live.links.length);
  const good = link('FamilyA','FamilyB');
  assert.equal(C.validateList(input([good]), bundle).length, 1);
  const bad = [
    [good, good],
    [link('FamilyA','FamilyA')],
    [link('FamilyA','AbsentFamily')],
    [link('FamilyA','FamilyB',{families:['FamilyB','FamilyA']})],
    [link('FamilyA','FamilyB',{sources:['javascript:alert(0)']})],
    [link('FamilyA','FamilyB',{sources:['https://foo:bar@example.org/']})],
    [link('FamilyA','FamilyB',{status:'invented'})]
  ];
  for (const links of bad) assert.equal(C.validateList(input(links), bundle), null);
});

test('curated ranking has a 0.50 cap and ignores unverified, conditional, partial and invalid teams', () => {
  const data = C.validateList(input([
    link('FamilyA','FamilyB'), link('FamilyA','FamilyC'), link('FamilyA','FamilyD'),
    link('FamilyA','FamilyE',{status:'source-supported'}),
    link('FamilyA','FamilyF',{conditions:'Only after the first turn.'})
  ]), bundle);
  const finalist = {ordered:units.slice(0,8), evaluation:{valid:true, score:70, relaxations:[]}};
  const options = {buildScope:'story', curatedSynergy:{enabled:true,links:data}};
  assert.equal(C.match(finalist.ordered, options.curatedSynergy).length, 5);
  assert.equal(C.adjustment(finalist, options), 0.50);
  assert.equal(C.adjustment(finalist, options, data.slice(-2)), 0);
  assert.equal(C.adjustment(finalist, {...options, buildScope:'platoons'}), 0);
  assert.equal(C.adjustment(finalist, {...options, curatedSynergy:{...options.curatedSynergy,enabled:false}}), 0);
  assert.equal(C.adjustment({...finalist, evaluation:{valid:false, score:100}}, options), 0);
  assert.equal(C.adjustment({...finalist, ordered:units.slice(0,7)}, options), 0);
  assert.equal(C.adjustment({...finalist, ordered:[...units.slice(0,7),units[0]]}, options), 0);
  assert.equal(C.adjustment({...finalist, evaluation:{...finalist.evaluation,relaxations:[{}]}}, options), 0);
  assert.ok(Math.abs(C.adjustment({...finalist,evaluation:{valid:true,score:99.8}},options) - 0.2) < 1e-9);
});

test('Story finalist choice uses the bounded adjustment and resolves ties to baseline order', () => {
  const links=C.validateList(input([link('FamilyA','FamilyJ')]),bundle);
  const normal={ordered:units.slice(0,8),evaluation:{valid:true,score:72}};
  const close={ordered:[...units.slice(0,7),units[9]],evaluation:{valid:true,score:71.9}};
  const options={buildScope:'story',curatedSynergy:{enabled:true,links}};
  assert.equal(C.pickFinalist([normal,close],options),close);
  assert.equal(C.pickFinalist([normal,{...close,evaluation:{valid:true,score:71.75}}],options),normal);
  assert.equal(C.pickFinalist([normal,{...close,evaluation:{valid:false,score:90}}],options),normal);
  assert.equal(C.pickFinalist([normal,close],{...options,buildScope:'platoons'}),normal);
});

test('winning-plan ranking keeps the underlying tournament and identical worker/page output', () => {
  const options = {buildScope:'story', presetMode:'hard', presetTag:'hybrid',
    searchIntelligence:'probe', beamWidth:40, candidateCap:10, placementFinalists:30, placementCombinations:2};
  const baseline = V6.engine.run(units,options);
  assert.equal(baseline.diagnostics.v6Failed, undefined);
  const selected = [...baseline.story.main,...baseline.story.back];
  const missing = units.find(unit => !selected.includes(unit.id)).family;
  const links=C.validateList(input([link(selected[0],missing)]),bundle);
  const enabled={...options,curatedSynergy:{enabled:true,revision:'fixture',links}};
  const ranked=V6.engine.run(units,enabled);
  assert.equal(ranked.plan,baseline.plan);
  assert.equal(ranked.format,baseline.format);
  assert.equal(ranked.diagnostics.selectedElement,baseline.diagnostics.selectedElement);
  assert.deepEqual(json(ranked.alternatives),json(baseline.alternatives));
  assert.ok([...ranked.story.main,...ranked.story.back].includes(missing), 'Pairing should change the close Story finalist');
  assert.equal(ranked.explanation.curatedRankingAdjustment,0.25);
  assert.equal(ranked.explanation.curatedPairings.length,1);
  assert.equal(V6.engine.run(units,{...enabled,curatedSynergy:{enabled:false,links}}).story.main.join('|'),baseline.story.main.join('|'));
  assert.notEqual(V6.controller.cacheKey(units,enabled),V6.controller.cacheKey(units,{...enabled,curatedSynergy:{...enabled.curatedSynergy,revision:'changed'}}));

  const messages=[];
  const worker=vm.createContext({console,URL,postMessage:message=>messages.push(message)});
  worker.self=worker;
  worker.importScripts=(...paths)=>paths.forEach(url=>vm.runInContext(read('optimizer-v6/'+url.slice(2).split('?')[0]),worker));
  vm.runInContext(read('optimizer-v6/optimizer-v6-worker.js'),worker);
  worker.onmessage({data:{type:'run',jobId:'fixture',units:V6.engine.prepare(units,enabled),options:enabled}});
  const result=messages.find(message=>message.type==='complete')?.result;
  assert.ok(result);
  assert.deepEqual(json(result.story),json(ranked.story));
  assert.equal(result.plan,ranked.plan);
  assert.equal(result.score,ranked.score);
  assert.deepEqual(json(result.explanation.curatedPairings),json(ranked.explanation.curatedPairings));
});

test('browser metadata uses only local inputs, preserves the local prior, and disables invalid curated data', async () => {
  const validInput = input([link('FamilyA','FamilyB')]);
  const nodes = new Map(), fetches = [];
  const storage=new Map([
    ['evertale_optimizer_use_advisory_meta_v1','true'],
    ['evertale_optimizer_public_research_v2',JSON.stringify({scoresByIdentity:{bad:100}})],
    ['evertale_optimizer_use_curated_story_pairs_v1','true']
  ]);
  const doc={getElementById:id=>{
    if (!nodes.has(id)) nodes.set(id,{addEventListener(){}, checked:false, disabled:true, textContent:''});
    return nodes.get(id);
  }};
  let payload=validInput;
  function page() {
    const c=vm.createContext({console,URL,TextEncoder,crypto:webcrypto,document:doc,
      localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)},
      CustomEvent:class{},dispatchEvent(){},
      fetch:async(url)=>{
        fetches.push(url);
        if (url==='./data/character_synergy.json') return {ok:true,text:async()=>JSON.stringify(payload)};
        if (url.startsWith('./apkfiles/entries/bundles/character_families.bundle.json?v=')) return {ok:true,json:async()=>bundle};
        throw new Error('Unexpected request ' + url);
      }
    });
    c.window=c;
    load(c,['policy','local-meta','curated-synergy']);
    vm.runInContext(read('optimizer-strategy-research.js'),c);
    return c;
  }
  const active=page();
  await active.OptimizerCuratedSynergy.ready;
  const options=active.OptimizerMetaAdvisory.getEngineOptions();
  assert.equal(options.enabled,true);
  assert.equal(options.source,'generated-release-order');
  assert.equal(Object.hasOwn(options.scoresByIdentity,'bad'),false);
  assert.equal(active.OptimizerCuratedSynergy.getEngineOptions().enabled,true);
  assert.match(active.OptimizerCuratedSynergy.getEngineOptions().revision,/^[0-9a-f]{64}$/);
  assert.equal(fetches.length,2);
  assert.equal(fetches.filter(url=>url.startsWith('./apkfiles/')).length,1);
  payload=input([link('FamilyA','Unknown')]);
  const inactive=page();
  await inactive.OptimizerCuratedSynergy.ready;
  assert.equal(inactive.OptimizerCuratedSynergy.getEngineOptions(),null);
  assert.equal(nodes.get('useCuratedStoryPairs').disabled,true);
  assert.equal(inactive.OptimizerMetaAdvisory.getEngineOptions().enabled,true);
});
