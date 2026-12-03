(function(root){
  'use strict';
  const isLabId = id => /^[A-Za-z0-9_-]+$/.test(id);
  const label = (l,id,suffix)=>l.get(id+suffix)||'';
  function result(monsters,abilities,text){
    const reader=root.PortraitReader || require('./test-page-reader.js');
    const locale=reader.parseLocale(text); const model=reader.build(monsters,abilities,locale);
    const primary=new Set(model.records.filter(x=>x.raw.visible===1&&x.raw.class==='Monster').map(x=>x.family));
    let out=[];
    for(const unit of model.records){
      if(!primary.has(unit.family)||!isLabId(unit.id))continue;
      const raw=unit.raw, id=unit.id, family=unit.family;
      const passives=Object.values(raw.passives||raw.passiveSkills||{}).filter(x=>typeof x==='string');
      const localized=s=>({localization:{name:label(locale,s,'NameKey')||s,description:label(locale,s,'DescriptionKey')}});
      const skills=Object.fromEntries(unit.skills.map(s=>[s.id,{localization:{name:s.name,description:s.description}}]));
      const title=unit.title===unit.name?'':unit.title;
      out.push({id,internal:{sourceId:id,family},name:unit.name,title,raw,description:label(locale,id,'DescriptionKey')||label(locale,family,'DescriptionKey'),order:out.length+1,element:raw.element,stats:{atk:raw.baseAttack,hp:raw.baseMaxHp,spd:raw.speed,cost:raw.cost},refs:{activeSkills:unit.skills.map(s=>s.id),passives,leaderBuff:raw.leaderBuff,leaderBuffCondition:raw.leaderBuffCondition},resolved:{activeSkills:skills,passives:Object.fromEntries(passives.map(s=>[s,localized(s)]))}});
    }
    return out;
  }
  let pending;
  const definitions=['Monster.json','Ability.json','Localizable_English.txt'];
  function localFiles(mode,newFiles){return new Promise((resolve,reject)=>{
    const req=indexedDB.open('evertale-lab-raw-snapshots',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('files');
    req.onerror=()=>reject(req.error);req.onsuccess=()=>{const conn=req.result, tx=conn.transaction('files',mode), table=tx.objectStore('files');
      const op=mode==='readonly'?table.get('snapshot'):newFiles?table.put(newFiles,'snapshot'):table.delete('snapshot');
      tx.oncomplete=()=>{conn.close();resolve(op.result);};tx.onerror=()=>{conn.close();reject(tx.error);};};
  });}
  const fixedImage={id:'Ludmilla01',version:'92de98ef4db294dab35940f2a0f38e7a',width:848,height:1024};
  const placeholder='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 848 1024%22%3E%3Crect width=%22848%22 height=%221024%22 fill=%22%23161122%22/%3E%3Ctext x=%22424%22 y=%22512%22 text-anchor=%22middle%22 fill=%22%23cabcd4%22 font-size=%2244%22%3EArt not mapped%3C/text%3E%3C/svg%3E';
  function store(mode,value){return new Promise((resolve,reject)=>{
    const req=indexedDB.open('evertale-lab-exact-portraits',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('verified');
    req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result, tx=db.transaction('verified',mode), table=tx.objectStore('verified'),key=fixedImage.id+'@'+fixedImage.version;
    const op=mode==='readonly'?table.get(key):table.put(value,key);tx.oncomplete=()=>{db.close();resolve(op.result);};tx.onerror=()=>{db.close();reject(tx.error);};};
  });}
  async function overrideArt(map){try{
    const file=await store('readonly');if(!file)return map;
    let v=map.Ludmilla; const url=URL.createObjectURL(file);
    if(!v)v={name:'Ludmilla',states:[{state:'base',sourceId:fixedImage.id,dataSourceId:fixedImage.id,url}]};
    else v={...v,states:v.states.map(s=>(s.imageSourceId||s.sourceId)===fixedImage.id?{...s,url}:s)};
    return {...map,Ludmilla:v};
  }catch{return map;}}
  async function load(){
    if(!pending){ const base=new URL('apkfiles/',document.baseURI);
      pending=localFiles('readonly').catch(()=>null).then(async files=>{
      const data=await Promise.all(definitions.map(async n=>{
        const local=files?.[n];if(local){const t=await local.text();return n.endsWith('.json')?JSON.parse(t):t;}
        const r=await fetch(new URL(n,base),{credentials:'omit',signal:AbortSignal.timeout(50000)});if(!r.ok)throw new Error(n+' returned HTTP '+r.status);return n.endsWith('.json')?r.json():r.text();
      }));return {data,local:!!files};
    }).then(({data,local})=>{const resultSet=result(...data);const e=document.getElementById('lab-status');if(e)e.textContent=(local?'Local raw snapshot':'Repository raw files')+' · '+resultSet.length+' character forms · no generated character entries';return resultSet;})
        .catch(e=>{pending=undefined;const status=document.getElementById('lab-status');if(status)status.textContent='Raw test failed: '+e.message;throw e;});
    }return pending;
  }
  if(typeof module==='object'&&module.exports){module.exports={result};return;}
  root.OptimizerRawLab={load,overrideArt,placeholder};
  const input=document.getElementById('lab-raw-files');
  if(input)input.onchange=async()=>{
    const status=document.getElementById('lab-raw-file-status'), files={};
    try{for(const f of input.files){const n=definitions.find(n=>n.toLowerCase()===f.name.toLowerCase());if(n&&f.size<=35*1024*1024){if(n.endsWith('.json'))JSON.parse(await f.text());files[n]=f;}}
      if(!files['Monster.json']||!files['Ability.json'])throw new Error('Select both Monster.json and Ability.json. English localization is optional.');
      await localFiles('readwrite',files);location.reload();
    }catch(e){status.textContent=e.message;input.value='';}
  };
  const reset=document.getElementById('lab-reset');if(reset)reset.onclick=()=>localFiles('readwrite',null).then(()=>location.reload()).catch(e=>document.getElementById('lab-raw-file-status').textContent=e.message);
  const picker=document.getElementById('lab-portrait');
  if(picker)picker.onchange=async()=>{const prompt=document.getElementById('lab-art-status'),file=picker.files[0];if(!file)return;
    try{
      if(file.name!=='Ludmilla01.png'||file.size>5*1024*1024)throw new Error('Choose the Ludmilla01.png produced by the extractor.');
      const bytes=await file.arrayBuffer(), digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
      if(digest!=='acc82f82a91336bf4d5ef6fb55b9a934b4ddd714feed26eb7b2144cfcf3a784c')throw new Error('The image does not match the verified bundle export. Existing art is unchanged.');
      const i=await createImageBitmap(file); const ok=i.width===848&&i.height===1024;i.close(); if(!ok)throw new Error('Expected 848 × 1,024.');
      await store('readwrite',file);location.reload();
    }catch(e){prompt.textContent=e.message;picker.value='';}
  };
})(globalThis);
