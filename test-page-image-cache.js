(() => {
  'use strict';
  if (!/(?:^|\/)test-page-(one|two|three)\.html$/.test(location.pathname)) return;
  const status=document.getElementById('portrait-cache-status');
  const count={hits:0,stored:0,bytes:0,unavailable:0};
  const cacheId='evertale-test-portrait-cache-v1', cap=30, limit=1024*1024;
  const seen=new WeakMap(), busy=new Map(), hydrated=new WeakMap(), history=new Map();
  let chain=Promise.resolve(), epoch=0, last='';
  function report(){if(status)status.textContent='Cache hits: '+count.hits+' · Saved this visit: '+count.stored+' · '+Math.round(count.bytes/1024)+' KiB cached this visit'+(last?' · '+last:'')+(count.unavailable?' · '+count.unavailable+' skipped':'');}
  function eligible(src){try{const u=new URL(src,document.baseURI);return u.protocol==='https:'&&u.hostname==='ik.imagekit.io'&&u.pathname.startsWith('/r8fsa98s9/characters/')?u.href:'';}catch{return '';}}
  async function match(url){if(!('caches'in window))return null;return(await caches.open(cacheId)).match(url);}
  async function boundedBlob(res){const reader=res.body?.getReader();if(!reader)return null;let parts=[],size=0;
    try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();return null;}parts.push(value);}return new Blob(parts,{type:res.headers.get('content-type')||''});}
    finally{reader.releaseLock();}
  }
  const localBundleUrl='https://ik.imagekit.io/r8fsa98s9/characters/Ludmilla01.png';
  let localBundle;
  function verifiedLocal(url){
    if(url!==localBundleUrl||!('indexedDB'in window))return Promise.resolve(null);
    if(!localBundle)localBundle=new Promise(resolve=>{
      const req=indexedDB.open('evertale-lab-exact-portraits',1);
      req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('verified'))req.result.createObjectStore('verified');};
      req.onerror=()=>resolve(null);
      req.onsuccess=()=>{const db=req.result;if(!db.objectStoreNames.contains('verified')){db.close();resolve(null);return;}
        const tx=db.transaction('verified','readonly'),r=tx.objectStore('verified').get('Ludmilla01@92de98ef4db294dab35940f2a0f38e7a');tx.oncomplete=()=>{db.close();resolve(r.result||null);};tx.onerror=()=>{db.close();resolve(null);};
      };
    });return localBundle;
  }
  async function save(url){if(busy.has(url))return busy.get(url);if(busy.size>=3)return null;const current=epoch;
    const work=(async()=>{const start=performance.now();try{const res=await fetch(url,{credentials:'omit',cache:'default',redirect:'error',signal:AbortSignal.timeout(10000)});
      const type=(res.headers.get('content-type')||'').split(';')[0];if(!res.ok||!['image/png','image/jpeg','image/webp','image/avif'].includes(type)||Number(res.headers.get('content-length'))>limit)throw Error('not a supported source');
      const blob=await boundedBlob(res);if(!blob||!blob.size||current!==epoch)return null;
      chain=chain.catch(()=>{}).then(async()=>{if(current!==epoch)return;const cache=await caches.open(cacheId);await cache.put(url,new Response(blob,{headers:{'Content-Type':type}}));let keys=await cache.keys();for(const k of keys.slice(0,Math.max(0,keys.length-cap)))await cache.delete(k);count.stored++;count.bytes+=blob.size;last='last save '+Math.round(performance.now()-start)+' ms';report();});await chain;return blob;
    }catch{count.unavailable++;report();return null;}finally{busy.delete(url);}})();
    busy.set(url,work);return work;
  }
  function show(img,blob,origin){if(!img.isConnected||eligible(img.currentSrc||img.src)!==origin)return;const old=hydrated.get(img);if(old)URL.revokeObjectURL(old);const u=URL.createObjectURL(blob);hydrated.set(img,u);img.src=u;}
  async function visible(img){
    const url=eligible(img.currentSrc||img.src);if(!url||img.srcset||seen.get(img)===url||!('caches'in window))return;
    seen.set(img,url);const start=performance.now();
    try{const fromBundle=await verifiedLocal(url);if(fromBundle){count.hits++;last='verified local Ludmilla portrait';report();show(img,fromBundle,url);return;}
      const res=await match(url);if(res){const blob=await res.blob();count.hits++;last='last cache read '+Math.round(performance.now()-start)+' ms';report();show(img,blob,url);return;}
      // A miss leaves the site's own lazy image in place; warming never blocks the card.
      if(img.complete&&img.naturalWidth){await save(url);return;}
      img.addEventListener('load',()=>{if(eligible(img.currentSrc||img.src)===url)void save(url);},{once:true});
    }catch{count.unavailable++;report();}
  }
  const watcher='IntersectionObserver'in window?new IntersectionObserver(list=>{for(const i of list)if(i.isIntersecting)void visible(i.target);},{rootMargin:'100px'}):null;
  function watch(n){if(n.nodeType!==1)return;const images=n.matches('img')?[n]:Array.from(n.querySelectorAll('img'));for(const i of images)watcher?.observe(i);}
  watch(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'){if(m.target instanceof HTMLImageElement&&!m.target.src.startsWith('blob:')){const b=hydrated.get(m.target);if(b){URL.revokeObjectURL(b);hydrated.delete(m.target);}watcher?.unobserve(m.target);watch(m.target);}}else{for(const n of m.addedNodes)watch(n);for(const n of m.removedNodes)if(n.nodeType===1){const imgs=n.matches('img')?[n]:Array.from(n.querySelectorAll('img'));for(const i of imgs){watcher?.unobserve(i);const h=hydrated.get(i);if(h)URL.revokeObjectURL(h);}}}}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  const targets=['01','02','03'].map(n=>'https://ik.imagekit.io/r8fsa98s9/characters/VenusRegular'+n+'.png');
  const sample=document.getElementById('test-cache-sample');
  if(sample)sample.onclick=async()=>{sample.disabled=true;const list=document.getElementById('test-cache-sample-list');list.replaceChildren();let start=performance.now();
    try{for(let i=0;i<targets.length;i++){const url=targets[i], res=await match(url);const blob=res?await res.blob():await save(url);if(res)count.hits++;let line=document.createElement('span');line.textContent='Venus '+String(i+1).padStart(2,'0')+' · '+(res?'HIT':blob?'SAVED':'unavailable');list.append(line);if(blob){const old=history.get(url);if(old)URL.revokeObjectURL(old);const src=URL.createObjectURL(blob);history.set(url,src);const im=document.createElement('img');im.src=src;im.alt='Venus form '+(i+1);im.width=45;im.height=54;line.prepend(im);}}
      last='three-image check '+Math.round(performance.now()-start)+' ms';report();
    }catch{last='cache unavailable in this browser';report();}finally{sample.disabled=false;}
  };
  const clear=document.getElementById('test-cache-clear');
  if(clear)clear.onclick=async()=>{epoch++;await chain.catch(()=>{});if('caches'in window)await caches.delete(cacheId).catch(()=>{});count.hits=count.stored=count.bytes=count.unavailable=0;last='test cache cleared (normal browser cache unchanged)';report();};
  report();
})();
