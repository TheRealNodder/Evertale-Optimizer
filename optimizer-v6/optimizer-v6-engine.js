(function(g){
  'use strict';

  const root=g.OptimizerV6=g.OptimizerV6||{};
  const P=root.policy,F=root.featureModel,S=root.storySearch,X=root.explanations;
  if(!P||!F||!S||!X)return;

  const rows=value=>Array.isArray(value)?value:[];
  const uid=unit=>P.txt(unit?.id||unit?.sourceId||unit?.family||unit?.name);
  const unitIds=unit=>[unit?.id,unit?.sourceId,unit?.family,unit?.internal?.sourceId].map(P.txt).filter(Boolean);

  function lockedPlatoonIds(options){
    const layouts=rows(options?.currentLayout?.platoons),locks=rows(options?.slotLocks?.platoons),ids=[];
    layouts.forEach((layout,rowIndex)=>rows(layout).forEach((id,slotIndex)=>{if(locks?.[rowIndex]?.[slotIndex]&&P.txt(id))ids.push(P.txt(id));}));
    return ids;
  }

  function storyEligible(prepared,options={}){
    const reservedIds=lockedPlatoonIds(options);if(!reservedIds.length)return rows(prepared);
    const index=new Map();for(const unit of rows(prepared))for(const id of unitIds(unit))if(!index.has(id))index.set(id,unit);
    const reserved=[];for(const id of reservedIds){const unit=index.get(id);if(!unit)throw new Error(`Locked platoon unit is invalid or unowned: ${id}`);if(!reserved.includes(unit))reserved.push(unit);}
    const storyLocked=S.lockedSlots(options).map(slot=>index.get(slot.id)).filter(Boolean);
    if(storyLocked.some(unit=>reserved.some(other=>P.identityConflicts(unit,other))))throw new Error('A unit cannot be locked in both Story and platoons');
    return rows(prepared).filter(unit=>!reserved.some(other=>P.identityConflicts(unit,other)));
  }

  function selectedMode(options){
    const value=options?.format||options?.doctrineOverrides?.monoVsRainbow?.selectionMode||'auto';
    if(value==='mono')return'force_mono';if(value==='rainbow')return'force_rainbow';return value;
  }

  function selectedPlan(options,prepared){
    const raw=options?.plan||options?.presetTag||'',explicit=P.normalizeArchetype(raw);
    if(explicit&&explicit!=='auto'&&explicit!=='none')return explicit;
    const primary=P.requestedArchetypes(options)[0];if(primary)return primary;
    return evidencePrimaryPlan(prepared);
  }

  function evidencePrimaryPlan(prepared){
    const units=rows(prepared),paired=new Set(P.pairedPlans),selfContained=new Set(P.selfContainedPlans);
    const topSum=values=>values.filter(value=>value>0).sort((a,b)=>b-a).slice(0,P.story.total).reduce((sum,value)=>sum+value,0);
    let best='hybrid',bestScore=0;
    for(const plan of P.plans.filter(plan=>plan!=='hybrid')){
      let score=0;
      if(paired.has(plan)){
        const setup=topSum(units.map(unit=>F.mechanical(unit?.__v6?.evidence,plan,'setup')));
        const payoff=topSum(units.map(unit=>F.mechanical(unit?.__v6?.evidence,plan,'payoff')));
        const contributors=units.filter(unit=>F.mechanical(unit?.__v6?.evidence,plan,'setup')||F.mechanical(unit?.__v6?.evidence,plan,'payoff')).length;
        score=Math.min(setup,payoff)*2+(setup+payoff)*.35+contributors*.08;
      }else if(P.payoffOnlyPlans.includes(plan)){
        score=topSum(units.map(unit=>F.mechanical(unit?.__v6?.evidence,plan,'payoff')))*1.4;
      }else if(selfContained.has(plan)){
        score=topSum(units.map(unit=>F.mechanical(unit?.__v6?.evidence,plan,'setup')))*1.4;
      }else{
        score=topSum(units.map(unit=>F.archetypeSignal(unit,plan).score))*1.25;
      }
      if(score>bestScore){best=plan;bestScore=score;}
    }
    return bestScore>0?best:'hybrid';
  }

  function prepare(units,options={}){
    if(options.preparedV6===true&&rows(units).every(unit=>unit?.__v6))return rows(units);
    if(g.OptimizerRuntime?.contracts?.optimizerFoundationReady!==true)throw new Error('Optimizer V6 runtime foundation is not ready');
    if(!g.OptimizerRuntime?.chunks?.featureEvidence)throw new Error('Optimizer V6 feature-evidence chunk is missing');
    if(!g.OptimizerRuntime?.chunks?.skillProfiles)throw new Error('Optimizer V6 structured skill-profile chunk is missing');
    const source=rows(units),shared=g.OptimizerV5Lab?.shared;let profileState=null;
    try{profileState=g.EvertaleRosterProfiles?.loadState?.()||null;}catch{}
    const orders=source.map(unit=>Number(shared?.metaOrder?.(unit))||0).filter(value=>value>0),minimum=orders.length?Math.min(...orders):0,maximum=orders.length?Math.max(...orders):0,span=Math.max(1,maximum-minimum);
    const prepared=source.map(unit=>{
      let estimated=unit?.stats||{};try{estimated=g.EvertaleRosterProfiles?.estimateUnitStats?.(unit,undefined,profileState)||estimated;}catch{}
      const order=Number(shared?.metaOrder?.(unit))||0;
      return{...unit,__v5:{...(unit?.__v5||{}),identity:P.identity(unit),stats:{atk:Number(estimated?.atk)||0,hp:Number(estimated?.hp)||0,spd:Number(estimated?.spd)||0,cost:Math.max(1,Number(estimated?.cost)||1),power:Number(estimated?.power||estimated?.unitPower)||0},meta:{order,newer:order>0?(order-minimum)/span:0}}};
    });
    return F.attach(prepared,options);
  }

  function candidateRecord(kind,plan,result){
    const best=result?.best;if(!best)return null;
    const diagnostics=result?.diagnostics?.planContract||result?.diagnostics?.archetypeContract?result.diagnostics:best?.searchDiagnostics||result?.diagnostics||{},relaxationRank=Number(diagnostics?.planContract?.relaxed===true)+Number(diagnostics?.archetypeContract?.primary?.relaxed===true);
    return{kind,format:kind==='mono'?'mono':kind==='rainbow'?'rainbow':'hybrid',plan,element:best.element||best.evaluation?.element?.elements&&Object.keys(best.evaluation.element.elements)[0]||'',score:best.evaluation.score,relaxationRank,best,result};
  }

  function candidateOrder(a,b){return a.relaxationRank-b.relaxationRank||b.score-a.score||a.format.localeCompare(b.format)||a.plan.localeCompare(b.plan)||a.element.localeCompare(b.element);}

  function runCandidate(prepared,spec,options){
    if(spec.kind==='mono')return S.bestMono(prepared,{...options,plan:spec.plan});
    if(spec.kind==='rainbow')return S.rainbow(prepared,{...options,plan:spec.plan});
    return S.search(prepared,{...options,plan:spec.plan,format:'auto',strictFormat:false});
  }

  function tournament(prepared,options={}){
    const mode=selectedMode(options),hard=options?.presetMode==='hard',primary=selectedPlan(options,prepared),plans=hard?[primary]:P.plans;
    const requested=P.intelligenceProfile(options),specs=[];
    if(mode==='force_mono')plans.forEach(plan=>specs.push({kind:'mono',plan}));
    else if(mode==='force_rainbow')plans.forEach(plan=>specs.push({kind:'rainbow',plan}));
    else{
      specs.push({kind:primary==='hybrid'?'hybrid':'plan',plan:primary},{kind:'mono',plan:primary},{kind:'rainbow',plan:primary});
      for(const plan of plans)if(plan!==primary)specs.push({kind:plan==='hybrid'?'hybrid':'plan',plan});
    }
    const useProbe=specs.length>1&&requested.level!=='probe';
    const probeLevel=useProbe?'probe':requested.level,refineLimit=useProbe?(hard?(requested.level==='ultra'?2:1):(requested.level==='ultra'?3:requested.level==='deep'?2:1)):0;
    const candidates=[];let completed=0,total=specs.length+refineLimit;
    const emit=(spec,row,stage='format-tournament')=>{
      completed++;
      if(typeof options.onProgress==='function')options.onProgress({
        type:'progress',stage,completed,total,percent:Math.min(100,Math.round(completed/Math.max(1,total)*100)),
        message:`${stage==='format-refinement'?'Refining':'Evaluating'} ${spec.kind} ${spec.plan}`,
        firstValid:candidates.length===1,candidate:row?{format:row.format,plan:row.plan,element:row.element,score:row.score}:null
      });
    };
    for(const spec of specs){
      const result=runCandidate(prepared,spec,{...options,searchIntelligence:probeLevel});
      const row=candidateRecord(spec.kind,spec.plan,result);if(row)candidates.push(row);emit(spec,row);
    }
    let refined=0;
    if(useProbe&&candidates.length){
      candidates.sort(candidateOrder);
      const finalists=candidates.slice(0,refineLimit),tokens=new Set(finalists.map(row=>`${row.kind}|${row.plan}`));
      total=specs.length+finalists.length;
      const replacements=[];
      for(const candidate of finalists){
        const spec={kind:candidate.kind,plan:candidate.plan},refineOptions=candidate.kind==='mono'?{...options,__monoProbeResult:candidate.result}:options,result=runCandidate(prepared,spec,refineOptions),row=candidateRecord(spec.kind,spec.plan,result);
        const improved=row&&candidateOrder(row,candidate)<=0?row:candidate;
        replacements.push(improved);refined++;emit(spec,improved,'format-refinement');
      }
      const retained=candidates.filter(row=>!tokens.has(`${row.kind}|${row.plan}`));
      candidates.splice(0,candidates.length,...retained,...replacements);
    }
    candidates.sort(candidateOrder);
    const distinct=[];for(const candidate of candidates){const ids=new Set(candidate.best.ordered.map(uid));if(distinct.every(other=>other.best.ordered.filter(unit=>ids.has(uid(unit))).length<=6))distinct.push(candidate);if(distinct.length>=6)break;}
    return{
      selected:candidates[0]||null,alternatives:distinct.filter(row=>row!==candidates[0]).slice(0,5),candidates,
      diagnostics:{requestedLevel:requested.level,probeLevel,useProbe,refinedCandidates:refined,completeCandidates:candidates.length}
    };
  }

  function emptyResult(error){return{story:{main:[],back:[]},platoons:[],totalScore:0,engineVersion:'optimizerEngineV6-error-no-fallback',diagnostics:{v6Failed:true,v6Error:P.txt(error?.message||error),usedFallback:false}};}

  function run(units,options={}){
    const started=Date.now();
    try{
      const prepared=prepare(units,options);if(prepared.length<P.story.total)throw new Error(`Insufficient owned roster: ${prepared.length}/${P.story.total}`);
      const storyPool=storyEligible(prepared,options);if(storyPool.length<P.story.total)throw new Error(`Insufficient Story roster after platoon reservations: ${storyPool.length}/${P.story.total}`);
      const contest=tournament(storyPool,options),winner=contest.selected;if(!winner)throw new Error('No legal V6 Story team was found');
      const best = options.buildScope === 'story' ? winner.best.curatedAlternative || winner.best : winner.best;
      const storyScore = best.evaluation.score;
      const story={main:best.story.main.map(uid),back:best.story.back.map(uid)};
      let platoons=[],platoonDiagnostics=null;
      if(options.buildScope!=='story'){
        const storyUnits=best.ordered,remaining=prepared.filter(unit=>!storyUnits.some(selected=>P.identityConflicts(unit,selected)));
        if(typeof options.onProgress==='function')options.onProgress({type:'progress',stage:'platoon-generation',completed:0,total:1,percent:0,message:'Generating platoon rows'});
        const generated=root.platoonGenerator?.generate(remaining,options);if(!generated)throw new Error('Optimizer V6 platoon generator is unavailable');
        if(typeof options.onProgress==='function')options.onProgress({type:'progress',stage:'platoon-allocation',completed:0,total:1,percent:0,message:'Allocating scarce units'});
        const allocation=root.platoonAllocator?.allocate(generated,remaining,options);if(!allocation)throw new Error('Optimizer V6 platoon allocator is unavailable');
        platoons=allocation.platoons;platoonDiagnostics=allocation.diagnostics;
      }
      const diagnostics={
        selectedFormat:winner.format,selectedPlan:winner.plan,selectedElement:winner.element,score:storyScore,
        alternatives:contest.alternatives.map(row=>({format:row.format,plan:row.plan,element:row.element,score:row.score})),
        scoreComponents:best.evaluation.components,penalties:best.evaluation.penalties,leader:best.evaluation.leader,
        elementStrategy:best.evaluation.element,unmetNeeds:best.evaluation.unmetNeeds,
        contributionLedger:best.evaluation.contributionLedger,archetypeContract:best.evaluation.archetypes,
        relaxations:best.evaluation.relaxations,planContract:winner.result.diagnostics?.planContract||winner.best.searchDiagnostics?.planContract||null,
        storySearch:winner.result.diagnostics||winner.best.searchDiagnostics||{},preparedUnits:prepared.length,storyEligibleUnits:storyPool.length,reservedPlatoonUnits:prepared.length-storyPool.length,metaWeighting:best.evaluation.metaWeighting,
        advisoryMeta:options?.advisoryMeta?.enabled?{
          enabled:true,source:options.advisoryMeta.source,dataVersion:options.advisoryMeta.dataVersion,
          confidence:options.advisoryMeta.confidence,maxOrder:options.advisoryMeta.maxOrder
        }:{enabled:false},
        searchIntelligence:P.intelligenceProfile(options),
        searchStrategy:contest.diagnostics,
        platoons:platoonDiagnostics,durationMs:Date.now()-started,usedFallback:false,policyVersion:P.version,selectedEngine:winner.plan
      };
      const curated = root.curatedSynergy;
      const curatedPairings = curated?.match(best.ordered, options.curatedSynergy) || [];
      const curatedRankingAdjustment = curated?.adjustment(best, options, curatedPairings) || 0;
      const explanation=X.explain(best.ordered,best.evaluation,{
        format:winner.format,plan:winner.plan,curatedPairings,curatedRankingAdjustment
      });
      diagnostics.reasoning=explanation;
      const platoonScore=platoonDiagnostics?.objective?.total||0;
      return{story,platoons,totalScore:storyScore+platoonScore,score:storyScore,plan:winner.plan,format:winner.format,alternatives:diagnostics.alternatives,explanation,engineVersion:'optimizerEngineV6-live',diagnostics};
    }catch(error){console.error('[Optimizer V6] failed without fallback.',error);return emptyResult(error);}
  }

  root.engine={prepare,selectedMode,selectedPlan,evidencePrimaryPlan,lockedPlatoonIds,storyEligible,tournament,run,emptyResult};
  g.OptimizerEngineV6=root.engine;
})(window);
