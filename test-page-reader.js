(function(root) {
  'use strict';
  function rows(data, field) {
    const payload = data?.[field] ?? data;
    if (Array.isArray(payload)) return payload.filter(x => x && typeof x.name === 'string');
    if (!payload || typeof payload !== 'object') throw new Error('Invalid ' + field + ' table.');
    return Object.entries(payload).filter(([,x]) => x && typeof x === 'object').map(([name,x])=>({...x,name:x.name??name}));
  }
  function parseLocale(text) {
    const out = new Map();
    for (const line of text.replace(/^\uFEFF/,'').split(/\r?\n/)) {
      if (!line.startsWith('"') || !line.endsWith('"') || /[\r\u2028\u2029]/.test(line)) continue;
      // Use the first separator and final quote without backtracking through the value.
      const separator = line.indexOf('"="', 1);
      if (separator === -1 || separator + 3 >= line.length) continue;
      out.set(line.slice(1, separator), line.slice(separator + 3, -1).replace(/\\n/g,'\n').replace(/\\"/g,'"'));
    }
    return out;
  }
  function build(monsters,abilities,locale) {
    const l = typeof locale === 'string' ? parseLocale(locale) : locale;
    const abilityMap = new Map(rows(abilities,'Ability').map(x=>[x.name,x]));
    const value = (bases, keys) => { for (const b of bases) for (const k of keys) { const v=l.get(b+k); if(v) return v; } return ''; };
    const records = rows(monsters,'Monster').map(m => {
      const id=m.name, family=m.family||id.replace(/\d\d$/,'');
      const name=value([id,family],['NameKey'])||m.displayName||id;
      const title=value([id,family],['SecondNameKey','TitleKey'])||m.title||'';
      const ids = Object.entries(m.activeSkills||{}).sort(([a],[b])=>Number(a)-Number(b)).map(([,v])=>v).filter(x=>typeof x==='string');
      const skills=ids.map(id=>{
        const row=abilityMap.get(id);
        const get=(type)=> {const cap=type[0].toUpperCase()+type.slice(1)+'Key'; const alias=row?.[type+'Key']; return l.get(id+cap)||(typeof alias==='string'?l.get(alias.endsWith('Key')?alias:alias+cap):'')||'';};
        return {id,name:get('name')||id,description:get('description'),tu:row?.tuCost,spirit:row?.spiritCost,found:!!row};
      });
      return {id,family,name,title,skills,raw:m};
    });
    return {records, version:monsters.Version, dataTime:monsters.Time};
  }
  const api={rows,parseLocale,build};
  if(typeof module==='object' && module.exports)module.exports=api;else root.PortraitReader=api;
})(globalThis);
