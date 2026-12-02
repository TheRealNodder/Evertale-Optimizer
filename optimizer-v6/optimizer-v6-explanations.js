(function(g){
  'use strict';

  const root=g.OptimizerV6=g.OptimizerV6||{};
  const P=root.policy;
  if(!P)return;

  const rows=value=>Array.isArray(value)?value:[];
  const num=value=>Number.isFinite(Number(value))?Number(value):0;
  const rounded=value=>Math.round(num(value)*10)/10;
  const roundedWeight=value=>Math.round(num(value)*1000)/1000;

  function explain(team,evaluation,context={}){
    const units=rows(team),strengths=[],warnings=[],resource=evaluation?.resource||{};
    if(evaluation?.engine?.complete)strengths.push(`${evaluation.plan} setup/payoff requirements are mechanically complete.`);
    if(evaluation?.engine?.contributorCount)strengths.push(`${evaluation.engine.contributorCount} of ${units.length} units directly contribute to the selected plan.`);
    const primary=evaluation?.archetypes?.primary,secondary=evaluation?.archetypes?.secondary;
    if(primary?.satisfied)strengths.push(`Primary ${primary.archetype} effect is supported by ${primary.contributorCount} direct contributor${primary.contributorCount===1?'':'s'}.`);
    if(secondary?.satisfied)strengths.push(`Secondary ${secondary.archetype} support is present and bounded to ${Math.round(P.archetype.secondaryScoreShare*100)}% of archetype alignment.`);
    if(num(evaluation?.roles?.safety)>=50)strengths.push('Protection and sustain coverage is above the team-safety threshold.');
    if(num(evaluation?.roles?.tempo)>=50)strengths.push('The selected team has meaningful control or turn-tempo coverage.');
    if(evaluation?.leader?.selected)strengths.push(`${evaluation.leader.selected.unitId} supplies the best leader effect among the selected eight.`);
    if(evaluation?.ability?.source==='contextual-skill-profiles')strengths.push(`Skill timing, targets, conditions, Spirit, and damage scaling were compared in ${evaluation.plan} context.`);
    if(evaluation?.metaWeighting?.level!=='off')strengths.push(`Newer-unit weighting is ${evaluation.metaWeighting.level} (${Math.round(num(evaluation.metaWeighting.scoreWeight)*100)}% bounded prior).`);
    strengths.push(...rows(resource.strengths));

    warnings.push(...rows(resource.warnings));
    for(const relaxation of rows(evaluation?.relaxations))warnings.push(`Explicit ${relaxation.type} relaxation: ${relaxation.reason}.`);
    for(const need of rows(evaluation?.unmetNeeds))warnings.push(`Unmet team need: ${need}.`);
    const penaltyLabels={
      statusConflicts:'Multiple status plans may overwrite or compete with one another.',
      roleRedundancy:'Role redundancy is consuming slots without full additional value.',
      resourceConflicts:'Spirit costs and opening timing create resource pressure.',
      unsupportedPayoffs:'A payoff is present without the setup it requires.',
      planDilution:'Too many selected units do not directly contribute to the forced plan.',
      planVulnerability:'Some selected units explicitly lose value under the active status plan.',
      evidenceUncertainty:'Some picks have incomplete or lower-confidence mechanical evidence.'
    };
    for(const [name,value] of Object.entries(evaluation?.penalties||{}))if(num(value)>=25&&penaltyLabels[name])warnings.push(`${penaltyLabels[name]} (${rounded(value)}/100)`);
    if(resource.source!=='structured-skill-profiles')warnings.push('Opening-order conclusions are limited because structured skill facts were unavailable.');

    const receipts=Object.entries(evaluation?.components||{}).map(([component,score])=>{
      const weight=num(evaluation?.componentWeights?.[component]);
      return{component,score:rounded(score),weight:roundedWeight(weight),weightedContribution:rounded(num(score)*weight)};
    }).sort((a,b)=>b.weightedContribution-a.weightedContribution||a.component.localeCompare(b.component));
    const distinct=Number(evaluation?.element?.distinctElements)||0;
    const summary=`${context.format||evaluation?.format||'auto'} ${context.plan||evaluation?.plan||'hybrid'} team scored ${rounded(evaluation?.score)}/100 with ${distinct} element${distinct===1?'':'s'}.`;
    return{
      schemaVersion:2,method:'deterministic-evidence-reasoning',summary,
      strengths:[...new Set(strengths)],warnings:[...new Set(warnings)],
      curatedPairings:rows(context.curatedPairings),
      curatedRankingAdjustment:Math.round(num(context.curatedRankingAdjustment)*100)/100,
      contributionLedger:evaluation?.contributionLedger||{plan:null,archetypes:[]},relaxations:rows(evaluation?.relaxations),
      openingSequence:rows(resource.openingSequence).map(action=>({
        unitId:action.unitId,skillId:action.skillId,skillName:action.skillName,tuCost:action.tuCost,
        spiritGain:action.spiritGain,spiritCost:action.spiritCost,conditional:!!action.conditional,
        useCondition:action.useCondition,reason:action.reason,source:action.source
      })),
      skillChoices:rows(evaluation?.ability?.units).map(unit=>({
        unitId:unit.unitId,portfolioScore:rounded(unit.score),
        actions:rows(unit.topActions).map(action=>({
          skillId:action.skillId,skillName:action.skillName,score:rounded(action.score),features:rows(action.features),
          scoreComponents:Object.fromEntries(Object.entries(action.parts||{}).map(([name,value])=>[name,rounded(value)])),
          target:action.target,conflict:rounded(action.conflict),reason:action.reason,source:action.source
        }))
      })),
      resourceForecast:{
        source:resource.source,score:rounded(resource.score),reliableGeneration:rounded(resource.reliableGeneration),
        conditionalGeneration:rounded(resource.conditionalGeneration),plannedDemand:rounded(resource.plannedDemand),
        openingNet:resource.openingNet==null?null:rounded(resource.openingNet),minimumReserve:resource.minimumReserve==null?null:rounded(resource.minimumReserve),
        generatorBeforeSpender:resource.generatorBeforeSpender
      },
      receipts,metaWeighting:evaluation?.metaWeighting||P.metaProfile(context),confidence:rounded(evaluation?.components?.evidenceConfidence),policyVersion:P.version
    };
  }

  root.explanations={explain};
})(window);
