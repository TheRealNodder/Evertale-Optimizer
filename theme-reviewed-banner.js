(function(w){
'use strict';
const TAU=2*Math.PI;
const data=[{"key":"hooh","label":"Ho-Oh","group":"Legendary Pokemon","title":"Rainbow descent","fx":"rainbow","p":"feather","a":"#ffbd73","b":"#a4f3b0","bg":"./assets/themes/reviewed/3da897a1cb2233bbcde4.webp","art":"./assets/themes/reviewed/366cd966fe0b3295b199.webp","cameo":null,"real":null,"period":8.0},{"key":"lugia","label":"Lugia","group":"Legendary Pokemon","title":"Below the breakers","fx":"current","p":"bubbles","a":"#8de7ff","b":"#b7b9f9","bg":"./assets/themes/reviewed/a104ef7dc2e7ceb66a9e.webp","art":"./assets/themes/reviewed/423c7a2be218aaf59e71.webp","cameo":null,"real":null,"period":9.0},{"key":"suicune","label":"Suicune","group":"Legendary Pokemon","title":"The northern crossing","fx":"aurora","p":"ribbon","a":"#a1c7ff","b":"#b8f4ed","bg":"./assets/themes/reviewed/f6a63e2a69a4d43ff0e5.webp","art":"./assets/themes/reviewed/2e10ee44383a73796546.webp","cameo":null,"real":null,"period":10.0},{"key":"groudon","label":"Groudon","group":"Legendary Pokemon","title":"Continent rising","fx":"fault","p":"embers","a":"#fc623f","b":"#ffd778","bg":"./assets/themes/reviewed/f26cc6337924f8336e54.webp","art":"./assets/themes/reviewed/2b6b84eb23f847fbfe79.webp","cameo":null,"real":null,"period":11.0},{"key":"kyogre","label":"Kyogre","group":"Legendary Pokemon","title":"The ocean answers","fx":"current","p":"rain","a":"#4eabff","b":"#e87c91","bg":"./assets/themes/reviewed/83c1e9930a56d61e3a41.webp","art":"./assets/themes/reviewed/2237acf8f02d52a29116.webp","cameo":null,"real":null,"period":12.0},{"key":"rayquaza","label":"Rayquaza","group":"Legendary Pokemon","title":"Sky Pillar: the storm clears","fx":"storm","p":"wind","a":"#78f5ba","b":"#ffe47c","bg":"./assets/themes/reviewed/3bce70c1d37d63d77dcd.webp","art":"./assets/themes/reviewed/078dd4df8eedd9e0b807.webp","cameo":null,"real":null,"period":13.0},{"key":"shinyprimalgroudon","label":"Shiny Primal Groudon","group":"Legendary Pokemon","title":"Desolate Land","fx":"caldera","p":"embers","a":"#ffd263","b":"#ff663f","bg":"./assets/themes/reviewed/ffbfb38044bc6b903ef7.webp","art":"./assets/themes/reviewed/04a0e13ba01ab72f6513.webp","cameo":null,"real":null,"period":8.5},{"key":"shinyprimalkyogre","label":"Shiny Primal Kyogre","group":"Legendary Pokemon","title":"Primordial Sea","fx":"maelstrom","p":"rain","a":"#ed8cbf","b":"#ffdb76","bg":"./assets/themes/reviewed/33ab1bcf24ce5f4a1e04.webp","art":"./assets/themes/reviewed/55481381dd5b6ebee84f.webp","cameo":null,"real":null,"period":9.5},{"key":"shinymegarayquaza","label":"Shiny Mega Rayquaza","group":"Legendary Pokemon","title":"Delta Stream","fx":"delta","p":"tendrils","a":"#ffe276","b":"#ea6960","bg":"./assets/themes/reviewed/211bd85130d4ca9f570a.webp","art":"./assets/themes/reviewed/7fb5c9788df201046b23.webp","cameo":null,"real":null,"period":10.5},{"key":"dialga","label":"Dialga","group":"Legendary Pokemon","title":"Roar of Time","fx":"clock","p":"columns","a":"#87deff","b":"#d9f9ff","bg":"./assets/themes/reviewed/1d669b7e2e8b5beef1f1.webp","art":"./assets/themes/reviewed/3abbaaa37af3df02e39d.webp","cameo":null,"real":null,"period":11.5},{"key":"palkia","label":"Palkia","group":"Legendary Pokemon","title":"Spacial Rend","fx":"rend","p":"pearls","a":"#ff9cdc","b":"#b7a0ff","bg":"./assets/themes/reviewed/9521363a0a85a9a5f165.webp","art":"./assets/themes/reviewed/de69511d0fbbc3d0804c.webp","cameo":null,"real":null,"period":12.5},{"key":"giratina","label":"Giratina","group":"Legendary Pokemon","title":"The window to the Distortion World","fx":"rift","p":"gravity","a":"#f0b876","b":"#ab67d0","bg":"./assets/themes/reviewed/098cb470ffb57c226aa2.webp","art":"./assets/themes/reviewed/ca36af57ace36f518356.webp","cameo":null,"real":null,"period":8.0},{"key":"arceus","label":"Arceus","group":"Legendary Pokemon","title":"Hall of Origin","fx":"halo","p":"steps","a":"#fae2a4","b":"#b3efdd","bg":"./assets/themes/reviewed/da948ed68ad9962655b5.webp","art":"./assets/themes/reviewed/567085de06be8799ad67.webp","cameo":null,"real":null,"period":9.0},{"key":"reshiram","label":"Reshiram","group":"Legendary Pokemon","title":"Blue Flare","fx":"turbine","p":"cinders","a":"#abe9ff","b":"#fff2ce","bg":"./assets/themes/reviewed/5c2d70b8ab49bf4064e2.webp","art":"./assets/themes/reviewed/b01715674d17dd5c129d.webp","cameo":null,"real":null,"period":10.0},{"key":"zekrom","label":"Zekrom","group":"Legendary Pokemon","title":"Bolt Strike","fx":"generator","p":"electrons","a":"#73f4ff","b":"#528bff","bg":"./assets/themes/reviewed/3427e8e3a2e9082103c9.webp","art":"./assets/themes/reviewed/19f89ee8da6057dea7e5.webp","cameo":null,"real":null,"period":11.0},{"key":"blackkyurem","label":"Black Kyurem","group":"Legendary Pokemon","title":"Freeze Shock","fx":"frozenbolt","p":"ice","a":"#9bedff","b":"#3a90ed","bg":"./assets/themes/reviewed/cb688e6d66a2d54f3a43.webp","art":"./assets/themes/reviewed/bac184fc674eba566d3f.webp","cameo":null,"real":"./assets/themes/reviewed/2f4aba564c6dbbc23d71.webp","period":12.0},{"key":"whitekyurem","label":"White Kyurem","group":"Legendary Pokemon","title":"Ice Burn","fx":"thaw","p":"snow","a":"#eaf8ff","b":"#fd9c5b","bg":"./assets/themes/reviewed/f2a65b6a0580cb7d5d34.webp","art":"./assets/themes/reviewed/95a54e60741e184b6e00.webp","cameo":null,"real":"./assets/themes/reviewed/704f7bc44e5f48e58e3c.webp","period":13.0},{"key":"xerneas","label":"Xerneas","group":"Legendary Pokemon","title":"Geomancy","fx":"life","p":"petals","a":"#b4faf1","b":"#e8a7ff","bg":"./assets/themes/reviewed/8bffcf58fd794b24c645.webp","art":"./assets/themes/reviewed/4e67a9948d4f9e889f58.webp","cameo":null,"real":null,"period":8.5},{"key":"yveltal","label":"Yveltal","group":"Legendary Pokemon","title":"Oblivion Wing","fx":"drain","p":"feathers","a":"#f36391","b":"#821c56","bg":"./assets/themes/reviewed/1f7063ff9575ae0d1883.webp","art":"./assets/themes/reviewed/f13aca93b560cc4583b0.webp","cameo":null,"real":null,"period":9.5},{"key":"zygarde","label":"Zygarde","group":"Legendary Pokemon","title":"Cells unite","fx":"cells","p":"signal","a":"#a0ff78","b":"#32cd89","bg":"./assets/themes/reviewed/8033c230e67d5eb7e506.webp","art":"./assets/themes/reviewed/e81e7f9236b12862edd6.webp","cameo":null,"real":null,"period":10.5},{"key":"solgaleo","label":"Solgaleo","group":"Legendary Pokemon","title":"Sunsteel Strike","fx":"sun","p":"sunrays","a":"#ffd874","b":"#fb803e","bg":"./assets/themes/reviewed/9379a751819911437fad.webp","art":"./assets/themes/reviewed/91108e0505610127c131.webp","cameo":null,"real":"./assets/themes/reviewed/e4002fd323aa28a281fc.webp","period":11.5},{"key":"lunala","label":"Lunala","group":"Legendary Pokemon","title":"Moongeist Beam","fx":"crescent","p":"stars","a":"#cfabff","b":"#7cbdf4","bg":"./assets/themes/reviewed/d701deb9fa99a3f3a5cb.webp","art":"./assets/themes/reviewed/5472ee22e8cb19bf9334.webp","cameo":null,"real":null,"period":12.5},{"key":"ultranecrozma","label":"Ultra Necrozma","group":"Legendary Pokemon","title":"Light That Burns the Sky","fx":"refraction","p":"spectrum","a":"#fff0a5","b":"#d8ffff","bg":"./assets/themes/reviewed/3188800be0f765c461f4.webp","art":"./assets/themes/reviewed/7c5c377f2280b11bd581.webp","cameo":null,"real":null,"period":8.0},{"key":"zacian","label":"Zacian","group":"Legendary Pokemon","title":"Blade in the weald","fx":"sword","p":"mist","a":"#ffebad","b":"#80c6e3","bg":"./assets/themes/reviewed/e9c7e86b39d86b0e944d.webp","art":"./assets/themes/reviewed/1aad20955cc2fcbf9df8.webp","cameo":null,"real":null,"period":9.0},{"key":"zamazenta","label":"Zamazenta","group":"Legendary Pokemon","title":"The shield holds","fx":"rampart","p":"pressure","a":"#fda0a6","b":"#ffc464","bg":"./assets/themes/reviewed/ed49912403b09322ad26.webp","art":"./assets/themes/reviewed/68cda8c07dc50d0090e6.webp","cameo":null,"real":null,"period":10.0},{"key":"eternatus","label":"Eternatus","group":"Legendary Pokemon","title":"The Darkest Day","fx":"dynamax","p":"redcloud","a":"#fd477f","b":"#b77cf9","bg":"./assets/themes/reviewed/a4046e98f010edbf873d.webp","art":"./assets/themes/reviewed/2b44a4a695961513eb92.webp","cameo":null,"real":null,"period":11.0},{"key":"koraidon","label":"Koraidon","group":"Legendary Pokemon","title":"Collision Course","fx":"hoof","p":"dust","a":"#ffaf70","b":"#f66047","bg":"./assets/themes/reviewed/84b4bafc9e4f477a91f9.webp","art":"./assets/themes/reviewed/2190436b3bfc0af26c1e.webp","cameo":null,"real":null,"period":12.0},{"key":"miraidon","label":"Miraidon","group":"Legendary Pokemon","title":"Electro Drift","fx":"rails","p":"electrons","a":"#87fff2","b":"#b291ff","bg":"./assets/themes/reviewed/669810a40ccbedd71266.webp","art":"./assets/themes/reviewed/d34778f6996d6963403f.webp","cameo":null,"real":null,"period":13.0},{"key":"terapagos","label":"Terapagos","group":"Legendary Pokemon","title":"Stellar Tera Shell","fx":"shell","p":"stars","a":"#b7f8f3","b":"#c6a8ff","bg":"./assets/themes/reviewed/cd735f4a6568b6c94e79.webp","art":"./assets/themes/reviewed/102cead48c456053d65a.webp","cameo":null,"real":null,"period":8.5},{"key":"platinum","label":"Platinum","group":"Pokemon game editions","title":"Through the Distortion World portal","fx":"portal","p":"gravity","a":"#ffadf2","b":"#9d56ea","bg":"./assets/themes/reviewed/a8a6ed7870a008ca5f16.webp","art":"./assets/themes/reviewed/e1199f3d6464e20da90a.webp","cameo":null,"real":null,"period":11.0},{"key":"midnight","label":"Midnight","group":"Signature","title":"A quiet moonlit sky","fx":"crescent","p":"stars","a":"#d0dbfa","b":"#82a3df","bg":"./assets/themes/reviewed/4bf78b29d4467acc0f89.webp","art":null,"cameo":null,"real":"./assets/themes/reviewed/6406a0fecefc2d8263d2.webp","period":9.0},{"key":"aurora","label":"Aurora","group":"Signature","title":"The northern lights","fx":"aurora","p":"stars","a":"#84ffe2","b":"#b09def","bg":"./assets/themes/reviewed/71e924f010622602b5f1.webp","art":null,"cameo":null,"real":null,"period":10.0},{"key":"sakura","label":"Sakura","group":"Signature","title":"Cherry blossom branch","fx":"bough","p":"petals","a":"#ffb3da","b":"#fef3f8","bg":"./assets/themes/reviewed/7d9c5445dc1f65740f22.webp","art":null,"cameo":null,"real":"./assets/themes/reviewed/505effdd5282f21cc9dc.webp","period":11.0},{"key":"ocean","label":"Ocean","group":"Signature","title":"Sun on open water","fx":"surface","p":"bubbles","a":"#86e8f9","b":"#bceeff","bg":"./assets/themes/reviewed/c6bedc6690e4ec525054.webp","art":null,"cameo":null,"real":null,"period":12.0},{"key":"ember","label":"Ember","group":"Signature","title":"The last coals","fx":"furnace","p":"embers","a":"#ff9262","b":"#ffdc7e","bg":"./assets/themes/reviewed/cd1b3b752255204056d1.webp","art":null,"cameo":null,"real":"./assets/themes/reviewed/e5d7e1143e3bf26796ec.webp","period":13.0},{"key":"royal","label":"Royal","group":"Signature","title":"Court regalia","fx":"crown","p":"columns","a":"#ffe0a0","b":"#be9be8","bg":"./assets/themes/reviewed/e37bdbeae98f6cb5eb90.webp","art":null,"cameo":null,"real":"./assets/themes/reviewed/3c87528082aeb911ca8d.webp","period":8.5},{"key":"cyber","label":"Cyber","group":"Signature","title":"Signals on copper","fx":"circuit","p":"signal","a":"#9beaff","b":"#b3a0fc","bg":"./assets/themes/reviewed/40eeb5666f165ddb667d.webp","art":null,"cameo":null,"real":null,"period":9.5},{"key":"forest","label":"Forest","group":"Signature","title":"Sunshafts in the canopy","fx":"roots","p":"pollen","a":"#b0e7a2","b":"#dfeb91","bg":"./assets/themes/reviewed/309531682a84c39c621c.webp","art":null,"cameo":null,"real":"./assets/themes/reviewed/52328820ad6722f01f39.webp","period":10.5},{"key":"cosmic","label":"Cosmic","group":"Signature","title":"Slow orbital mechanics","fx":"orbit","p":"stars","a":"#d6adff","b":"#8de4ff","bg":"./assets/themes/reviewed/dcc3337bc1b7c3b8bfc6.webp","art":null,"cameo":null,"real":null,"period":11.5},{"key":"crimsonblack","label":"DS Lite · Crimson/Black","group":"Nintendo handhelds","title":"Crimson DS Lite","fx":"console","p":"scan","a":"#fa7c87","b":"#f0cad2","bg":"./assets/themes/reviewed/f5d09469a93aec5bb9b0.webp","art":null,"cameo":null,"real":null,"period":13.0},{"key":"cobaltblack","label":"DS Lite · Cobalt/Black","group":"Nintendo handhelds","title":"Cobalt DS Lite","fx":"console","p":"scan","a":"#8ab5f4","b":"#88d0f4","bg":"./assets/themes/reviewed/945a2a54bc845ec00c62.webp","art":null,"cameo":null,"real":null,"period":8.5},{"key":"metallicrose","label":"DSi XL · Metallic Rose","group":"Nintendo handhelds","title":"Metallic Rose DSi XL","fx":"console","p":"glints","a":"#f0acc8","b":"#faddd9","bg":"./assets/themes/reviewed/39741fa86a3e9c9f95a5.webp","art":null,"cameo":null,"real":null,"period":9.5},{"key":"bronzexl","label":"DSi XL · Bronze","group":"Nintendo handhelds","title":"Bronze DSi XL","fx":"console","p":"scan","a":"#d7a57c","b":"#f1d3aa","bg":"./assets/themes/reviewed/f21e4923488bd79d5a60.webp","art":null,"cameo":null,"real":null,"period":10.5},{"key":"blackwhitedsi","label":"DSi · Pokémon Black / White Editions","group":"Nintendo handhelds","title":"Black and White dual editions","fx":"twin","p":"scan","a":"#e7edf3","b":"#a8b9d1","bg":"./assets/themes/reviewed/0e3b755377d9604188ab.webp","art":null,"cameo":null,"real":null,"period":11.5,"pair":["./assets/themes/reviewed/d878a0c01ecf01140a59.jpg","./assets/themes/reviewed/a2ba66727548ea2b64d8.jpg"]},{"key":"galaxystyle","label":"New 3DS XL · Galaxy","group":"Nintendo handhelds","title":"Galaxy Style New 3DS XL","fx":"console","p":"stars","a":"#b69df9","b":"#8ee3ff","bg":"./assets/themes/reviewed/ac84ca7a10ee2f9279fd.webp","art":null,"cameo":null,"real":null,"period":12.5},{"key":"superfamicom","label":"New 3DS LL · Super Famicom","group":"Nintendo handhelds","title":"Super Famicom New 3DS LL","fx":"console","p":"buttons","a":"#e2e0e6","b":"#e16a7f","bg":"./assets/themes/reviewed/8f3b8e98b2ad41ddbc08.webp","art":null,"cameo":null,"real":null,"period":8.0},{"key":"sunrise","label":"Sunrise","group":"Signature","title":"First sun beyond the ridge","fx":"dawn","p":"mist","a":"#ffc785","b":"#f8a482","bg":"./assets/themes/reviewed/4b921577f150b273ba53.webp","art":null,"cameo":null,"real":"./assets/themes/reviewed/61f0b8b42054f7bc9a0d.webp","period":9.0}];
const byKey=new Map(data.map(d=>[d.key,d]));
w.EvertaleReviewedBanner=Object.freeze({get:key=>byKey.get(key),keys:Object.freeze(data.map(r=>r.key)),create});
function create(cvs,ready){
 const ctx=cvs.getContext('2d',{alpha:false});if(!ctx)return null;
 const W=1200,H=600;
 const assets=new Map();
 let selected=null, elapsed=0, announced=false;
 function image(path){
  if(!path)return null;
  if(assets.has(path))return assets.get(path);
  const pic=new Image();
  pic.onload=()=>{if(selected&&[selected.bg,selected.art,selected.cameo,selected.real,...(selected.pair||[])].includes(path))paint(elapsed);};
  pic.src=path;assets.set(path,pic);
  if(assets.size>20)assets.delete(assets.keys().next().value);
  return pic;
 }
 const rgb=(h,a)=>{let s=h.slice(1);if(s.length===3)s=[...s].map(x=>x+x).join('');const n=parseInt(s,16);return 'rgba('+[n>>16,(n>>8)&255,n&255,a].join(',')+')'};
const LOCKED=new Set(["hooh","lugia","suicune","groudon","kyogre","rayquaza","shinyprimalgroudon","shinyprimalkyogre","shinymegarayquaza","dialga","palkia","giratina","arceus","reshiram","zekrom","yveltal","zygarde","lunala","zacian","zamazenta","eternatus","koraidon","platinum","aurora","cyber"]);
const gems2={
 gold:['bar','#d9a329','#ffedb0','#604019'],silver:['bar','#98adbe','#eefbff','#273648'],
 ruby:['oval','#d6223a','#ffd1d1','#3c0518'],sapphire:['cushion','#1648c5','#bbd9ff','#050c43'],emerald:['step','#20a76c','#c0ffe5','#002d22'],
 diamond:['round','#a7ccdf','#ffffff','#35596b'],pearl:['pearl','#e7c1c4','#fff8ec','#7c637a'],
 quartz:['prism','#b4a5b6','#fff7e9','#423e5e'],amethyst:['cluster','#7e3eb1','#e7c6ff','#2f0d59'],
 opal:['opal','#7b7e8d','#fff9e4','#344369'],topaz:['oval','#d68829','#ffe8a5','#55301a'],
 jade:['jade','#2f8864','#bdedb1','#133d31'],obsidian:['obsidian','#323445','#bac2d9','#060710']
};
const ice2=new Set(['frostbite','blackkyurem','whitekyurem','winter']);
const handheld2=new Set(['crimsonblack','cobaltblack','metallicrose','bronzexl','blackwhitedsi','galaxystyle','superfamicom']);
const rawProps={
 cinderfall:'bombs',undertow:'rock',thunderwake:'storm',worldroot:'root',dawnspire:'spire',voidcrown:'eclipse',
 spring:'blossom',summer:'coast',autumn:'maple',newyear:'fireworks',valentine:'ribbon',stpatrick:'clover',easter:'eggs',independence:'flag',halloween:'pumpkin',thanksgiving:'wheat',christmas:'tree',
 midnight:'moon',sakura:'sakura',ocean:'surf',ember:'coals',royal:'crown',forest:'canopy',cosmic:'planet',
 xerneas:'antlers',solgaleo:'corona',ultranecrozma:'prism',miraidon:'wire',terapagos:'shell',sunrise:'ridge'
};
const detailedLines={
 ruby:'A polished corundum oval with a deep red center. The gem sits in a Ruby cartridge exhibit beside Groudon.',
 sapphire:'A blue sapphire cushion shows a darker band through the center. The Sapphire cartridge panel and Kyogre sit behind it.',
 emerald:'A clipped, stepped emerald cut keeps internal garden-like inclusions. Rayquaza remains in the original Emerald setting.',
 diamond:'A round brilliant with hard pavilion reflections and brief spectral fire. The split-Dual Screen staging echoes the original Diamond intro.',
 pearl:'A smooth nacre pearl, not a faceted gem. Soft pink interference plays over it in front of Palkia and the Pearl edition panel.',
 gold:'Brushed, stamped gold with sharp bevels, plus the Gold Version colorway and Ho-Oh.',
 silver:'Cool brushed silver with directional reflections, plus the Silver Version colorway and Lugia.',
 quartz:'Three transparent quartz points, with growth bands and offset reflections instead of floating diamonds.',
 amethyst:'A purple crystal cluster rising from rough matrix. Clusters show stronger purple near the tips.',
 opal:'A rounded cabochon with colored patches that appear and vanish at different angles, not a uniform rainbow overlay.',
 topaz:'Honey-colored cut topaz with clearer orange pavilion facets and a tighter specular sweep.',
 jade:'A carved, translucent jade disk with a round opening and visible mottling.',
 obsidian:'An obsidian flake, with conchoidal edge arcs and a dark glass finish rather than purple sparkle.',
 frostbite:'Black ice closes around the scene. Sharp ridges, spreading cracks and fast spindrift replace the soft snowfall.',
 blackkyurem:'Blue lightning crawls across jagged black ice behind Black Kyurem.',
 whitekyurem:'Orange fire moves underneath the ice while a colder blizzard drives across the surface.',
 winter:'Severe winter: jagged edge ice and wind-driven snow, with no gentle snowflake overlay.',
 miraidon:'The circuit traces have usable pad geometry, routed bends and timed current pulses behind Miraidon.',
 xerneas:'Branching antler light spreads outward, then settles into small blossoms instead of uniform floating diamonds.',
 solgaleo:'A hot solar limb with a roiling corona, tight rays and an illuminated horizon.',
 ultranecrozma:'White light splits into separate spectral beams through the foreground prism and backs the actual silhouette.',
 terapagos:'Hexagonal crystal plates illuminate in rows around a star shell instead of isolated sparkles.'
};
function picPath(pts,fill,stroke='#0000',width=1){path(pts,stroke,width,fill);}
function textureLine(x,y,x2,y2,c,width=1){path([[x,y],[x2,y2]],c,width);}
function productGem(stone,t,x,y,scale=1){
 const [cut,body,lit,deep]=stone;ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.rotate(Math.sin(t*.49)*.19-.13);
 if(cut==='bar'){
   const pts=[[-146,-50],[101,-50],[147,-9],[128,53],[-124,53],[-153,27]];
   picPath(pts,deep,lit,2);let g=ctx.createLinearGradient(-115,-58,132,65);g.addColorStop(0,deep);g.addColorStop(.22,body);g.addColorStop(.50,lit);g.addColorStop(.59,body);g.addColorStop(1,deep);
   picPath([[-137,-42],[93,-42],[128,-5],[108,36],[-116,36],[-139,16]],g,lit,1.5);
   for(let i=0;i<29;i++){const yy=-31+i*2.17;textureLine(-120,yy,113,yy,rgb(i%2?lit:deep,.17));}
   ctx.fillStyle=rgb(deep,.72);ctx.font='bold 21px monospace';ctx.textAlign='center';ctx.fillText(stone===gems2.gold?'GOLD':'SILVER',-8,4);
   ctx.font='11px monospace';ctx.fillText('JOHTO EDITION',-8,23);
 }else if(['pearl','opal','jade'].includes(cut)){
   const R=cut==='jade'?96:90;const shape=()=>{ctx.beginPath();ctx.ellipse(0,0,R,cut==='pearl'?R*.94:R*.77,0,0,TAU);};
   let g=ctx.createRadialGradient(-31,-36,1,6,7,R*1.13);g.addColorStop(0,lit);g.addColorStop(.36,body);g.addColorStop(.78,cut==='jade'?'#478e6d':body);g.addColorStop(1,deep);
   shape();ctx.fillStyle=g;ctx.fill();ctx.save();shape();ctx.clip();
   if(cut==='opal'){
     const cs=['#3effaa','#ff6469','#407dff','#ffbd3b','#b66dff','#66f9e8'];
     for(let j=0;j<35;j++){const xx=-97+(j*41)%194, yy=-65+(j*53)%130, ang=t*.86+j;const alpha=.68*Math.max(0,Math.sin(ang));const r=9+j%7;picPath([[xx-r,yy],[xx+3,yy-r],[xx+r,yy-2],[xx+r-4,yy+7],[xx-2,yy+9]],rgb(cs[j%6],alpha));}
   }else if(cut==='jade'){
     for(let j=0;j<37;j++)glow(-85+(j*27)%170,-70+(j*49)%140,15+j%8,j%2?lit:deep,.22);
   }else{
     ctx.save();ctx.translate(-7,-2);ctx.scale(1,.71);ring(0,0,74,67,rgb('#f6b5d7',.5),13,-.3,.1,2.5);ring(0,0,67,58,rgb('#d8f2fa',.50),10,-.42,3.2,5.25);ctx.restore();
   }
   glow(-31+Math.sin(t)*13,-41,42,'#ffffff',.53);ctx.restore();shape();ctx.strokeStyle=rgb(lit,.64);ctx.lineWidth=2;ctx.stroke();
   if(cut==='jade'){ctx.beginPath();ctx.ellipse(0,0,32,25,0,0,TAU);ctx.fillStyle='#0b1719';ctx.fill();ctx.strokeStyle=rgb(lit,.71);ctx.lineWidth=3;ctx.stroke();}
 }else if(cut==='cluster'||cut==='prism'||cut==='obsidian'){
   const crystal=(ox,oy,s,tilt)=>{ctx.save();ctx.translate(ox,oy);ctx.rotate(tilt);const h=s*2.2;
   const contours=cut==='obsidian'?[[-s,22],[-s*.68,-h*.32],[s*.16,-h],[s*.85,-h*.48],[s*.95,-13],[s*.12,36]]:[[-s,25],[-s,-h*.60],[0,-h],[s,-h*.63],[s,20],[0,42]];
   const g=ctx.createLinearGradient(-s,28,s,-h);g.addColorStop(0,deep);g.addColorStop(.57,body);g.addColorStop(1,lit);picPath(contours,g,rgb(lit,.76),1.9);
   picPath([[0,42],[0,-h*.48],[s,-h*.63],[s,20]],rgb(deep,.48),rgb(lit,.35));picPath([[-s,-h*.60],[0,-h],[0,-h*.48]],rgb(lit,.5),rgb(lit,.38));
   for(let n=0;n<9;n++){let yy=-h*.53+n*h*.053;if(cut==='obsidian')bez(-s*.67,yy,-s*.2,yy-14,s*.21,yy-7,s*.60,yy+6,rgb(lit,.20),1);else textureLine(-s*.86,yy,0,yy+13,rgb(lit,.23));}ctx.restore();};
   if(cut==='obsidian')crystal(0,47,93,.16);else{crystal(-76,69,36,-.45);crystal(72,62,37,.35);crystal(5,49,54,.05);}
 }else{
   const base=cut==='step'?[[-.68,-.76],[.68,-.76],[1,-.43],[1,.43],[.68,.76],[-.68,.76],[-1,.43],[-1,-.43]]:cut==='cushion'?[[-.61,-.80],[.61,-.80],[.94,-.55],[1,0],[.87,.58],[.61,.80],[-.61,.80],[-.94,.55],[-1,0],[-.87,-.58]]:Array.from({length:16},(_,i)=>[Math.cos(i*TAU/16),Math.sin(i*TAU/16)*(cut==='oval'?.69:.93)]);
   const outer=base.map(([a,b])=>[110*a,110*b]),inner=base.map(([a,b])=>[66*a,66*b]);const g=ctx.createLinearGradient(-88,-93,98,72);g.addColorStop(0,lit);g.addColorStop(.45,body);g.addColorStop(1,deep);
   picPath(outer,body,rgb(lit,.76),2.4);
   for(let i=0;i<outer.length;i++){const j=(i+1)%outer.length, bright=(Math.sin(i*2.17+t*.75)+1)/2;
     picPath([outer[i],outer[j],inner[j],inner[i]],rgb(bright>.60?lit:deep,.22+bright*.62),rgb(lit,.35),.85);
     if(cut!=='step')picPath([outer[i],[(outer[i][0]+outer[j][0])/2,(outer[i][1]+outer[j][1])/2],inner[i]],rgb(i%3?deep:lit,.35),rgb(lit,.23));
   }
   picPath(inner,g,rgb(lit,.64),1.4);
   if(cut==='step')for(let n=0;n<3;n++){const h=1-n*.095;picPath(inner.map(([x,y])=>[x*h,y*h]),'transparent',rgb(lit,.52-n*.09),1.4);}
   for(let i=0;i<19;i++){const x=-50+(i*31)%100,y=-42+(i*27)%84;textureLine(x,y,x+7+i%3,y-2,rgb(i%3?deep:lit,cut==='step'?.20:.10));}
   if(cut==='round'){const col=['#ff928f','#f6df69','#c8fff9','#a699ff'];for(let i=0;i<4;i++){const xx=-80+i*48,yy=68-((i*31)%57);glow(xx,yy,20,col[i],.32*(.5+.5*Math.sin(t+i)));}}
 }
 ctx.restore();
}
function collectEdition(r,t){
 const entries=['gold','silver','ruby','sapphire','emerald','diamond','pearl'];
 const idx=entries.indexOf(r.key);if(idx<0)return;
 ctx.save();ctx.translate(640,365);ctx.rotate(-.13);
 ctx.fillStyle='rgba(5,10,22,.89)';ctx.strokeStyle=rgb(r.a,.85);ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-74,-79,148,143,12);ctx.fill();ctx.stroke();
 const w=idx>=5?124:108; ctx.strokeStyle=rgb(r.a,.37);ctx.strokeRect(-w/2,-63,w,82);
 if(idx<=1){for(let k=0;k<9;k++)textureLine(-58,35+k*2,58,35+k*2,rgb(r.b,.35));}
 if(idx>=5){textureLine(-61,-29,61,-29,rgb(r.b,.46),2);ctx.fillStyle=rgb(r.b,.65);ctx.fillRect(-17,-28,34,4);}
 ctx.fillStyle=r.a;ctx.textAlign='center';ctx.font='bold 13px monospace';ctx.fillText(r.key.toUpperCase()+' VERSION',0,-5);
 ctx.fillStyle='#dce4f2';ctx.font='10px monospace';ctx.fillText(idx<2?'JOHTO':idx<5?'HOENN':'SINNOH',0,11);ctx.restore();
}
function jagged(t,r,front){
 const black=r.key==='blackkyurem',white=r.key==='whitekyurem';
 if(!front){const f=ctx.createLinearGradient(0,112,0,533);f.addColorStop(0,'#080b14b9');f.addColorStop(.56,'#101b337d');f.addColorStop(1,'#040913e8');ctx.fillStyle=f;ctx.fillRect(480,0,720,600);}
 for(let i=0;i<(front?12:9);i++){
   const x=front?498+i*66:528+i*88, bottom=front?610:474, h=(front?123:178)+(i*79)%173, lx=x+((i*33)%84)-34;
   const edge=black?'#4aafff':white?'#baf6ff':'#8fdbfb',body=i%2?'#273f67':'#0b1228';
   const pts=[[x-52,bottom],[x-19,bottom-h*.67],[lx,bottom-h],[x+33,bottom-h*.32],[x+53,bottom]];
   const gr=ctx.createLinearGradient(lx,bottom-h,x+31,bottom);gr.addColorStop(0,rgb(edge,.92));gr.addColorStop(.36,body);gr.addColorStop(1,'#060a14');
   picPath(pts,gr,rgb(edge,.47),1.5);
   picPath([[lx,bottom-h],[x+3,bottom-h*.47],[x+53,bottom],[x+8,bottom]],rgb(edge,.19),rgb(edge,.55),.81);
   const bend=bottom-h*.20;
   path([[x-31,bend+19],[x-13,bend-8],[x+2,bend+2],[x+23,bend-42]],rgb(i%2&&white?'#ffa865':edge,.37+.22*Math.sin(t+i)),1.2);
 }
 if(front)for(let i=0;i<28;i++){
   const v=(i*.079+t/(TAU*.75))%1;const x=1200-v*730,y=152+((i*109)%447)+v*55;
   textureLine(x,y,x+35+(i%4)*14,y-12,rgb(i%3?'#deefff':'#73baff',Math.sin(v*Math.PI)*.58),1.15);
 }
}
function device(r,t){
 const x=867,y=303, ds=r.key==='crimsonblack'||r.key==='cobaltblack', dsi=r.key==='metallicrose'||r.key==='bronzexl'||r.key==='blackwhitedsi';
 const pale=r.key==='superfamicom',galaxy=r.key==='galaxystyle';
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*.53)*.08-.18);
 const rect=(x,y,w,h,rad,f,o)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,rad);ctx.fillStyle=f;ctx.fill();ctx.strokeStyle=o;ctx.lineWidth=2;ctx.stroke();};
 for(const pos of [-185,8]){
   const g=ctx.createLinearGradient(-167,pos,185,pos+159);g.addColorStop(0,rgb(r.a,.96));g.addColorStop(.22,pale?'#c7c8cc':'#252937');g.addColorStop(.64,pale?'#a9afb8':'#101523');g.addColorStop(1,rgb(r.a,.94));
   rect(-184,pos,368,169,15,g,rgb(r.a,.87));rect(-155,pos+9,310,149,8,pale?'#323842':'#0d1019',rgb(r.b,.45));rect(-109,pos+21,218,120,5,'#120f1d',rgb(r.b,.33));
   ctx.save();ctx.beginPath();ctx.roundRect(-107,pos+23,214,116,4);ctx.clip();
   const game=ctx.createLinearGradient(-105,pos,100,pos+133);game.addColorStop(0,galaxy?'#3a255c':'#122434');game.addColorStop(.50,rgb(r.a,.56));game.addColorStop(1,'#07111c');ctx.fillStyle=game;ctx.fillRect(-109,pos+19,217,122);
   if(galaxy)for(let i=0;i<25;i++){const xx=-102+i*61%205,yy=pos+28+i*53%109;glow(xx,yy,2+i%4,r.b,.57);}
   else for(let i=0;i<12;i++){const xx=-106+(i*47)%212,yy=pos+28+(i*17)%107;ctx.fillStyle=rgb(r.a,.25+i%4*.09);ctx.fillRect(xx,yy,22,3);}
   const scan=(t*.18%1)*126;ctx.fillStyle=rgb(r.b,.34);ctx.fillRect(-109,pos+15+scan,217,4);ctx.restore();
 }
 rect(-175,-15,350,22,7,pale?'#8f929a':'#151c25',rgb(r.a,.7));
 if(dsi||!ds){ctx.fillStyle='#070b13';ctx.beginPath();ctx.arc(0,-171,5,0,TAU);ctx.fill();ring(0,-171,5,5,rgb(r.b,.62));}
 for(const side of [-1,1])for(let i=0;i<12;i++){ctx.fillStyle=rgb(r.b,.48);ctx.beginPath();ctx.arc(side*(129+i%3*6),-117+Math.floor(i/3)*6,1.55,0,TAU);ctx.fill();}
 rect(-159,77,41,12,3,'#373d48','#212834');rect(-144,62,12,42,3,'#373d48','#212834');
 for(let i=0;i<4;i++){const ang=i*TAU/4;const xx=139+14*Math.cos(ang),yy=70+14*Math.sin(ang),col=pale?['#3d74c6','#e4b742','#37a264','#d45053'][i]:'#454958';ring(xx,yy,7,7,rgb(r.b,.64),1.1);ctx.fillStyle=col;ctx.beginPath();ctx.arc(xx,yy,6,0,TAU);ctx.fill();}
 if(!ds&&!dsi){ring(-139,48,16,16,'#909aa6',6);glow(151,39,8,r.b,.62);}
 if(r.key==='blackwhitedsi'){rect(-137,189,102,21,4,'#272b34','#666977');rect(-33,189,102,21,4,'#e5e9ef','#a6b1c2');}
 ctx.restore();
}
function upgradeProp(r,t){
 const p=rawProps[r.key],a=r.a,b=r.b;
 if(!p)return;
 const x=860,y=305;
 switch(p){
 case 'wire':{
   const paths=[];
   for(let i=0;i<9;i++){const xx=567+i*62,yy=130+(i%3)*31;
     paths.push([[xx-31,485],[xx-31,418-i*15],[xx-3,393-i*15],[xx-3,yy+52],[xx+30,yy+24],[xx+70,yy+24]]);
     paths.push([[xx-25,487],[xx-25,425-i*15],[xx+3,399-i*15],[xx+3,yy+59],[xx+33,yy+30],[xx+70,yy+30]]);
   }
   for(let i=0;i<paths.length;i++){const line=paths[i];path(line,rgb(i%3?a:b,.39),1.8);for(const [xx,yy] of [line[0],line.at(-1)])ring(xx,yy,4,4,rgb(b,.71),1.1);
     const k=(t*.61+i*.53)%5,j=Math.floor(k),f=k-j;
     glow(lerp(line[j][0],line[j+1][0],f),lerp(line[j][1],line[j+1][1],f),9,a,.72);
   }break;
 }
 case 'antlers':{
   for(const d of [-1,1])for(let i=0;i<3;i++){const y0=415-i*35;const vein=[[x+d*(45+i*12),y0],[x+d*(77+i*20),y0-74],[x+d*(140+i*20),y0-134],[x+d*(155+i*24),y0-199]];
     path(vein,rgb(i%2?a:b,.85),4.6-i);const [xx,yy]=vein[2];path([[xx,yy],[xx+d*58,yy-37],[xx+d*70,yy-70]],rgb(b,.73),2.5);glow(...vein[3],32,a,.34+.18*Math.sin(t+i));}break;
 }
 case 'shell':case 'prism':case 'corona':{
   if(p==='shell')for(let i=0;i<8;i++){const u=i*TAU/8,xx=x+226*Math.cos(u),yy=y+154*Math.sin(u),pts=poly(xx,yy,29,6,.50);picPath(pts,rgb(i%2?a:b,.23+.14*Math.sin(t+i*.6)),rgb(a,.65),2);ring(xx,yy,10,10,rgb(b,.24),1);}
   if(p==='prism'){const cols=['#d9f4ff','#ffc7f0','#9effc8','#b8b9ff','#ffd875'];for(let i=0;i<5;i++)picPath([[818,283],[1198,115+i*78],[1198,135+i*81]],rgb(cols[i],.17+.12*Math.sin(t+i)),rgb(cols[i],.34),1);productGem(['step','#688899','#fffadb','#273448'],t,767,392,.55);}
   if(p==='corona'){ring(x,y,224,192,rgb(a,.66),6,-.03);for(let i=0;i<20;i++){let k=i*TAU/20+t*.11;const sx=x+220*Math.cos(k),sy=y+183*Math.sin(k);bez(sx,sy,sx+27*Math.cos(k),sy+38*Math.sin(k),sx+63*Math.cos(k-.11),sy+76*Math.sin(k-.11),sx+88*Math.cos(k+.23),sy+89*Math.sin(k+.23),rgb(i%3?a:b,.36),2);}}break;
 }
 case 'rock':case 'bombs':case 'storm':case 'root':case 'spire':case 'eclipse':{
   if(p==='rock'||p==='bombs')for(let i=0;i<5;i++){const xx=602+i*124,yy=482+(i%2)*27,h=66+(i*23)%60;picPath([[xx-58,yy],[xx-22,yy-h*.74],[xx+12,yy-h],[xx+49,yy-h*.42],[xx+68,yy]],'#15212d',rgb(i%2?a:b,.64),2);path([[xx+12,yy-h],[xx-4,yy-h*.34],[xx+68,yy]],rgb(a,.39),1.3);}
   if(p==='rock')for(let i=0;i<5;i++)bez(594+i*115,528,563+i*110,455,624+i*125,411,579+i*139,369,rgb(b,.53),3);
   if(p==='bombs')for(let i=0;i<6;i++){const q=(t*.13+i*.211)%1;glow(695+q*318+i*10,547-q*(305-i*13),18,a,.57*Math.sin(q*Math.PI));}
   if(p==='storm')for(let i=0;i<5;i++){const xx=633+i*121;glow(xx,110+(i%2)*39,98,'#3a4255',.85);}
   if(p==='root')for(let i=0;i<5;i++)bez(642+i*92,560,582+i*111,490,801+i*37,458,831+i*16,304,rgb(i%2?a:b,.48),3+i*.4);
   if(p==='spire')for(let i=0;i<4;i++){const xx=657+i*114,h=190+(i%3)*31;picPath([[xx-27,500],[xx-17,500-h],[xx,458-h],[xx+16,500-h],[xx+28,500]],rgb(a,.12),rgb(b,.67),1.5);}
   if(p==='eclipse')for(let i=0;i<6;i++){const ang=i*TAU/6+t*.19;ring(x+Math.cos(ang)*174,y+Math.sin(ang)*146,25,7,rgb(b,.38),2,ang);}
   break;
 }
 case 'blossom':case 'sakura':case 'maple':case 'clover':case 'wheat':case 'tree':case 'canopy':{
   if(p==='wheat'){for(let i=0;i<11;i++){const x0=604+i*54,st=Math.sin(t+i*.37)*9,y0=366+(i*29)%77;bez(x0,562,x0-12,486,x0+23+st,y0+58,x0+st,y0,rgb(a,.75),2);for(let j=0;j<8;j++){let yy=y0+j*9,xx=x0+st+(j%2?8:-6);ctx.fillStyle=rgb(b,.62);ctx.beginPath();ctx.ellipse(xx,yy,8,3,j%2?-.73:.73,0,TAU);ctx.fill();}} break;}
   if(p==='tree'){for(let i=0;i<4;i++){const xx=635+i*143,yy=321+i%2*66;picPath([[xx,yy-99],[xx+85,yy+155],[xx-85,yy+155]],'#15332e',rgb(b,.45));for(let k=0;k<12;k++)glow(xx-50+(k*37)%100,yy-18+(k*29)%151,7+(k%3)*2,k%2?a:b,.58+.25*Math.sin(t+k));}break;}
   if(p==='clover'){for(let i=0;i<9;i++){const xx=583+i*66,yy=450+(i%3)*24;for(let j=0;j<4;j++){const th=j*TAU/4+t*.09;ctx.beginPath();ctx.ellipse(xx+13*Math.cos(th),yy+13*Math.sin(th),15,11,th,0,TAU);ctx.fillStyle=rgb(i%2?a:b,.53);ctx.fill();}}break;}
   const side=p==='canopy'?1:-1;
   bez(1190,183,1000,244,885,162,630,265,rgb('#502b37',.84),15);
   for(let i=0;i<8;i++){const xx=692+i*63,yy=211+i%3*19,d=side*(68+i%2*33);
     bez(xx,yy,xx-24,yy+d*.35,xx-58,yy+d*.65,xx-75,yy+d,rgb('#704754',.85),3.3);
     if(p!=='canopy')for(let j=0;j<4;j++){const th=j*TAU/4+t*.1;ctx.beginPath();ctx.ellipse(xx-75+Math.cos(th)*11,yy+d+Math.sin(th)*11,13,8,th,0,TAU);ctx.fillStyle=rgb(j%2?a:b,.69);ctx.fill();}
   }break;
 }
 case 'coast':case 'surf':case 'ridge':case 'moon':case 'planet':{
   if(p==='moon'||p==='planet'){
     let r0=p==='moon'?127:155;const gr=ctx.createRadialGradient(x-60,y-71,5,x,y,r0*1.24);gr.addColorStop(0,a);gr.addColorStop(.66,rgb(b,.61));gr.addColorStop(1,'#071224');
     ctx.beginPath();ctx.arc(x,y-29,r0,0,TAU);ctx.fillStyle=gr;ctx.fill();if(p==='moon')for(let i=0;i<11;i++)ring(x-74+(i*43)%145,y-94+(i*47)%125,6+i%5*2,5+i%4,rgb(b,.34),1);else ring(x,y-25,225,88,rgb(a,.58),4,-.23);
   }else{
     const yy=p==='coast'?392:p==='ridge'?383:418;
     path([[500,yy+45],[665,yy-10],[740,yy+15],[895,yy-44],[984,yy-8],[1156,yy-81],[1200,yy-57]],rgb(a,.46),2);
     for(let i=0;i<5;i++)bez(535,yy+39+i*23,713,yy+9+i*21,929,yy+76+i*19,1190,yy+31+i*16,rgb(i%2?a:b,.32+.11*Math.sin(t+i)),2.4);
   }break;
 }
 case 'fireworks':case 'flag':case 'ribbon':case 'eggs':case 'pumpkin':case 'coals':case 'crown':{
   if(p==='flag'){for(let i=0;i<7;i++){const v=210+i*24;bez(615,v,780,v-54,1000,v+35,1173,v-13,rgb(i%2?a:'#eff2fb',.47),13);}ctx.fillStyle='rgba(17,47,110,.88)';ctx.fillRect(615,198,223,88);for(let i=0;i<18;i++)glow(628+i%6*36,213+Math.floor(i/6)*25,4,'#fff',.77);}
   if(p==='fireworks')for(let i=0;i<8;i++){const v=(t*.42+i*.119)%1;const xx=590+(i*83)%586,yy=420-v*356;textureLine(xx,yy,xx-8,yy+39,rgb(i%2?a:b,.5*Math.sin(v*Math.PI)),2);}
   if(p==='ribbon'){bez(577,407,734,127,960,528,1184,275,rgb(a,.56),13);bez(577,403,734,123,960,524,1184,271,rgb(b,.75),2);}
   if(p==='eggs')for(let i=0;i<3;i++){const xx=702+i*168, yy=413+i%2*26;ctx.fillStyle=rgb(i%2?a:b,.48);ctx.beginPath();ctx.ellipse(xx,yy,51,74,-.17+i*.13,0,TAU);ctx.fill();bez(xx-45,yy+11,xx-20,yy-32,xx+20,yy+24,xx+45,yy-8,rgb(a,.75),3.6);}
   if(p==='pumpkin')for(let i=0;i<3;i++){const xx=685+i*164, yy=444+i%2*22;glow(xx,yy,97,a,.40+.12*Math.sin(t+i));for(let j=-2;j<=2;j++)ring(xx+j*14,yy,36,42,rgb(a,.44),2);picPath([[xx-22,yy-6],[xx-11,yy-19],[xx,yy-6]],rgb('#ffe5a1',.80));picPath([[xx+5,yy-6],[xx+16,yy-19],[xx+27,yy-6]],rgb('#ffe5a1',.80));}
   if(p==='coals')for(let i=0;i<13;i++){const xx=567+i*49,yy=477+i%3*21;picPath([[xx-16,yy],[xx+1,yy-22],[xx+14,yy-14],[xx+28,yy+14]],'#27181b',rgb(a,.34+.25*Math.sin(t+i)),1.4);}
   if(p==='crown'){for(let i=0;i<5;i++){const xx=636+i*95, yy=320+Math.abs(i-2)*20;productGem(['oval','#6f3a9d',a,'#311d38'],t,xx,yy+37,.20);textureLine(xx,yy+58,xx,yy-53,rgb(a,.52),2);}}
   break;
 }
 }
}
function revision2(r,t,front=false){
 if(LOCKED.has(r.key))return;
 if(ice2.has(r.key)){jagged(t,r,front);return;}
 if(handheld2.has(r.key)){if(!front)device(r,t);return;}
 if(gems2[r.key]){
   if(!front){collectEdition(r,t);return;}
   const version=!!r.art;
   productGem(gems2[r.key],t,version?700:872,version?452:333,version?.60:1.16);
   if(!version&&['quartz','amethyst','obsidian'].includes(r.key))for(let i=0;i<3;i++){const x=660+i*179;ring(x,519,32+i*2,7,rgb(r.b,.44),2.1);}
   return;
 }
 if(!front)upgradeProp(r,t);
}
function revisionReplacesGeneric(r){
 return !LOCKED.has(r.key) && (ice2.has(r.key) || handheld2.has(r.key) || !!gems2[r.key] || ['wire','antlers','shell','prism','corona'].includes(rawProps[r.key]));
}

const KEEP3=new Set([...LOCKED,'ultranecrozma','terapagos','ocean','cosmic']);
const active3=new Set('blackkyurem whitekyurem xerneas solgaleo miraidon crimsonblack cobaltblack metallicrose bronzexl blackwhitedsi galaxystyle superfamicom midnight sakura ember royal forest sunrise'.split(' '));
const cues3={
 blackkyurem:'Freeze Shock: charge travels through the ice, converges, then runs along the fractures as a cold blue flash.',
 whitekyurem:'Ice Burn: hot light fights its way up through glazed ice; venting steam meets cold, lateral snow.',
 xerneas:'Geomancy: light rises out of forest roots, climbs into the antlers, and separates into spectral bands.',
 solgaleo:'Sunsteel Strike: a moving line of sunlight burns along the corona and lights the silhouette from behind.',
 miraidon:'Electro Drift: paired traces converge and accelerate along the road under Miraidon, then climb into its lighting.',
 crimsonblack:'Close-up of two polarized screens. One glossy crimson reflection, one charcoal shadow.',
 cobaltblack:'A colder cobalt specular band crosses the dark glass and reveals the screen’s pixel lattice.',
 metallicrose:'Rose-metal reflections bloom softly across the larger DSi XL glass and its inset edge.',
 bronzexl:'Bronze reflections follow a fine brushed surface. The sweep turns warm at grazing angles.',
 blackwhitedsi:'Two finishes in one sheet: black glass catches a sharp edge; white glass blooms around it.',
 galaxystyle:'The Galaxy finish is reflected in the screen coating. Tiny stars move under the sheen, not on a floating console.',
 superfamicom:'Warm gray glass, with the classic four button colors passing through the coating as reflections.',
 midnight:'A cool, cratered moon drifts behind three cloud layers over a restrained horizon.',
 sakura:'Blossoms cluster around the branch, with five-petal flowers up close and loose petals carried across the valley.',
 ember:'A rough coal bed breathes from underneath. Small incandescent cracks brighten before sparks rise.',
 royal:'A gold filigree tiara under crown-jewel lighting: sapphire, ruby, and pearl catch the same moving beam differently.',
 forest:'Mossy woodland foreground with moving light shafts, layered ferns, and intermittent pollen caught in the light.',
 sunrise:'The sun emerges behind overlapping mountain ridges, casting warm reflection into a cooler foreground.'
};
const hardware3={
 crimsonblack:[1.01,-.16,'#e52b4d','#f19caf','#050910'],
 cobaltblack:[1.00,-.13,'#2c64c8','#82c8ff','#030810'],
 metallicrose:[1.12,-.08,'#ce729a','#f8d7dc','#251726'],
 bronzexl:[1.11,-.07,'#b58456','#fbd7a4','#20190e'],
 blackwhitedsi:[1.03,-.11,'#aab3c6','#f6f8fd','#06080d'],
 galaxystyle:[1.06,-.10,'#6039a6','#a5aeff','#080f2e'],
 superfamicom:[1.04,-.07,'#b3b0ac','#fff2d0','#2a2b32']
};
function rr3(x,y,w,h,rad){ctx.beginPath();ctx.roundRect(x,y,w,h,rad);}
function fill3(x,y,w,h,rad,fill,stroke){rr3(x,y,w,h,rad);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.lineWidth=1.5;ctx.strokeStyle=stroke;ctx.stroke();}}
function screens3(r,t){
 const [size,tilt,hue,shine,black]=hardware3[r.key];const pair=r.key==='blackwhitedsi',bronze=r.key==='bronzexl',galaxy=r.key==='galaxystyle',fami=r.key==='superfamicom';
 ctx.save();ctx.translate(886,308);ctx.rotate(tilt+Math.sin(t*.38)*.021);ctx.scale(size,size);
 for(let j=0;j<2;j++){
   const x=-296-j*8,y=-266+j*261,w=615,h=249,c=j&&pair?'#e4e7eb':hue;
   const glass=ctx.createLinearGradient(x,y,x+w,y+h);glass.addColorStop(0,black);glass.addColorStop(.30,rgb(c,.74));glass.addColorStop(.53,black);glass.addColorStop(.84,rgb(c,.65));glass.addColorStop(1,black);
   ctx.shadowColor=rgb(c,.45);ctx.shadowBlur=27;
   fill3(x,y,w,h,25,glass,rgb(shine,.56));ctx.shadowBlur=0;
   rr3(x+7,y+7,w-14,h-14,18);ctx.save();ctx.clip();
   for(let l=0;l<52;l++)textureLine(x+8,y+10+l*4.7,x+w-7,y+10+l*4.7,rgb(l%6===0?shine:'#01030a',bronze?.22:.11),bronze?1.1:.62);
   for(let l=0;l<90;l++)textureLine(x+13+l*6.45,y+6,x+13+l*6.45,y+h-6,rgb(shine,.038),.68);
   if(galaxy)for(let k=0;k<42;k++){const px=x+(k*183)%w,py=y+(k*43)%h;glow(px,py,3+k%4,k%3?shine:'#b6e9f9',.38+.19*Math.sin(t*.51+k));}
   if(fami){const palette=['#397bd8','#d74b5d','#49ae77','#f5ca52'];for(let k=0;k<4;k++)glow(x+225+k*85+Math.sin(t*.91+k*.4)*42,y+h-16,153,palette[k],.30);}
   const offset=x+147+(Math.cos(t*.34+j*.91)+1)*174;
   const sheen=ctx.createLinearGradient(offset-133,y,offset+116,y+32);
   sheen.addColorStop(0,rgb(shine,0));sheen.addColorStop(.34,rgb(c,.20));sheen.addColorStop(.53,rgb(shine,j&&pair?.52:.37));sheen.addColorStop(.58,rgb(shine,.75));sheen.addColorStop(.63,rgb(c,.19));sheen.addColorStop(1,rgb(shine,0));
   ctx.save();ctx.translate(0,y);ctx.transform(1,0,-.49,1,0,0);ctx.fillStyle=sheen;ctx.fillRect(offset-153,-25,285,h+62);ctx.restore();
   bez(x+18,y+26,x+163,y+57,x+404,y+19,x+w-20,y+48,rgb(shine,.34),2);
   ctx.restore();textureLine(x+36,y+h-4,x+w-34,y+h-4,rgb(shine,.42),1.5);
 }
 ctx.restore();
}
function marble3(x,y,s,a,b,t){
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t)*.08);
 const grad=ctx.createLinearGradient(-s,-s,s,s);grad.addColorStop(0,a);grad.addColorStop(.48,b);grad.addColorStop(1,'#23334b');
 picPath([[-s*.94,s*.43],[-s*.56,-s*.47],[s*.38,-s],[s*.89,s*.27],[s*.41,s*.86],[-s*.62,s*.91]],grad,rgb(a,.51),1.5);
 picPath([[-s*.56,-s*.47],[s*.05,s*.18],[s*.38,-s]],rgb(a,.33),rgb(a,.47),.8);
 picPath([[s*.05,s*.18],[s*.89,s*.27],[s*.41,s*.86]],rgb(b,.65),rgb(a,.40),1);
 ctx.restore();
}
function electricity3(points,t,a,b,width=2){ctx.save();ctx.shadowColor=a;ctx.shadowBlur=14;path(points,rgb(a,.7),width+2);ctx.shadowBlur=0;path(points,rgb(b,.50+.4*Math.abs(Math.sin(t))),width*.55);ctx.restore();}
function legendary3(r,t,front){
 const x=856,y=298,key=r.key;
 if(key==='blackkyurem'||key==='whitekyurem'){
   const hot=key==='whitekyurem',color=hot?'#ffad68':'#6cafea',core=hot?'#ffe3ad':'#c5edff';
   if(!front){
     const g=ctx.createLinearGradient(489,70,1200,500);g.addColorStop(0,'#060a14b8');g.addColorStop(.61,hot?'#291c28a8':'#081729d4');g.addColorStop(1,'#03060ff0');ctx.fillStyle=g;ctx.fillRect(489,0,711,600);
     for(let i=0;i<9;i++){const xx=555+i*79,yy=444+i%3*19;marble3(xx,yy,79+i%3*9,hot?'#c8e9fa':'#5488bc','#0c1a32',t+i*.2);}
   }
   if(front){
     for(let q=0;q<4;q++){const pts=[];for(let j=0;j<9;j++)pts.push([496+j*89,488+(q*23)-Math.sin(j*1.82+q)*36-(j%2)*8]);electricity3(pts,t+q,hot&&q%2?'#ffa678':color,core,hot?1.9:2.7);}
     for(let i=0;i<19;i++){const u=(t*.22+i*.117)%1,px=516+(i*83)%682,py=563-u*(hot?232:126);if(hot)glow(px+Math.sin(u*5+i)*26,py,38,core,.22*Math.sin(u*Math.PI));else textureLine(px-u*106,py,px+33-u*106,py-11,rgb(core,.48*Math.sin(u*Math.PI)),1.3);}
   }return;
 }
 if(key==='xerneas'){
   const palette=['#bff586','#71e0f1','#bba4fe','#fbb8e1','#fff1a1'];
   if(!front)for(let i=0;i<5;i++){const col=palette[i];const y0=565-i*13;bez(520+i*145,y0-4,693+i*93,y0-47,836+i*9,525,856,467,rgb(col,.53+.20*Math.sin(t+i)),2.2);
     for(const side of [-1,1]){const endX=x+side*(135+i*24),endY=126-i*9;bez(x+side*39,291,x+side*(116+i*11),260,endX-side*18,endY+71,endX,endY,rgb(col,.49+i*.06),4.8-i*.60);glow(endX,endY,32,col,.28+.16*Math.sin(t+i));}}
   else for(let j=0;j<16;j++){const u=(t*.17+j*.21)%1,xx=560+(j*47)%600,yy=560-u*(260+(j%8)*31);ring(xx,yy,3.7,3.7,rgb(palette[j%5],Math.sin(u*Math.PI)*.60),1.55);}
   return;
 }
 if(key==='solgaleo'){
   if(!front){glow(x-45,y,295,'#ff8c49',.65);ctx.beginPath();ctx.arc(x,y,167,0,TAU);ctx.fillStyle='#823d23';ctx.fill();
     for(let i=0;i<36;i++){let k=i*TAU/36;const sx=x+165*Math.cos(k),sy=y+165*Math.sin(k),amp=34+25*Math.sin(t*1.5+i),col=i%3?'#ffd678':'#fff3bf';
       bez(sx,sy,sx+amp*Math.cos(k-.10),sy+amp*Math.sin(k-.10),sx+amp*Math.cos(k+.50),sy+amp*Math.sin(k+.50),sx+76*Math.cos(k+.17),sy+76*Math.sin(k+.17),rgb(col,.45),2.7);}
     ring(x,y,168,168,'#ffdb92',3);}
   else{const xx=664+(Math.cos(t*.74)+1)*219;glow(xx,437,63,'#fff0b4',.41);bez(551,454,702,474,969,407,1190,447,rgb('#ffc15e',.42),2);}
   return;
 }
 if(key==='miraidon'&&!front){
   const tbl=[];for(let i=-6;i<=6;i++){const x2=858+i*26;tbl.push([[x2,270],[x2+15,333],[857+i*41,400],[857+i*82,529],[857+i*106,600]]);}
   for(let j=0;j<tbl.length;j++){const p=tbl[j];path(p,rgb(j%2?'#80f7f2':'#bf95ff',.49),1.7);const u=(t*.57+j*.31)%4,index=Math.floor(u),f=u-index;const xx=lerp(p[index][0],p[index+1][0],f),yy=lerp(p[index][1],p[index+1][1],f);glow(xx,yy,13+j%3*2,j%2?'#7bffed':'#b595ff',.69);}
   for(let k=0;k<4;k++)ring(x,390+k*30,86+k*38,32+k*5,rgb(k%2?'#8cf4fa':'#d3a9ff',.52-k*.07),2,-.16,t*.43+k,t*.43+k+4.2);
 }else if(key==='miraidon'&&front)glow(850+(Math.sin(t)*82),443,46,'#8df5ff',.32);
}
function signature3(r,t,front){
 const x=858,y=300,k=r.key,a=r.a,b=r.b;
 if(k==='midnight'){
   if(front){for(let j=0;j<22;j++){const xx=567+j*83%583,yy=66+j*197%359,o=.34+.16*Math.sin(t+j);textureLine(xx-2,yy,xx+2,yy,rgb('#cde9fd',o));textureLine(xx,yy-2,xx,yy+2,rgb('#cde9fd',o));}return;}
   const mx=969+Math.sin(t*.22)*13,my=180,rad=98;glow(mx,my,175,'#a6c8eb',.39);
   ctx.save();ctx.beginPath();ctx.arc(mx,my,rad,0,TAU);ctx.clip();
   const lunar=ctx.createRadialGradient(mx-26,my-42,2,mx,my,rad*1.15);lunar.addColorStop(0,'#f6f8ec');lunar.addColorStop(.63,'#bacbe1');lunar.addColorStop(1,'#637d9b');ctx.fillStyle=lunar;ctx.fillRect(mx-rad,my-rad,2*rad,2*rad);
   for(let i=0;i<29;i++){const cx=mx-88+(i*41)%176,cy=my-86+i*67%172,rr=4+i%7*2;ring(cx,cy,rr,rr*.77,'#7186a4a8',1.4);glow(cx+3,cy+3,rr,'#4c597b',.45);}ctx.restore();
   for(let i=0;i<4;i++){const xx=646+i*131+Math.sin(t*.28+i)*93,yy=380+i*30;bez(xx-199,yy,xx-42,yy-42,xx+111,yy+16,xx+280,yy-9,rgb(i%2?a:b,.18),18+i*3);}
   return;
 }
 if(k==='sakura'){
   const flower=(xx,yy,size,turn,fade=1)=>{ctx.save();ctx.translate(xx,yy);ctx.rotate(turn);for(let j=0;j<5;j++){const a=j*TAU/5;ctx.beginPath();ctx.ellipse(Math.cos(a)*size*.57,Math.sin(a)*size*.57,size*.58,size*.31,a,0,TAU);ctx.fillStyle=rgb(j%3?'#ffadc6':'#ffe9ef',fade*.85);ctx.fill();}glow(0,0,size*.6,'#f76398',fade*.71);ctx.restore();};
   if(front){for(let i=0;i<17;i++){const u=(t*.14+i*.087)%1;const xx=1210-u*644,yy=101+((i*71)%400)+Math.sin(u*4+i)*43;ctx.save();ctx.translate(xx,yy);ctx.rotate(u*6+i);ctx.beginPath();ctx.ellipse(0,0,7+i%4,4,0,0,TAU);ctx.fillStyle=rgb(i%2?'#ffb8cf':'#ffe0eb',Math.sin(u*Math.PI)*.75);ctx.fill();ctx.restore();}return;}
   bez(1216,178,1025,242,853,84,624,270,'#4e2f43',19);bez(1216,174,1025,233,853,83,624,267,'#8f5c6c',3.4);
   for(let i=0;i<10;i++){const xx=654+i*56,yy=203+Math.sin(i*.81)*32,end=yy-64-(i*29)%45;bez(xx,yy,xx+3,yy-26,xx-29,end+18,xx-46,end,'#6f4557',4);for(let j=0;j<5;j++){flower(xx-55+(j*23)%68,end-19+(j*19)%56,10+(i+j)%6,Math.sin(t+i)*.105+j);}}
   return;
 }
 if(k==='ember'){
   if(!front){const g=ctx.createLinearGradient(0,350,0,610);g.addColorStop(0,'#130b1100');g.addColorStop(.45,'#2c1212');g.addColorStop(1,'#08080f');ctx.fillStyle=g;ctx.fillRect(497,340,703,260);glow(900,526,160,'#ef621b',.70);
     for(let i=0;i<24;i++){const xx=533+(i*71)%673,yy=444+i*53%153;const coals=[[xx-32,yy+22],[xx-24,yy],[xx-4,yy-17],[xx+26,yy-14],[xx+33,yy+9],[xx+10,yy+26]];picPath(coals,i%2?'#23151b':'#2e1c20',rgb(i%3?'#ff7428':'#f7b05c',.58+.24*Math.sin(t*.96+i)),1.4);path([coals[0],[xx+3,yy+2],coals[2]],rgb('#ffb155',.42),1.3);}
   }else for(let i=0;i<24;i++){const u=(t*.24+i*.095)%1,px=596+(i*137)%536+u*62,py=559-u*(173+(i%4)*65);glow(px,py,4+i%3,i%3?'#ff8a3f':'#ffd086',Math.sin(u*Math.PI)*.64);}return;
 }
 if(k==='royal'){
   if(front){const q=(Math.cos(t*.52)+1)*142,px=700+q;glow(px,306+(q*.11),42,'#fff0be',.53);return;}
   ctx.save();ctx.translate(x,329);ctx.rotate(-.10);
   const gold=ctx.createLinearGradient(-189,-107,197,84);gold.addColorStop(0,'#714415');gold.addColorStop(.23,'#f7d895');gold.addColorStop(.41,'#966328');gold.addColorStop(.58,'#ffefbd');gold.addColorStop(1,'#7d4919');
   const top=[[-190,-48],[-151,10],[-119,-55],[-77,1],[0,-102],[76,0],[120,-57],[155,11],[190,-48],[163,99],[-163,99]];picPath(top,gold,'#fce2a5',2.5);
   fill3(-161,69,322,33,11,gold,'#fff1bc');
   const stones=[['oval','#174b9c','#aeccff','#0a214d'],['pearl','#dfc1bb','#fff3e1','#72515b'],['oval','#8c243e','#ffadc0','#410d23']];
   for(let i=0;i<7;i++){const xx=(i-3)*45,yy=50-35*(1-Math.abs(i-3)/3);productGem(stones[i%3],t,xx,yy,i===3?.25:.14);ring(xx,yy,i===3?25:17,16,'#f9d288',1.4);}
   ctx.restore();return;
 }
 if(k==='forest'){
   for(let j=0;j<8;j++){const xx=520+j*101,th=69+(j*67)%121,bottom=(front?618:511);const tree=[[xx-22,bottom],[xx-4,th+78],[xx+21,th+15],[xx+33,th+71],[xx+51,bottom]];if(j%2===Number(front))picPath(tree,front?'#142d33':'#243e3b',rgb(b,.29),1);
   if(front&&j>0){const yy=565+(j%3)*16;for(let n=0;n<6;n++){const tx=xx+n*12,ty=yy-n*15;bez(tx,ty,tx-21,ty-22,tx-40,ty-21,tx-41,ty-32,rgb(a,.67),2.6);bez(tx,ty,tx+18,ty-16,tx+27,ty-23,tx+34,ty-32,rgb(b,.53),2.2);}}}
   if(!front)for(let i=0;i<4;i++){const xx=673+i*139+Math.sin(t*.36+i)*19;picPath([[xx-31,34],[xx+8,44],[xx-110,516],[xx-210,537]],rgb(i%2?a:b,.11+.05*Math.sin(t+i)));}
   return;
 }
 if(k==='sunrise'){
   if(!front){const sx=930,sy=281-Math.sin(t*.30)*16;glow(sx,sy,229,'#ffb577',.67);ctx.beginPath();ctx.arc(sx,sy,106,0,TAU);ctx.fillStyle='#ffe2aa';ctx.fill();
      for(let i=0;i<5;i++){const yy=337+i*42,da=i*17;
        picPath([[430,yy+78],[574,yy+11],[673,yy+44],[813,yy-25],[920,yy+53],[1073,yy+8],[1200,yy-11],[1200,600],[430,600]],rgb(i%2?'#362a4d':'#252c45',.60+i*.07),rgb(i%2?'#d78d76':'#d19a91',.38),1.4);
        bez(538,yy+54,701,yy-8,1000,yy+84,1193,yy+32,rgb('#ffc2a0',.10+Math.sin(t*.23+da)*.03),6+i);
      }
   }else for(let i=0;i<3;i++){const px=718+i*55+Math.sin(t*.40)*31,py=256+i%2*13;bez(px-12,py-5,px-5,py-11,px-2,py-2,px,py,rgb('#423951',.82),1.7);bez(px,py,px+3,py-4,px+7,py-8,px+12,py-5,rgb('#423951',.82),1.7);}
 }
}
function r3Art(r,t,front=false){
 if(!active3.has(r.key))return;
 if(hardware3[r.key]){if(!front)screens3(r,t);return;}
 if(r.group==='Legendary Pokemon'){legendary3(r,t,front);return;}
 signature3(r,t,front);
}

const KEEP4=new Set([...KEEP3,'xerneas','miraidon']);
const pending4=new Set([...active3].filter(k=>!KEEP4.has(k)));
const hand4=new Set(Object.keys(hardware3));
const glass4={
 crimsonblack:{c:'#e74668',h:'#ffc5ca',slant:.43,speed:1,spread:119,body:.085,peak:.17,note:'A narrow crimson reflection crosses the existing banner. The black areas and artwork remain visible.'},
 cobaltblack:{c:'#3b78e5',h:'#a2ceff',slant:.49,speed:.93,spread:127,body:.083,peak:.17,note:'A cooler cobalt reflection crosses the banner, leaving the dark finish readable.'},
 metallicrose:{c:'#dd83ae',h:'#ffd3e3',slant:.38,speed:.85,spread:161,body:.078,peak:.145,note:'A broad rose-metal sheen catches the light gradually. No screen outline is drawn.'},
 bronzexl:{c:'#c38b57',h:'#f9d9a6',slant:.27,speed:.82,spread:151,body:.084,peak:.15,note:'A warm bronze reflection widens at the edge and fades cleanly back into the original art.'},
 blackwhitedsi:{c:'#8996a9',h:'#f8f9ff',slant:.41,speed:.88,spread:141,body:.035,peak:.17,note:'Neutral silver light skims the black and white artwork; the light side diffuses it and the dark side stays charcoal.'},
 galaxystyle:{c:'#8861db',h:'#c4b8fa',slant:.52,speed:.77,spread:151,body:.085,peak:.15,note:'Periwinkle at the leading edge, violet behind it. The stars are the ones already in the original Galaxy banner.'},
 superfamicom:{c:'#bdb4aa',h:'#fff4db',slant:.32,speed:.86,spread:147,body:.062,peak:.14,note:'Warm gray glass with faint hints of the original controller colors at the passing edge.'}
};
let showSheen4=true;
function sheen4(r,t){
 const p=glass4[r.key];
 if(!p||!showSheen4)return;
 ctx.save();ctx.globalCompositeOperation='screen';
 const wash=ctx.createLinearGradient(145,390,1145,253);
 wash.addColorStop(0,rgb(p.c,0));wash.addColorStop(.34,rgb(p.c,p.body*.48));wash.addColorStop(.82,rgb(p.c,p.body));wash.addColorStop(1,rgb(p.c,p.body*.66));
 ctx.fillStyle=wash;ctx.fillRect(0,0,W,H);
 const u=((t/(TAU*1.7))*p.speed+.55)%1;
 const moving=-380+u*2170;
 const weight=Math.min(1,u*8,(1-u)*8);
 ctx.transform(1,0,-p.slant,1,0,0);
 const band=ctx.createLinearGradient(moving-p.spread,0,moving+p.spread,0);
 band.addColorStop(0,rgb(p.c,0));band.addColorStop(.24,rgb(p.c,.035*weight));
 band.addColorStop(.49,rgb(p.c,p.peak*.75*weight));band.addColorStop(.56,rgb(p.h,p.peak*weight));
 band.addColorStop(.68,rgb(p.c,p.peak*.49*weight));band.addColorStop(1,rgb(p.c,0));
 ctx.fillStyle=band;ctx.fillRect(moving-p.spread,-10,p.spread*2,H+20);
 if(r.key==='superfamicom'){
   const cols=['#d86a75','#467fc3','#edc65d','#5baa7c'];
   for(let i=0;i<4;i++){const y=H*.35+i*41,xx=moving-(i*26);glow(xx,y,82,cols[i],weight*.09);}
 }
 if(r.key==='bronze'||r.key==='bronzexl')for(let i=0;i<31;i++){const y=71+i*14;textureLine(moving-89,y,moving+87,y,rgb(p.h,weight*.030),.62);}
 ctx.restore();
}

const KEEP5=new Set([...KEEP4,'crimsonblack','cobaltblack','metallicrose','bronzexl','galaxystyle','superfamicom']);
const pending5=new Set([...pending4].filter(k=>!KEEP5.has(k)));
const copy5={
 blackkyurem:'Freeze Shock: a dark ice wall cracks in a blue sequence. The charge travels through visible fault lines rather than drawing over the Pokémon.',
 whitekyurem:'Ice Burn: soft orange light rises from a fissure below white-blue ice. Steam trails above the split and fresh spindrift crosses the foot of the scene.',
 solgaleo:'A warm corona dawns behind Solgaleo; rotating short rays and a shaded path make the scene feel lit by a sun, not by floating effects.',
 midnight:'A moonlit lake. Clouds cross the moon, and the reflection breaks into fine ripples on the water.',
 sakura:'A close branch with individual flowers and drifting petals. Much smaller petals cross the valley behind it.',
 ember:'Coals warm from below and separate sparks catch the rising air, then fade rather than blinking out.',
 royal:'A central sapphire stays in focus; velvet, warm lamp light and softer reflections frame the crown.',
 forest:'Near fern fronds sway against still trunks. A beam travels slowly over the understory.',
 sunrise:'Distant birds cross staggered ridgelines. The glow spreads across the valley rather than moving the mountains.',
 blackwhitedsi:'Two real Nintendo DSi systems, shown together: Pokémon Black on the left and Pokémon White on the right. Both lids depict Reshiram and Zekrom. Nintendo’s source photos are retained; only the light sweep moves.'
};
function pairedDSi5(r,t){
 const p=r.pair;if(!p?.length)return;
 const cards=[{x:556,y:177,w:306,h:202,hue:'#a3bad9',panel:'#131726',text:'#edf3ff',label:'BLACK EDITION'},
 {x:876,y:222,w:306,h:202,hue:'#dfd8ef',panel:'#202737',text:'#f5f3f0',label:'WHITE EDITION'}];
 for(let i=0;i<cards.length;i++){
   const c=cards[i], im=image(p[i]);
   ctx.save();ctx.shadowColor='#01040d';ctx.shadowBlur=23;fill3(c.x,c.y,c.w,c.h,17,c.panel,rgb(c.hue,.62));ctx.shadowBlur=0;
   rr3(c.x+6,c.y+6,c.w-12,c.h-40,10);ctx.save();ctx.clip();ctx.fillStyle='#f9fafa';ctx.fillRect(c.x+6,c.y+6,c.w-12,c.h-40);
   fit(im,c.x+8,c.y+7,c.w-16,c.h-42);
   if(showSheen4){
     ctx.globalCompositeOperation='screen';
     const mx=c.x-112+((t/TAU*.48+.53+i*.26)%1)*(c.w+243);
     const sheen=ctx.createLinearGradient(mx-70,c.y,mx+65,c.y+74);
     sheen.addColorStop(0,rgb(c.hue,0));sheen.addColorStop(.50,rgb(c.hue,i?.23:.32));sheen.addColorStop(1,rgb(c.hue,0));
     ctx.fillStyle=sheen;ctx.fillRect(c.x,c.y,c.w,c.h-32);
   }
   ctx.restore();
   ctx.fillStyle=c.text;ctx.font='800 14px ui-monospace, monospace';ctx.textAlign='center';
   ctx.fillText(c.label,c.x+c.w*.5,c.y+c.h-13);
   ctx.restore();
 }
}
function moonLake5(t,front){
 if(!front){
   const grad=ctx.createLinearGradient(470,318,1160,544);grad.addColorStop(0,'#0a162400');grad.addColorStop(.35,'#09182984');grad.addColorStop(.7,'#152c4661');grad.addColorStop(1,'#0c2038ad');ctx.fillStyle=grad;ctx.fillRect(470,340,730,260);
   const crags=[[497,368],[619,348],[653,377],[716,356],[758,366],[843,337],[934,364],[1068,332],[1175,369],[1199,356],[1200,391],[499,392]];
   picPath(crags,'#0d1927','#485c71a3',1.15);
 }else{
   for(let j=0;j<19;j++){
     const d=j/18, yy=391+d*187, mid=969+Math.sin(t*.61+j*.23)*(8+d*66),width=12+d*123+18*Math.sin(t+j*.71);
     bez(mid-width,yy,mid-width*.4,yy-5,mid+width*.37,yy+4,mid+width,yy-2,rgb(j%2?'#aed0f3':'#eff4ff',(.31-d*.13)*(.72+.26*Math.sin(t+j*.8)**2)),1.3+d*2.2);
   }
 }
}
function flowers5(t,front){
 if(front){for(let i=0;i<7;i++){const u=(t*.15+i*.132)%1,x=1167-u*566,y=276+u*211+Math.sin(t*.8+i)*23,a=.55*Math.sin(u*Math.PI);ctx.beginPath();ctx.ellipse(x,y,7+i%2*2,4,t*.76+i,0,TAU);ctx.fillStyle=rgb('#ffe0eb',a);ctx.fill();}return;}
 for(let i=0;i<14;i++){
   const x=655+i*42,y=209+(i*67)%129;
   bez(x,260+Math.sin(i)*45,x+1,y+27,x+15,y+9,x+34,y-9,'#63404b',1.8);
   glow(x+34,y-10,15,'#eba7bd',.29+.1*Math.sin(i+t));
   for(let j=0;j<5;j++){const a=j*TAU/5+i*.19;ctx.beginPath();ctx.ellipse(x+34+7*Math.cos(a),y-10+7*Math.sin(a),5.5,3.4,a,0,TAU);ctx.fillStyle=rgb(j%2?'#f8afd0':'#f7e2e3',.71);ctx.fill();}
 }
}
function emberVeins5(t,front){
 if(front){for(let i=0;i<10;i++){const u=(t*.18+i*.11)%1,x=697+(i*123)%495+Math.sin(u*9+i)*17,y=517-u*(190+(i%3)*43);textureLine(x,y,x-4,y+10,rgb(i%2?'#fdd18c':'#fa8c5b',.56*Math.sin(u*Math.PI)),1.5);}return;}
 for(let i=0;i<4;i++){
   const g=(t*.45+i*.31)%1, x=644+i*147;
   glow(x+23,553,126,'#ff572e',.32+g*.19);
   path([[x-55,593],[x+14,558],[x-2,521],[x+48,492],[x+69,457]],rgb('#ffbe72',.41),2.9);
 }
}
function velvet5(t,front){
 if(front){for(let i=0;i<6;i++){const x=717+i*51,y=403-Math.sin(i*.77)*23;glow(x,y,16,'#f9e0af',.31+.19*Math.sin(t+i));}return;}
 for(let i=0;i<8;i++){const x=520+i*97;bez(x,37,x+58,175,x-60,381,x+16,527,rgb(i%2?'#6b2342':'#36293f',.46),13+i%3*5);}
 const g=ctx.createLinearGradient(570,454,1120,577);g.addColorStop(0,'#240f2b');g.addColorStop(.46,'#693657');g.addColorStop(1,'#190d21');
 ctx.beginPath();ctx.ellipse(862,499,266,74,-.065,0,TAU);ctx.fillStyle=g;ctx.fill();ring(862,497,263,72,'#b68a5663',2,-.065);
}
function grove5(t,front){
 if(!front)return;
 for(let k=0;k<9;k++){const x=539+k*83,bottom=598,y=510+(k*43)%61,sway=Math.sin(t*.70+k*.41)*7;
   bez(x,bottom,x+sway+9,bottom-74,x+sway+5,y+15,x+sway+23,y,rgb('#84b486',.65),2);
   for(let j=0;j<6;j++){const yy=bottom-8-j*10,xx=x+5+Math.sin(j*.24)*11+sway*.56;for(const side of [-1,1]){
      const endx=xx+side*(34-j*3),endy=yy-21;
      bez(xx,yy,xx+side*6,yy-16,endx-side*7,endy-1,endx,endy,rgb(side<0?'#4d8e6f':'#a2c180',.47),2.1);
   }}
 }
}
function dawn5(t,front){
 if(!front)return;
 for(let i=0;i<7;i++){
  const y=397+i*20;const x=642+i*37+Math.sin(t*.25+i*.26)*44;
  bez(x,y,x+162,y-22,x+314,y+19,x+530,y-15,rgb(i%2?'#f0c8a5':'#c1aac5',.15+i*.017),7+i%2*4);
 }
 for(let i=0;i<9;i++){const x=711+i*39+Math.sin(t*.28)*31,y=192+(i*23)%43;
   bez(x-6,y-4,x-2,y-7,x-1,y-3,x,y,'#714852c2',1.25);
   bez(x,y,x+2,y-3,x+4,y-6,x+8,y-4,'#714852c2',1.25);
 }
}
function kyurem5(r,t,front){
 const hot=r.key==='whitekyurem';
 if(!front){
   const x=907,y=437;
   glow(x,y,163,hot?'#fb6f41':'#438ef3',.19+.17*Math.sin(t));
   return;
 }
 for(let j=0;j<10;j++){
   const d=j/9,x=565+j*64,base=594,top=base-50-(j*13)%77,colors=hot?['#c6e3ec','#eddbc9']:['#78baf4','#76d4ff'];
   const gradient=ctx.createLinearGradient(x,top,x+31,base);gradient.addColorStop(0,rgb(colors[j%2],.75));gradient.addColorStop(.41,'#204279a1');gradient.addColorStop(1,'#0e1725');
   picPath([[x-44,base],[x-23,base-56],[x+4,top],[x+34,base]],gradient,rgb(colors[j%2],.43),1.1);
   const h=(t*.28+d)%1;
   if(!hot){const pts=[[x-31,base-3],[x-13,base-20],[x-2,base-16],[x+5,top+30],[x+15,top+19]];
      if(h>.24&&h<.73)electricity3(pts,t,'#639cf8','#daeafa',1.1);}
   else glow(x,base-32-h*59,33,'#ffb074',.28*Math.sin(h*Math.PI));
 }
}
function extra5(r,t,front){
 if(!pending5.has(r.key)||r.key==='blackwhitedsi')return;
 switch(r.key){
 case 'blackkyurem':case 'whitekyurem':kyurem5(r,t,front);break;
 case 'solgaleo':if(front){const v=(t*.25+.34)%1,x=593+v*441;glow(x,470,88,'#ffd89b',Math.sin(v*Math.PI)*.45);bez(520,483,720,497,923,445,1200,465,'#ffda9c5a',2.2);}else glow(957,242,218,'#ffe5a7',.19);break;
 case 'midnight':moonLake5(t,front);break;case 'sakura':flowers5(t,front);break;case 'ember':emberVeins5(t,front);break;
 case 'royal':velvet5(t,front);break;case 'forest':grove5(t,front);break;case 'sunrise':dawn5(t,front);break;
 }
}

const KEEP6=new Set([...KEEP5,'blackwhitedsi']);
const pending6=new Set([...pending5].filter(k=>!KEEP6.has(k)));
const copy6={
 blackkyurem:'Black Kyurem stands inside a glacial cave. A distant flash lights the ice and briefly reaches its armor.',
 whitekyurem:'White Kyurem stands in an alpine pass. Ground-level snow drifts across the rock, and dawn lights the far slope.',
 solgaleo:'Solgaleo stands on a sandstone courtyard. Warm low-angle light settles onto the stone under its paws.',
 midnight:'Moonlight breaks across small ripples on a real-looking mountain lake.',
 sakura:'Wind carries individual petals past a cherry branch and across the garden path.',
 ember:'Heat brightens individual pockets between charred logs and carries sparks upward.',
 royal:'Candlelight flickers beside a gilt throne and catches the red velvet curtains.',
 forest:'Morning light shifts through the trunks and across the ferns on the forest floor.',
 sunrise:'Sunlight strengthens above the ridge as valley fog moves slowly below it.'
};
const warm= (x,y)=>glow(x,y,105,'#ffd9a0',.03+.025*Math.sin(elapsed*.71));
function physical6(r,t){
 const img=image(r.real);
 if(readable(img)){
  ctx.save();ctx.beginPath();ctx.rect(375,0,825,H);ctx.clip();
  const z=Math.max(825/img.naturalWidth,H/img.naturalHeight)*1.03, iw=img.naturalWidth*z,ih=img.naturalHeight*z;
  let x=375+(825-iw)*.5 + 3*Math.sin(t*.65),y=(H-ih)*.5;
  ctx.drawImage(img,x,y,iw,ih);ctx.restore();
 }
 const blend=ctx.createLinearGradient(0,0,1200,0);
 blend.addColorStop(0,'#07101bee');blend.addColorStop(.30,'#07101bff');blend.addColorStop(.32,'#07101bff');blend.addColorStop(.45,'#07101b8c');blend.addColorStop(.62,'#07101b00');blend.addColorStop(1,'#07101b0a');
 ctx.fillStyle=blend;ctx.fillRect(0,0,W,H);
 const scene=r.key;
 lightInScene11(scene,t,false);
 const hue=scene==='blackkyurem'?'#8ec8ff':scene==='whitekyurem'?'#ffe2c3':'#ffdc8c';
 if(r.art){
   const ox=scene==='solgaleo'?669:628, oy=scene==='solgaleo'?117:87;
   ctx.save();ctx.translate(906,483);ctx.scale(1,.18);glow(0,0,200,'#0a1119',.65);ctx.restore();
   ctx.save();ctx.filter=scene==='blackkyurem'?'brightness(.86) saturate(.92)':'brightness(.96) saturate(.92)';
   ctx.shadowColor=rgb(hue,.36);ctx.shadowBlur=11;fit(image(r.art),ox,oy,490,430);ctx.restore();
 }
 ctx.save();ctx.globalCompositeOperation='screen';
 if(scene==='blackkyurem'){
   glow(1020,165,117,'#adceff',.035);
 }else if(scene==='whitekyurem'||scene==='sunrise'){
   const white=scene==='whitekyurem';
   glow(1110,white?230:193,white?231:378,white?'#f8c299':'#ffad70',.09+.05*Math.sin(t));
   for(let j=0;j<(white?6:3);j++){
     ctx.save();ctx.translate(755+88*j+56*Math.sin(t+j*.8),388+j*19);ctx.scale(1,.13);
     glow(0,0,150,white?'#f2f6fb':'#ffe6ca',.07+.04*Math.sin(t+j));ctx.restore();
   }
 }else if(scene==='solgaleo'){
   glow(1174,154,144,hue,.09);
 }else if(scene==='midnight'){
   for(let j=0;j<15;j++){
     const yy=470+j*3.5, x=958+7*Math.sin(t*1.7+j*.56), ww=6+j*.47;
     textureLine(x-ww,yy,x+ww,yy,rgb('#bee0f9',.16+.12*Math.sin(t+j*.71)),.75);
   }
 }else if(scene==='royal'){
   for(const [i,[x,y]] of [[457,256],[512,266],[1145,249],[1170,241]].entries())
     glow(x,y,29,'#f6b35e',.13+.08*Math.sin(t*3+i*1.2)+.03*Math.sin(t*9+i));
 }else if(scene==='forest'){
   ctx.save();ctx.translate(837+22*Math.sin(t*.74),340);ctx.rotate(.47);ctx.scale(.45,1);
   glow(0,0,195,'#e4e5aa',.09+.046*Math.sin(t));ctx.restore();
 }else if(scene==='ember'){
   for(let j=0;j<5;j++)glow(640+j*108,424+41*Math.sin(j*.79),68,'#ff602a',.14+.10*Math.sin(t*1.6+j*.84));
   for(let j=0;j<13;j++){
     const u=(t*.145+j*.077)%1, x=578+(j*131)%555+u*38*Math.sin(j*2.1+u), y=488-u*(118+j%4*43);
     glow(x,y,2.3+j%3,'#ffbe75',Math.sin(u*Math.PI)*.75);
   }
 }
 ctx.restore();
 lightInScene11(scene,t,true);
 if(scene==='sakura'){
   for(let j=0;j<9;j++){
     const u=(t*.124+j/9)%1, x=495+((j*153)%675)+u*97+18*Math.sin(u*11+j),y=112+(j%3)*71+u*290,l=3+j%3*1.5;
     ctx.save();ctx.translate(x,y);ctx.rotate(u*6+j);ctx.globalAlpha=Math.sin(u*Math.PI)*.74;
     ctx.beginPath();ctx.moveTo(-l,0);ctx.bezierCurveTo(-l,-l*.9,l*.4,-l,l,-.4);ctx.bezierCurveTo(l*.3,l*.75,-l*.4,l*.45,-l,0);
     ctx.fillStyle=j%2?'#f6bbc9':'#cd8298';ctx.fill();ctx.restore();
   }
 }
}

const KEEP7=new Set([...KEEP6,'midnight','sakura','ember','royal','forest']);
const pending7=new Set([...pending6].filter(k=>!KEEP7.has(k)));
const copy7={
 solgaleo:'Golden sunbeams fan out between the arches and catch dust above the sandstone. The artwork is unchanged.',
 blackkyurem:'Electricity travels through the upper cave, along the ice floor, and around Black Kyurem. The artwork is unchanged.',
 whitekyurem:'Orange embers rise past White Kyurem and drift in the wind. The artwork is unchanged.'
};
// Each beam is a feathered cone from the same sun, not an opaque wedge.
function sunlight7(t,front){
 const sx=1188,sy=147;
 ctx.save();ctx.beginPath();ctx.rect(501,0,699,H);ctx.clip();ctx.globalCompositeOperation='screen';
 if(!front){
   const rays=[[.05,.07,.24],[.32,.09,.56],[.52,.07,.43],[.72,.10,.59],[.90,.06,.35]];
   for(let i=0;i<rays.length;i++){
     const [angle,spread,gain]=rays[i], a=angle+.018*Math.sin(t*.8+i);
     ctx.save();ctx.translate(sx,sy);ctx.rotate(-a);
     const length=710, w=length*spread;
     const fade=ctx.createLinearGradient(0,0,-length,0);
     fade.addColorStop(0,'#ffe9ae');fade.addColorStop(.35,'#ffd99a');fade.addColorStop(1,'#f6c58300');
     ctx.fillStyle=fade;ctx.filter='blur(5px)';
     ctx.globalAlpha=gain*(.82+.18*Math.sin(t*.92+i*.61));
     ctx.beginPath();ctx.moveTo(2,-5);ctx.lineTo(-length,-w*.56);ctx.lineTo(-length,w*.56);ctx.lineTo(2,5);ctx.closePath();ctx.fill();ctx.restore();
   }
   glow(sx,sy,87,'#ffe8a8',.32+.07*Math.sin(t));
 }else{
   for(let i=0;i<19;i++){
     const u=(t*.10+i*.137)%1,x=670+i*26+26*u,y=224+(i*73)%304-34*u;
     glow(x,y,1.4+i%3*.55,'#ffe7a8',Math.sin(u*Math.PI)*.20);
   }
 }
 ctx.restore();
}
const ARC7=[
 [[1149,156],[1078,169],[1007,223],[924,210],[860,255],[772,230],[693,258],[617,229]],
 [[655,417],[713,401],[779,424],[842,409],[916,453],[999,424],[1060,446],[1151,414]],
 [[611,513],[691,500],[767,528],[852,507],[935,539],[1012,511],[1098,548],[1195,517]],
 [[798,344],[828,324],[853,346],[889,322],[915,342],[953,326],[986,352]],
 [[958,200],[938,235],[955,264],[929,296],[946,336],[918,372]],
 [[1141,250],[1111,266],[1133,298],[1098,324],[1107,356],[1143,390]],
 [[699,315],[733,303],[759,337],[794,358],[760,383],[773,426]]
];
function blackCharge7(t){
 ctx.save();ctx.beginPath();ctx.rect(558,0,642,H);ctx.clip();ctx.globalCompositeOperation='screen';
 for(let i=0;i<ARC7.length;i++){
   const points=[];
   const row=ARC7[i], v=t*(1+i*.042);
   const pulse=.48+.23*Math.sin(v*2+i*1.9);
   for(let j=0;j<row.length-1;j++){
     const [x,y]=row[j],[nx,ny]=row[j+1],rand=Math.sin(i*3+j*5.416);
     points.push([x,y+Math.sin(v*2+j*2)*5]);
     points.push([x+(nx-x)*.48+rand*5,(y+ny)*.5+rand*(12+7*Math.sin(v+j))]);
   }
   points.push(row.at(-1));
   ctx.globalAlpha=pulse*(i===3?.72:1);
   electricity3(points,t+i,'#5b9bff','#d2f1ff',i<3?2.15:1.55);
   const p=(t*.33+i*.31)%1,k=Math.floor(p*(points.length-2)),a=points[k],b=points[k+1];
   ctx.globalAlpha=.58;glow(a[0],a[1],11,'#81c3ff',.68);
   if(i<4){
     const j=Math.min(points.length-2,3+i), [x,y]=points[j];
     path([[x,y],[x+14,y+(-1)**i*13],[x+12,y+(-1)**i*32],[x+31,y+(-1)**i*48]],'#78acffc0',1.15);
   }
 }
 ctx.restore();
}
function whiteEmbers7(t){
 ctx.save();ctx.beginPath();ctx.rect(502,0,698,H);ctx.clip();ctx.globalCompositeOperation='screen';
 for(let i=0;i<38;i++){
   const u=(t*(.115+i%5*.009)+(i*.61803398875)%1)%1;
   const x=543+(i*143)%576+u*(87+i%4*25)+18*Math.sin(u*8+i);
   const y=495+(i*67)%88-u*(147+(i*97)%282);
   const depth=i%5,l=1.9+depth*.55, a=Math.sin(u*Math.PI)**.95*(.62+depth*.09);
   glow(x,y,l*4.4,i%4?'#ff5924':'#ffc575',a*.65);
   textureLine(x-5-depth,y+3+depth*.95,x,y,rgb('#ff763b',a*.86),l*.71);
   ctx.fillStyle=rgb(i%3?'#ffad63':'#ffe3aa',a);ctx.fillRect(x-l*.5,y-l*.5,l,l);
 }
 ctx.restore();
}

const copy8={
 solgaleo:'Sunlight enters from the upper right, catches dust between the arches, and spills onto the sandstone.',
 blackkyurem:'Short blue arcs make contact with the cave wall, the ice floor, and the edge of Black Kyurem. Light blooms briefly where each arc lands.',
 whitekyurem:'Hot embers trail from behind White Kyurem. Some die out in the wind before they can rise out of the snow haze.'
};
function haze8(x,y,rx,ry,a,col,rot=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(1,ry/rx);glow(0,0,rx,col,a);ctx.restore();
}
function sunInScene8(t,front){
 ctx.save();ctx.beginPath();ctx.rect(655,0,545,H);ctx.clip();ctx.globalCompositeOperation='screen';
 const light=.95+.05*Math.cos(t*.43);
 if(!front){
   // All beams share the existing sun. The two notches are where the arches interrupt the cone.
   const sx=1202,sy=156;
   const strips=[
    [[1202,147],[1202,174],[1019,238],[940,246],[985,218]],
    [[1202,160],[1202,179],[1109,272],[1053,301],[1067,273]],
    [[1202,165],[1202,184],[1126,335],[1095,364],[1091,330]]
   ];
   for(let j=0;j<strips.length;j++){
     const g=ctx.createLinearGradient(sx,sy,930,350);
     g.addColorStop(0,rgb('#ffe6ae',.38*light));
     g.addColorStop(.58,rgb('#f5ca91',(j===1?.34:.25)*light));
     g.addColorStop(1,'#ffca8100');
     ctx.filter=j===1?'blur(9px)':'blur(12px)';
     path(strips[j],'transparent',.1,g);
   }
   ctx.filter='none';
   haze8(1137,427,155,37,.18*light,'#e9ad60',-.12);
   haze8(1003,483,130,24,.09*light,'#dbaa62',-.13);
   haze8(1173,173,51,39,.15*light,'#ffe4a1');
 }else{
   for(let j=0;j<12;j++){
     const u=(t*.048+j*.618)%1,x=1010+166*((j*.37)%1)+u*23,y=220+(j*73)%177-25*u;
     const beam=(x-1000)*.27+218, lit=Math.max(0,1-Math.abs(y-beam)/61);
     if(lit>0)glow(x,y,1+(j%3)*.48,.0===lit?'#ffffff':'#ffe3ae',.32*lit*Math.sin(u*Math.PI));
   }
 }
 ctx.restore();
}
const ICE8=[
 {p:[[854,274],[827,293],[800,286],[785,310],[759,316],[747,348]],sites:[[749,348,64,29],[793,295,49,41]],delay:.20},
 {p:[[1113,198],[1097,220],[1111,239],[1078,262],[1088,279],[1066,291]],sites:[[1068,285,45,41],[1095,223,44,48]],delay:.43},
 {p:[[895,441],[875,455],[853,447],[827,469],[806,464],[776,480],[737,477]],sites:[[781,467,110,17],[860,451,69,18]],delay:.04},
 {p:[[1117,452],[1098,459],[1080,451],[1062,468],[1037,474],[1014,488]],sites:[[1057,471,90,22],[1120,450,37,15]],delay:.72},
 {p:[[929,327],[914,343],[924,351],[904,361],[905,378]],sites:[[910,348,36,45],[923,329,36,32]],delay:.56}
];
function arcInScene8(t,front){
 ctx.save();ctx.beginPath();ctx.rect(601,0,599,H);ctx.clip();ctx.globalCompositeOperation='screen';
 for(let i=0;i<ICE8.length;i++){
   const {p,sites,delay}=ICE8[i], u=(t*.39+delay)%1;
   // A faint, continuous contact keeps the cave alive without flashing the entire screen.
   const power=.36+.64*Math.pow(Math.max(0,Math.sin(u*Math.PI)),3);
   if(!front){
     for(const [x,y,rx,ry] of sites)haze8(x,y,rx,ry,.30*power,'#6caeff',i===2?-.08:0);
     continue;
   }
   if(i===1||i===4)ctx.globalAlpha=.83;else ctx.globalAlpha=1;
   const pts=[];
   for(let j=0;j<p.length-1;j++){
     const [x,y]=p[j],[nx,ny]=p[j+1],m=Math.sin(j*4.7+i*2.3+t*3), n=Math.cos(j*2.2+i+t*4.2);
     pts.push([x,y],[x+(nx-x)*.43+3*m,y+(ny-y)*.43+6*n],[x+(nx-x)*.73-4*n,y+(ny-y)*.73-2*m]);
   }
   pts.push(p.at(-1));
   ctx.lineJoin='round';
   path(pts,rgb('#487eea',.18*power),5.0);
   path(pts,rgb('#83c5ff',.72*power),1.8);
   path(pts,rgb('#e1f4ff',.81*power),.68);
   const k=Math.floor(u*(pts.length-2)), [x,y]=pts[k], [lx,ly]=pts.at(-1);
   path([[x,y],[x-9,y+4],[x-6,y+11],[x-16,y+15]],rgb('#a1cdff',.53*power),.82);
   glow(lx,ly,14,'#77beff',.55*power);
   if(i===2||i===3) haze8(lx+7,ly+6,42,7,.38*power,'#95caff',-.12);
 }
 ctx.restore();
}
function embersInScene8(t,front){
 ctx.save();ctx.beginPath();ctx.rect(602,0,598,H);ctx.clip();ctx.globalCompositeOperation='screen';
 // The existing tail and its wake anchor the warm light and every ember.
 if(!front){
   haze8(1048,352,69,37,.12+.06*Math.sin(t*.54),'#f7904e',-.19);
   haze8(1077,460,111,25,.14+.04*Math.sin(t*.85),'#cf7a45',-.18);
   haze8(1009,492,100,15,.10,'#e29863',-.13);
 }else{
   for(let i=0;i<39;i++){
     const a=(i*.61803399)%1,b=(i*.41421356)%1, z=i%4;
     const speed=.14+.066*a, age=(t*speed+b)%1;
     const startX=z===0?978+97*a:1014+a*72;
     const startY=z===0?457-22*b:361+b*59;
     const dx=(56+143*a)*age + 12*Math.sin(age*7+i)*age;
     const dy=-(23+93*b)*age + (z===0?3:14)*age;
     const x=startX+dx,y=startY+dy;
     if(x>1203)continue;
     const burn=Math.min(1,age*15)*Math.pow(1-age,1.7);
     const s=(z===0?2.65:1.52)+1.8*b, opacity=burn*(z===0?.95:.72);
     if(z===0)glow(x,y,s*3.7,'#fb6b35',opacity*.58);
     const head=z===0?'#ffc18a':'#f6a05d';
     textureLine(x-s*(1.9+age),y+s*.9,x,y,rgb('#ff753a',opacity*.60),Math.max(.8,s*.55));
     ctx.fillStyle=rgb(head,opacity);ctx.fillRect(x-s*.41,y-s*.41,s*.82,s*.82);
   }
 }
 ctx.restore();
}
function lightInScene8(key,t,front){
 if(key==='solgaleo')sunInScene8(t,front);
 if(key==='blackkyurem')arcInScene8(t,front);
 if(key==='whitekyurem')embersInScene8(t,front);
}

const KEEP9=new Set([...KEEP7,'sunrise']);
const pending9=new Set([...pending7].filter(k=>!KEEP9.has(k)));
const copy9={
 blackkyurem:'The electrical charge travels down a different route with each discharge. Look for it to jump from the tail to the ice, up the cave wall, and across the far side of the storm.',
 whitekyurem:'Fire rolls out behind White Kyurem, throwing orange embers into a separate stream of blue-white ice vapor.',
 solgaleo:'A white-hot sun shines over the arches. Golden rays spread across the ruins and brighten the stone underneath.'
};
const fract9=x=>x-Math.floor(x);
const rand9=(seed,n)=>fract9(Math.sin((seed%4093)*127.1+(n+7)*311.7)*43758.5453123);
const charge9=[
 [[761,356],[804,329],[790,285],[745,246],[671,220],[628,177]],
 [[764,359],[804,397],[869,415],[931,432],[961,468],[1003,501]],
 [[764,354],[808,373],[883,351],[930,311],[966,289],[1060,248],[1129,179]],
 [[764,360],[744,407],[713,431],[660,451],[609,465]],
 [[758,359],[810,363],[910,381],[979,412],[1058,428],[1141,462],[1190,501]],
 [[1084,181],[1059,228],[1027,263],[1062,297],[1105,326],[1166,347]],
 [[845,449],[818,482],[759,497],[737,518],[675,534],[610,518]]
];
function buildBolt9(route,seed){
 const out=[];
 for(let j=0;j<route.length-1;j++){
   const [x,y]=route[j],[nx,ny]=route[j+1],d=Math.hypot(nx-x,ny-y)||1, n=Math.max(3,Math.ceil(d/12)),px=(y-ny)/d,py=(nx-x)/d;
   for(let k=0;k<n;k++){
     const u=k/n, jitter=(rand9(seed,j*23+k)-.5)*21*Math.sin(Math.PI*u);
     out.push([x+(nx-x)*u+jitter*px,y+(ny-y)*u+jitter*py]);
   }
 }
 out.push(route.at(-1));return out;
}
function activeBolts9(sec){
 const out=[], schedules=[[1.46,0],[2.34,.79],[3.31,1.26]];
 for(const [i,[period,offset]] of schedules.entries()){
   const beat=Math.floor((sec+offset)/period),age=fract9((sec+offset)/period), id=(beat*(i*2+1)+i*3)%charge9.length;
   if(age>.80+i*.04)continue;
   const points=buildBolt9(rimRoutes10[id],beat*11+i*37+id+53);
   const head=Math.min(points.length-1,Math.floor(age/.34*(points.length-1)));
   if(head<2)continue;
   const opacity=Math.min(1,age/.09)*(age<.34?1:Math.max(0,1-(age-.34)/(.46+i*.04))) *(i===0?1:.62);
   out.push({points,head,opacity,beat,id});
 }
 return out;
}
function black9(sec,front){
 ctx.save();ctx.beginPath();ctx.rect(544,0,656,H);ctx.clip();ctx.globalCompositeOperation='screen';
 for(const {points,head,opacity:a,beat,id} of activeBolts9(sec)){
   const [x,y]=points[head], low=y>425;
   if(!front){
     haze8(x,y,low?98:57,low?20:48,.38*a,'#79bfff',low?-.09:0);
     const [xx,yy]=points[Math.floor(head*.62)];haze8(xx,yy,65,yy>425?21:34,.19*a,'#5598ff');
     continue;
   }
   const trail=points.slice(0,head+1);
   ctx.lineJoin='round';
   path(trail,rgb('#448efd',.34*a),7.5);path(trail,rgb('#76c4ff',.87*a),2.65);path(trail,rgb('#eff9ff',.98*a),.89);
   glow(x,y,13,'#8bcaff',.68*a);
   for(let q=0;q<3;q++){
     const k=Math.floor(head*(.23+q*.23));if(k<2)continue;
     const [bx,by]=points[k], side=rand9(beat+id,q)>.5?1:-1, reach=17+rand9(beat,q+34)*28;
     const fork=buildBolt9([[bx,by],[bx+reach*.45,by+side*8],[bx+reach,by+side*(15+q*6)]],beat*17+q+id);
     path(fork,rgb('#93d4ff',.64*a),1.1);
   }
 }
 ctx.restore();
}
function flameTongue9(x,y,length,width,alpha,t){
 ctx.save();ctx.translate(x,y);ctx.rotate(-.69);ctx.globalAlpha=alpha;
 const g=ctx.createLinearGradient(0,4,0,-length);
 g.addColorStop(0,'#ffd89a00');g.addColorStop(.21,'#fff0bd');g.addColorStop(.42,'#ffb23b');g.addColorStop(.75,'#fb5a18ab');g.addColorStop(1,'#f33c0600');
 const lean=Math.sin(t)*width*.63;
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-width*.58,0);
 ctx.bezierCurveTo(-width*1.02,-length*.30,lean+width*.30,-length*.68,lean,-length);
 ctx.bezierCurveTo(lean+width*.78,-length*.65,width*.40,-length*.49,width*.74,-length*.28);
 ctx.quadraticCurveTo(width*.55,0,-width*.58,0);ctx.fill();ctx.restore();
}
function white9(s,front){
 ctx.save();ctx.beginPath();ctx.rect(592,0,608,H);ctx.clip();
 if(!front){
   ctx.globalCompositeOperation='screen';
   for(let j=0;j<9;j++){
     const d=(s*.35+j*.618)%1,x=1014+d*169,y=406-d*93+13*Math.sin(j*4+s);
     haze8(x,y,37+d*27,22+d*19,Math.sin(Math.PI*d)*.25,'#f67236',-.40);
   }
   haze8(1097,468,111,29,.30,'#e99463',-.16);
   haze8(968,479,168,24,.21,'#9bd3fb',-.13);
 }else{
   for(let j=0;j<12;j++){
     const d=fract9(s*(.52+j*.009)+j*.618), hot=Math.sin(Math.PI*d);
     const x=1049+134*d+12*Math.sin(j*6.7+s*1.3), y=399-62*d+21*Math.cos(j*2.8+d*7);
     if(x<1196)flameTongue9(x,y,40+60*rand9(j,9),12+13*rand9(j,11),hot*(.43+.31*rand9(j,2)),s*4+j);
   }
   ctx.globalCompositeOperation='screen';
   for(let j=0;j<13;j++){
     const a=rand9(j,9), u=fract9(s*(.088+a*.068)+j*.618);
     const x=752+356*u+43*Math.sin(j*3.7),y=483-u*67+17*Math.sin(j*4+u*4);
     haze8(x,y,85+24*a,7+10*u,Math.sin(Math.PI*u)*.21,'#bbdfff',-.08);
   }
   for(let j=0;j<54;j++){
     const a=rand9(j,2),b=rand9(j,5),u=fract9(s*(.21+.15*a)+j*.618);
     const x=1008+57*b+(93+95*a)*u, y=365+71*b-(33+118*a)*u-29*u*u+13*Math.sin(j+u*9)*u;
     if(x>1200)continue;
     const z=1.2+2.8*b, co=Math.min(1,u*19)*Math.pow(1-u,1.04);
     if(j%3===0)glow(x,y,4*z,'#ff7325',co*.78);
     textureLine(x-(6+8*u)*b,y+4*b,x,y,rgb('#ff7629',co*.87),z*.65);
     ctx.fillStyle=rgb(j%3?'#ffad52':'#ffe6b0',co);ctx.fillRect(x-z*.6,y-z*.6,z*1.2,z*1.2);
   }
 }
 ctx.restore();
}
function sol9(s,front){
 ctx.save();ctx.beginPath();ctx.rect(590,0,610,H);ctx.clip();ctx.globalCompositeOperation='screen';
 const sx=1186,sy=158, light=.80+.20*(.5+.5*Math.sin(s*.72));
 if(!front){
   const rays=[[-.21,.045,.40],[-.43,.047,.57],[-.64,.065,.68],[-.91,.040,.55],[-1.14,.046,.39],[-1.27,.026,.32]];
   for(const [i,[a,w,gain]] of rays.entries()){
     const l=420+i*16;
     ctx.save();ctx.translate(sx,sy);ctx.rotate(a);
     const g=ctx.createLinearGradient(0,0,-l,0);
     g.addColorStop(0,rgb('#fff4cd',.97*gain*light));g.addColorStop(.32,rgb('#ffd48c',.72*gain*light));g.addColorStop(.70,rgb('#ffc778',.30*gain*light));g.addColorStop(1,'#ffd08800');
     ctx.filter='blur(7px)';path([[2,-6],[-l,-l*w],[-l,l*w],[2,6]],'transparent',.1,g);ctx.restore();
   }
   haze8(1115,426,171,39,.35*light,'#ffc37b',-.17);
   haze8(994,486,118,24,.19*light,'#ffcf91',-.16);
 }else{
   glow(sx,sy,156,'#ffbd61',.45*light);
   glow(sx,sy,73,'#ffdd96',.65*light);
   glow(sx,sy,28,'#fff1c1',.99*light);
   glow(sx,sy,11,'#ffffed',1);
   const spokes=[[-.22,129],[-.51,165],[-.83,126],[-1.22,104],[1.11,47],[2.16,65]];
   for(const [i,[a,L]] of spokes.entries()){
     const ang=a+.035*Math.sin(s*.8+i),len=L*(.90+.11*Math.sin(s*.63+i));
     ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);
     const g=ctx.createLinearGradient(0,0,-len,0);g.addColorStop(0,rgb('#fff0cc',.91*light));g.addColorStop(.26,rgb('#ffe0a2',.46*light));g.addColorStop(1,'#ffcd8200');
     path([[0,-3],[-len,0],[0,3]],'transparent',.1,g);ctx.restore();
   }
   for(let j=0;j<23;j++){
     const u=fract9(s*.099+j*.618),x=794+(j*79)%381+u*29,y=246+(j*73)%190-32*u;
     glow(x,y,1.3+(j%4)*.58,'#ffe6ae',.6*Math.sin(Math.PI*u));
   }
 }
 ctx.restore();
}
function lightInScene9(key,t,front){
 if(key==='blackkyurem')black9(elapsed,front);
 if(key==='whitekyurem')white9(elapsed,front);
 if(key==='solgaleo')sol9(elapsed,front);
}

const copy10={
 blackkyurem:'Storm arcs travel around the cave mouth, over the ice and behind Black Kyurem. No bolts originate on the Pokémon or pass over its artwork.',
 whitekyurem:'Wind carries irregular orange coals through the low ice fog. Fresh embers glow yellow at the core, then cool to red and disappear.'
};
const rimRoutes10=[
 [[590,212],[617,180],[657,186],[679,142],[715,148],[743,103],[797,90],[832,63]],
 [[627,347],[659,381],[621,412],[655,461],[705,492],[751,514],[809,535]],
 [[1182,164],[1150,203],[1162,231],[1136,275],[1157,302],[1125,339],[1179,386]],
 [[659,504],[709,531],[762,516],[814,545],[870,538],[923,562],[979,548]],
 [[1191,381],[1163,421],[1175,447],[1135,472],[1163,500],[1116,520],[1083,553]],
 [[957,96],[1002,75],[1046,114],[1080,124],[1116,159],[1149,154],[1189,179]],
 [[1178,528],[1134,549],[1103,537],[1071,561],[1029,555],[994,571],[927,565]]
];
function whiteAir10(seconds,front){
 ctx.save();ctx.beginPath();ctx.rect(650,0,550,H);ctx.clip();
 if(!front){
   ctx.globalCompositeOperation='screen';
   const flare=.78+.13*Math.sin(seconds*2.28)+.09*Math.sin(seconds*3.7);
   haze8(1063,457,92,24,.23*flare,'#cf5c24',-.16);
   haze8(1097,410,84,46,.09*flare,'#e7793d',-.14);
   haze8(937,485,153,22,.20,'#9acaf4',-.1);
   for(let i=0;i<8;i++){
     const u=fract9(seconds*(.067+i*.003)+i*.618);
     haze8(781+331*u+rand9(i,3)*58,488-u*59+14*Math.cos(i*4),76+i*4,8+u*10,.15*Math.sin(u*Math.PI),'#b2d9f8',-.10);
   }
   ctx.restore();return;
 }
 for(let i=0;i<58;i++){
   const a=rand9(i,7), b=rand9(i,5), c=rand9(i,1), foreground=i%8===0;
   const cycle=seconds*(.13+.22*c)+b, life=fract9(cycle), seed=Math.floor(cycle)+i*37;
   const x0=1032+rand9(seed,4)*59, y0=391+63*b;
   const dx=(35+127*a)*life+(6+18*c)*Math.sin(life*5.5+i)*life;
   const dy=-(61+151*c)*life+life*life*19*a+Math.sin(life*7+i)*life*9;
   const x=x0+dx,y=y0+dy;
   if(x>1204)continue;
   const burn=Math.min(1,life*24)*Math.pow(1-life,1.65), near=foreground?1.37:.70+1.05*a;
   const size=(1.18+2.35*b)*near*(1-.38*life);
   const mood=life<.25?'#ffd590':life<.53?'#ff9542':'#ed5328';
   const stretch=(1.19+2.1*a)*(foreground?1.30:1);
   ctx.save();ctx.globalCompositeOperation='screen';
   if(foreground||life<.20)glow(x,y,size*4.8,'#ff6026',burn*.53);
   const len=Math.max(1,size*stretch);
   textureLine(x-len*1.16,y+len*.47,x,y,rgb('#ed641e',burn*(foreground?.58:.35)),Math.max(.6,size*.54));
   ctx.restore();
   ctx.save();ctx.translate(x,y);ctx.rotate(i+life*(2.1+4*b));ctx.globalAlpha=burn*(foreground?.99:.82);
   ctx.fillStyle=mood;ctx.beginPath();ctx.moveTo(-size*.88,-size*.28);ctx.lineTo(-size*.18,-size*.68);ctx.lineTo(size*.86,-size*.15);ctx.lineTo(size*.21,size*.59);ctx.lineTo(-size*.78,size*.35);ctx.closePath();ctx.fill();
   if(life<.29&&b>.54){ctx.fillStyle='#fff1bb';ctx.fillRect(-size*.22,-size*.22,size*.50,size*.44);}
   ctx.restore();
 }
 ctx.restore();
}
function lightInScene10(key,t,front){
 if(key==='blackkyurem'&&!front){black9(elapsed,false);black9(elapsed,true);}
 if(key==='whitekyurem')whiteAir10(elapsed,front);
 if(key==='solgaleo')sol9(elapsed,front);
}


const KEEP11=new Set([...KEEP9,'blackkyurem']);
const pending11=new Set([...pending9].filter(k=>!KEEP11.has(k)));
const copy11={
 whitekyurem:'Hot coals lift from both sides of the frozen ground and tumble around White Kyurem. Look for orange reflections under the blue ice fog.',
 solgaleo:'A white-gold solar disk crowns the ruins. Its corona blooms into long rays and lights the courtyard around Solgaleo.'
};
const coalBeds11=[[725,495,94],[890,531,122],[1080,469,102],[1160,387,71]];
function white11(s,front){
 ctx.save();ctx.beginPath();ctx.rect(600,0,600,H);ctx.clip();
 if(!front){
   whiteAir10(s,false);
   ctx.globalCompositeOperation='screen';
   for(const [i,[x,y,w]] of coalBeds11.entries()){
     const heat=.86+.14*Math.sin(s*1.81+i*2);
     haze8(x,y,w,29,.31*heat,'#ff611f',-.15);
     haze8(x+9,y-13,w*.55,25,.38*heat,'#ff933e',-.20);
     for(let f=0;f<7;f++){
       const seed=i*27+f, u=fract9(s*(.48+.31*rand9(seed,8))+rand9(seed,4));
       const cx=x+(rand9(seed,2)-.5)*w*.86, cy=y-5+8*rand9(seed,3);
       const width=3+5*rand9(seed,5), ht=(20+34*rand9(seed,6))*(.36+.64*Math.sin(Math.PI*u)), bend=(8+14*rand9(seed,7))*(i<2?-1:1);
       const g=ctx.createLinearGradient(cx,cy,cx+bend,cy-ht);
       g.addColorStop(0,'#ff471900');g.addColorStop(.16,'#ffa043');g.addColorStop(.30,'#ffd18a');
       g.addColorStop(.57,'#ff7629');g.addColorStop(.85,'#f34416aa');g.addColorStop(1,'#ff501500');
       ctx.save();ctx.globalAlpha=.64*Math.sin(Math.PI*u);
       ctx.filter='blur(1.3px)';ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(cx-width,cy);
       ctx.bezierCurveTo(cx-width*1.24,cy-ht*.41,cx+bend*.8,cy-ht*.62,cx+bend,cy-ht);
       ctx.bezierCurveTo(cx+bend*1.17,cy-ht*.49,cx+width*1.55,cy-ht*.21,cx+width,cy+1);
       ctx.closePath();ctx.fill();ctx.restore();
     }
     for(let j=0;j<14;j++){
       const e=i*41+j,p=rand9(e,1), q=rand9(e,7), cx=x+(p-.5)*w*1.51,cy=y+(q-.5)*25;
       glow(cx,cy,1.2+2.5*q,'#ff7829',(.26+.32*q)*heat);
       textureLine(cx-2-p*4,cy,cx+q*2,cy+q,rgb('#ffb362',.22*heat),.8);
     }
   }
 }
 const n=front?64:96;
 for(let i=0;i<n;i++){
   const id=i+(front?413:0),a=rand9(id,1),b=rand9(id,3),c=rand9(id,4);
   const [bx,by,width]=coalBeds11[i%4], time=s*(.18+.25*c)+a, u=fract9(time), k=id*53+Math.floor(time);
   const gust=Math.sin(s*.68+id%4)*.4+.6, drift=(26+115*a)*(i%4<2?-.40:1);
   const x=bx+(rand9(k,5)-.5)*width+(drift*(.58+.44*gust)+12*Math.sin(u*6.3+id))*u;
   const y=by+rand9(k,9)*23-(97+254*b)*u+33*u*u+Math.sin(u*8+id)*u*8;
   if(x<596||x>1204)continue;
   const fade=Math.min(1,u*18)*Math.pow(1-u,1.24), flick=.84+.16*Math.sin(s*(9+c*7)+id*3);
   const size=(1.15+3.50*a)*(front?1.16:.81)*(1-u*.48);
   const intensity=fade*flick*(front?.92:.72);
   const heat=u<.23?'#ffd884':u<.57?'#ffa54d':'#ee5225';
   ctx.save();ctx.globalCompositeOperation='screen';
   if(a>.66||u<.17)glow(x,y,size*(front?5:3.6),'#ff6b24',intensity*.49);
   if(a>.51)textureLine(x-drift*.021,y+size*(2.2+b),x,y,rgb('#f77730',intensity*(front?.56:.36)),Math.max(.64,size*.52));
   ctx.translate(x,y);ctx.rotate(id+u*(4+6*c));ctx.scale(1,.58+.42*Math.abs(Math.cos(u*9+id)));
   ctx.globalAlpha=intensity;ctx.fillStyle=heat;ctx.beginPath();ctx.moveTo(-size*.8,-size*.2);
   ctx.lineTo(-size*.1,-size*.62);ctx.lineTo(size*.82,-size*.16);ctx.lineTo(size*.49,size*.36);
   ctx.lineTo(-size*.48,size*.51);ctx.closePath();ctx.fill();
   if(u<.25&&a>.47){ctx.fillStyle='#fff0bd';ctx.fillRect(-size*.12,-size*.27,size*.62,size*.32);}
   ctx.restore();
 }
 ctx.restore();
}
function solaire11(s,front){
 ctx.save();ctx.beginPath();ctx.rect(565,0,635,H);ctx.clip();ctx.globalCompositeOperation='screen';
 const sx=1148,sy=130,light=.94+.06*Math.sin(s*.84);
 if(!front){
   haze8(sx,sy,260,208,.36*light,'#ffb046',0);
   haze8(sx+37,sy+19,159,113,.56*light,'#ffc974',.15);
   const rays=[[-.57,200,.032,.50],[-.33,300,.036,.48],[-.08,492,.065,.56],[.21,522,.048,.77],[.51,566,.077,.86],[.78,514,.063,.70],[1.01,480,.048,.68],[1.23,368,.057,.55],[1.46,299,.038,.35]];
   for(const [i,[angle,l,w,gain]] of rays.entries()){
     const phase=.91+.09*Math.sin(s*.74+i*.81), a=angle+.012*Math.sin(s*.45+i);
     ctx.save();ctx.translate(sx,sy);ctx.rotate(-a);
     const grad=ctx.createLinearGradient(-10,0,-l,0);
     grad.addColorStop(0,rgb('#fff3c5',.78*gain*light*phase));
     grad.addColorStop(.28,rgb('#ffd483',.57*gain*light*phase));
     grad.addColorStop(.68,rgb('#f7b45a',.24*gain*light*phase));
     grad.addColorStop(1,'#ffc06800');
     ctx.filter='blur(7px)';path([[0,-6],[-l,-l*w],[-l,l*w],[0,6]],'transparent',.1,grad);ctx.restore();
   }
   haze8(1097,441,197,39,.38*light,'#ffbb68',-.21);
   haze8(901,498,164,22,.24*light,'#ffd19a',-.17);
 }else{
   const corona=ctx.createRadialGradient(sx,sy,19,sx,sy,134);
   corona.addColorStop(0,'#ffffe9');corona.addColorStop(.18,rgb('#fff2bb',.89*light));corona.addColorStop(.42,rgb('#ffd07a',.58*light));corona.addColorStop(.73,rgb('#f9a637',.20*light));corona.addColorStop(1,'#ffb95400');
   ctx.fillStyle=corona;ctx.fillRect(sx-134,sy-134,268,268);
   for(let i=0;i<22;i++){
     const a=i*Math.PI/11+.012*Math.sin(s*.55+i), len=36+100*rand9(i,42), w=1.1+4*rand9(i,31);
     ctx.save();ctx.translate(sx,sy);ctx.rotate(a);
     const g=ctx.createLinearGradient(19,0,len+25,0);
     g.addColorStop(0,rgb('#fff9db',.78*light));g.addColorStop(.32,rgb('#ffe3ab',.44*light));g.addColorStop(1,'#ffc27000');
     ctx.filter=i%4===0?'blur(1.6px)':'blur(2.7px)';
     path([[21,-w],[len+25,0],[21,w]],'transparent',.1,g);ctx.restore();
   }
   const disk=ctx.createRadialGradient(sx-5,sy-4,1,sx,sy,34);
   disk.addColorStop(0,'#fffffb');disk.addColorStop(.72,'#fffef0');disk.addColorStop(.94,'#fff1bc');disk.addColorStop(1,'#ffca7140');
   ctx.fillStyle=disk;ctx.beginPath();ctx.arc(sx,sy,34,0,Math.PI*2);ctx.fill();
   for(let j=0;j<18;j++){
     const u=fract9(s*.081+j*.618),x=810+(j*83)%355+u*37,y=220+(j*69)%205-u*50;
     glow(x,y,1.2+(j%3)*.68,'#ffe8b5',.50*Math.sin(u*Math.PI));
   }
 }
 ctx.restore();
}
function lightInScene11(key,t,front){
 if(key==='whitekyurem')white11(elapsed,front);
 else if(key==='solgaleo')solaire11(elapsed,front);
 else lightInScene10(key,t,front);
}


const lerp=(a,b,t)=>a+(b-a)*t;
const readable=i=>i&&i.complete&&i.naturalWidth;
function cover(img,x,y,w,h,shift=0){if(!readable(img))return;const r=Math.max(w/img.naturalWidth,h/img.naturalHeight);const iw=img.naturalWidth*r,ih=img.naturalHeight*r;ctx.drawImage(img,x+(w-iw)/2+shift,y+(h-ih)*.46,iw,ih);}
function fit(img,x,y,w,h){if(!readable(img))return;const r=Math.min(w/img.naturalWidth,h/img.naturalHeight);ctx.drawImage(img,x+(w-img.naturalWidth*r)/2,y+(h-img.naturalHeight*r)/2,img.naturalWidth*r,img.naturalHeight*r);}
function glow(x,y,r,col,a){const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,rgb(col,a));g.addColorStop(1,rgb(col,0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);}
function path(points,col,width=2,fill=false){ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}ctx.lineWidth=width;ctx.strokeStyle=col;ctx.stroke();}
function ring(x,y,rx,ry,col,n=2,rot=0,start=0,end=TAU){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,start,end);ctx.strokeStyle=col;ctx.lineWidth=n;ctx.stroke();}
function bez(x,y,x1,y1,x2,y2,x3,y3,c,width){ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x1,y1,x2,y2,x3,y3);ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke();}
const poly=(x,y,r,n,angle=0,ratio=1)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TAU/n+angle),y+ratio*r*Math.sin(i*TAU/n+angle)]);
function gem(x,y,s,type,a,b,angle){ctx.save();ctx.translate(x,y);ctx.rotate(angle);const p=type==='oval'?poly(0,0,s,14,0,.76):type==='jade'?poly(0,0,s,16,0,.94):type==='shard'?[[0,-s],[.72*s,.14*s],[.24*s,s],[-.55*s,.35*s]]:type==='prism'?[[-s*.38,-s*.42],[0,-s],[s*.38,-s*.42],[s*.38,.72*s],[0,s],[-s*.38,.72*s]]:[[-.76*s,-.5*s],[.76*s,-.5*s],[s,-s*.12],[0,.9*s],[-s,-s*.12]];let g=ctx.createLinearGradient(-s,-s,s,s);g.addColorStop(0,rgb(a,.88));g.addColorStop(.55,rgb(b,.4));g.addColorStop(1,'#0a1123');path(p,rgb(a,.8),2,g);if(type==='jade')ring(0,0,s*.39,s*.39,rgb(b,.84),4);else for(let i=0;i<p.length;i+=2)path([p[i],[0,0],p[(i+1)%p.length]],rgb(a,.47),1);ctx.restore();}
function consoleArt(x,y,a,b,small=false){ctx.save();ctx.translate(x,y);if(small)ctx.scale(.58,.58);ctx.rotate(-.12);ctx.shadowColor=rgb(a,.52);ctx.shadowBlur=24;for(const y of [-98,5]){ctx.beginPath();ctx.roundRect(-108,y,216,95,12);ctx.fillStyle='#151b27';ctx.fill();ctx.strokeStyle=rgb(a,.9);ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.roundRect(-66,y+9,132,71,5);ctx.fillStyle=rgb(b,.27);ctx.fill();ctx.strokeStyle=rgb(b,.5);ctx.lineWidth=1.5;ctx.stroke();}ctx.shadowBlur=0;path([[-95,52],[-76,52]],rgb(a,.9),5);path([[-85,43],[-85,61]],rgb(a,.9),5);for(let i=0;i<4;i++)glow(84+13*Math.sin(i*TAU/4),51+13*Math.cos(i*TAU/4),5,a,.9);ctx.restore();}
function fork(x,y,span,t,a){path([[x,y],[x-span*.18,y+44],[x+span*.05,y+79],[x-span*.34,y+135],[x-span*.26,y+174]],rgb(a,.66+.13*Math.sin(t)),2.7);path([[x+span*.05,y+79],[x+span*.37,y+104],[x+span*.43,y+125]],rgb(a,.58),1.5);}
function effects(r,t,front=false){
 const x=850,y=295,a=r.a,b=r.b,s=Math.sin(t),m=r.fx;
 if(front){
   if(m==='sword'){const d=(t/TAU)%1;if(d>.55&&d<.81){const f=Math.sin((d-.55)/.26*Math.PI);bez(750,360,815,326,978,300,1080,268,rgb(a,f*.94),3.6);glow(900+(d-.6)*370,320,44,a,.72*f);}}
   if(m==='portal'||m==='rift'){for(let i=0;i<4;i++){const th=t+(i/4)*TAU;const xx=x+Math.cos(th)*(185+i*17),yy=y+Math.sin(th)*127;ring(xx,yy,15+i*3,4+i*1.4,rgb(i%2?a:b,.42),2,th);}}
   if(m==='drain')glow(x,y+80,83,a,.18+s*.11);
   if(m==='dynamax')glow(x-8,y+44,83,a,.30+s*.11);
   if(m==='shell')for(let i=0;i<6;i++){const ang=i*TAU/6+t*.28;const xx=x+Math.cos(ang)*220,yy=y+Math.sin(ang)*132;path(poly(xx,yy,9,6,t*.25).concat([poly(xx,yy,9,6,t*.25)[0]]),rgb(i%2?a:b,.54),1.4);}
   if(m==='opal')glow(x+Math.cos(t)*78,y,69,a,.32);
   return;
 }
 glow(x,y,305,a,.20+.06*s);
 switch(m){
 case 'portal': case 'rift': {
   ctx.save();ctx.translate(x,y);ctx.rotate(m==='portal'?-.26:.23);ctx.scale(1,.65);
   glow(0,0,242,b,.49);
   for(let i=0;i<5;i++){const rad=109+i*23;ctx.save();ctx.rotate(t*(i%2?.22:-.27)+i*.8);ring(0,0,rad,rad*.9,rgb(i%2?a:b,.64-i*.045),5-i*.5,0,i*.56,i*.56+Math.PI*1.55);ctx.restore();}
   ctx.beginPath();ctx.ellipse(0,0,112,99,0,0,TAU);ctx.fillStyle='#080512';ctx.fill();
   if(m==='portal')for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(25*k,-3,10,3,k*.2,0,TAU);ctx.fillStyle=rgb('#fa4e71',.52+.30*s);ctx.fill();}
   ctx.restore();break;
 }
 case 'rainbow': case 'dawn': case 'sun': {
   glow(x-93,y-66,m==='dawn'?272:220,a,.55);
   ring(x-88,y-61,94,94,rgb(a,.69),3);
   if(m==='rainbow'){const bands=['#fd7d84','#ffd975','#bbf598','#7ce8e5','#b18dff']; for(let i=0;i<5;i++)ring(x-10,y+97,332-i*12,258-i*9,rgb(bands[i],.50),7,-.11,Math.PI,TAU);}
   else for(let i=0;i<17;i++){const th=i*TAU/17+t*.10;path([[x-88+95*Math.cos(th),y-61+95*Math.sin(th)],[x-88+195*Math.cos(th),y-61+195*Math.sin(th)]],rgb(i%3?a:b,.29),2);}
   break;
 }
 case 'surface':case 'sea':case 'current':case 'maelstrom':{
   for(let i=0;i<8;i++){const y0=(m==='surface'?118:177)+i*28+Math.sin(t+i*.7)*9;bez(478,y0-6,630,y0-70,910,y0+49,1195,y0-23,rgb(i%3?a:b,.32),2+i*.48);}
   if(m==='current'||m==='maelstrom'){for(let i=0;i<5;i++)ring(x,y+71,134+i*27,45+i*17,rgb(i%2?a:b,.42-i*.045),2.4,-.13,t*.32+i,t*.32+i+4.2);}
   glow(948,114,178,b,.21);break;
 }
 case 'aurora':case 'ribbon':case 'storm':case 'wind':case 'skybeam':case 'delta':{
   for(let i=0;i<5;i++){const r0=65+i*21;const sway=Math.sin(t+i*.5)*26;bez(471,132+r0,690,39+sway+i*9,901,315+sway-i*11,1170,134+r0,rgb(i%2?a:b,(m==='aurora'?.39:.30)-i*.03),m==='aurora'?11-i:3+i);}
   if(m==='storm'||m==='skybeam')fork(1000,35,104,t,b);
   if(m==='skybeam'){ctx.save();ctx.globalAlpha=.16+.13*s;path([[855,195],[1184,377],[1160,434]],rgb(a,.07),1,rgb(a,.55));ctx.restore();}
   if(m==='delta')for(let i=0;i<4;i++)ring(x,y,151+i*25,39+i*15,rgb(b,.49),2.8,-.36,t*.28+i,t*.28+i+2.7);
   break;
 }
 case 'fault':case 'caldera':case 'volcano':case 'furnace':case 'thaw':{
   const base=y+128; glow(x,base+53,270,a,.55);
   for(let j=0;j<5;j++){const xx=555+j*122;path([[xx-46,522],[xx+29,455],[xx+11,424],[xx+60,381],[xx+44,346]],rgb(j%2?a:b,.28+.22*Math.sin(t+j)),2+j*.2);}
   if(m==='volcano'||m==='caldera')path([[572,472],[723,289],[781,201],[822,226],[872,213],[941,316],[1092,468]],rgb(a,.55),2,rgb('#16101b',.55));
   if(m==='furnace'||m==='thaw')for(let i=0;i<6;i++)bez(718+i*35,455,659+i*39,347,780+i*29,309,770+i*25,208,rgb(b,.30+Math.sin(t+i)*.14),i+2);
   break;
 }
 case 'clock':case 'badgecut':case 'halo':case 'orbit':case 'turbine':case 'generator':{
   let radius=m==='badgecut'?168:192;
   for(let i=0;i<3;i++)ring(x,y,radius-i*26,radius*.72-i*19,rgb(i%2?a:b,.45),2.3,-.17,t*.27+i,t*.27+i+5.3);
   for(let i=0;i<16;i++){let th=i*TAU/16+(m==='clock'?0:t*.24);path([[x+Math.cos(th)*radius,y+Math.sin(th)*radius*.74],[x+Math.cos(th)*(radius-13),y+Math.sin(th)*(radius*.74-10)]],rgb(a,.56),1.7);}
   if(m==='clock')path([[x,y],[x+Math.cos(t*.38)*114,y+Math.sin(t*.38)*78]],rgb(b,.81),3);
   if(m==='badgecut')gem(x-225,y+105,58,'cut',a,b,t*.27);
   if(m==='generator'||m==='turbine')for(let k=0;k<3;k++){const th=t*.77+k*TAU/3;ring(x,y,87,61,rgb(a,.74),7,0,th,th+1.19);}
   break;
 }
 case 'rend':case 'frozenbolt':case 'lightning':case 'thunder':case 'rails':{
   for(let i=0;i<3;i++)fork(690+i*159,106-i*20,119,t+i*.6,i%2?a:b);
   if(m==='rend')for(let i=0;i<5;i++)ring(x+17,y,147+i*21,71+i*14,rgb(b,.41),2,-.49,2.7,6.4);
   if(m==='rails')for(let i=-4;i<=4;i++)path([[x+39*i,354],[x+137*i,550]],rgb(i%2?a:b,.45),2);
   if(m==='frozenbolt')for(let i=0;i<5;i++)gem(609+i*104,447+i%2*23,58-i*4,'prism',b,a,.18*i);
   break;
 }
 case 'nacre':case 'opal':case 'jade':case 'prism':case 'refraction':case 'shard':case 'shell':case 'glacier':{
   for(let i=0;i<5;i++){const xx=610+i*123, yy=390+33*Math.sin(i*2+t*.65);const form=m==='jade'?'jade':m==='opal'||m==='nacre'?'oval':m==='shard'?'shard':'prism';gem(xx,yy,52+(i%3)*20,form,i%2?a:b,b,Math.sin(t+i)*.20);}
   if(m==='refraction'||m==='shell')for(let i=0;i<6;i++){const angle=i*TAU/6+t*.15;path([[x,y],[x+365*Math.cos(angle-.08),y+252*Math.sin(angle-.08)],[x+327*Math.cos(angle+.05),y+230*Math.sin(angle+.05)]],rgb(a,.10),1,rgb(i%2?a:b,.14));}
   break;
 }
 case 'sword':case 'rampart':case 'dynamax':case 'eclipse':case 'drain':case 'crescent':{
   if(m==='sword'){for(let i=0;i<6;i++)bez(476,295+i*29,711,249+i*22,941,371-i*24,1184,310+i*6,rgb(i%2?a:b,.12+s*.05),13+i);}
   if(m==='rampart'){const y0=y-148;for(let i=0;i<3;i++){const u=i*17;path([[x,y0-u],[x+134+u,y0+45],[x+110+u,y0+213],[x,y0+313+u],[x-110-u,y0+213],[x-134-u,y0+45],[x,y0-u]],rgb(i%2?a:b,.48-i*.09),2.7);}}
   if(m==='dynamax'){glow(x+70,y-48,185,a,.49);for(let i=0;i<5;i++){ring(x,y+66-i*21,133+i*18,20+i*9,rgb(i%2?a:b,.49-i*.047),3,-.2,t*.45+i,t*.45+i+4.22);}}
   if(m==='eclipse'||m==='crescent'||m==='drain'){glow(x,y-58,210,b,.51);ctx.beginPath();ctx.ellipse(x,y-58,122,102,0,0,TAU);ctx.fillStyle=rgb('#0b0a16',.9);ctx.fill();ring(m==='crescent'?x-21:x,y-55,125,104,rgb(a,.71),3,0,m==='crescent'?1.18:0,m==='crescent'?5.20:TAU);}
   if(m==='drain')for(let i=0;i<3;i++)ring(x,y+71,213-i*35,70-i*12,rgb(a,.41-i*.06),2,-.22,t*.31+i,t*.31+i+4.13);
   break;
 }
 case 'life':case 'roots':case 'bough':case 'evergreen':case 'wheat':{
   for(let i=0;i<6;i++){let ax=580+i*102,ey=(m==='life'?232:192)+i%3*38;bez(ax-92,532,ax-33,494,ax+61,314,ax+34,ey,rgb(i%2?a:b,.44),3.3);for(let j=0;j<4;j++){let ox=ax+(j%2?44:-4),oy=ey+j*49;bez(ox,oy+74,ox-61,oy+19,ox+74,oy+18,ox+50,oy-13,rgb(b,.37),1.5);}}
   if(m==='life')for(let i=0;i<6;i++)glow(x+(i-2.5)*49,185+((i%2)*25),51,i%2?a:b,.45+s*.12);
   break;
 }
 case 'cells':case 'circuit':{
   for(let i=0;i<7;i++)for(let j=0;j<4;j++){let xx=591+i*81+(j%2?38:0),yy=174+j*64;if(m==='cells')path([...poly(xx,yy,30,6,.55),poly(xx,yy,30,6,.55)[0]],rgb(i%2?a:b,.27+.17*Math.sin(t+i+j)),1.8);else path([[xx-25,yy],[xx,yy],[xx+20,yy+20],[xx+48,yy+20]],rgb(a,.34),1.9);}
   break;
 }
 case 'hoof':case 'steps':case 'spire':{
   for(let i=0;i<8;i++){const spread=40+i*18;path([[x-spread,286+i*29],[x+spread,286+i*29]],rgb(i%2?a:b,.46),2+i*.13);}
   if(m==='hoof')for(let i=0;i<4;i++)ring(x,y+105,71+i*30,24+i*11,rgb(a,.31),2,0,0,TAU);
   if(m==='spire')for(let i=0;i<4;i++)path([[x+i*43,49],[x+i*71,438]],rgb(a,.39),3);
   break;
 }
 case 'console':case 'twin':{
   if(m==='twin'){consoleArt(744,278,a,b,true);consoleArt(956,310,b,a,true);}
   else consoleArt(x,y,a,b);
   break;
 }
 case 'fireworks':{
   for(let k=0;k<4;k++){const h=585+k*143,v=139+(k%2)*104,f=(t/TAU+k*.37)%1;for(let i=0;i<19;i++){const th=i*TAU/19,rad=25+f*127;path([[h+Math.cos(th)*(rad-22),v+Math.sin(th)*(rad-22)],[h+Math.cos(th)*rad,v+Math.sin(th)*rad]],rgb(k%2?a:b,.65*Math.sin(Math.PI*f)),2);}}
   break;
 }
 case 'eggs':case 'lanterns':case 'crown':{
   for(let i=0;i<3;i++){const u=x+(i-1)*136,v=y+31+Math.sin(t+i)*7;
     if(m==='crown')path([[u-71,v+25],[u-87,v-41],[u-41,v-11],[u,v-65],[u+41,v-11],[u+87,v-41],[u+71,v+25],[u-71,v+25]],rgb(a,.63),2,rgb(b,.22));
     else {glow(u,v,74,i%2?a:b,.38);ring(u,v,m==='eggs'?36:45,m==='eggs'?54:31,rgb(a,.63),2);if(m==='lanterns'){path([[u-21,v+8],[u-1,v+16],[u+22,v+8]],rgb(a,.85),3);path([[u-19,v-3],[u-10,v-11],[u-3,v-3]],rgb(a,.85),2);path([[u+4,v-3],[u+12,v-11],[u+21,v-3]],rgb(a,.85),2);}else path([[u-33,v],[u-12,v+9],[u,v],[u+12,v+9],[u+33,v]],rgb(a,.69),2);}
   }break;
 }
 }
}
function particles(r,t){
 const a=r.a,b=r.b,fx=r.p, density=matchMedia('(max-width: 640px)').matches?16:34;
 for(let i=0;i<density;i++){
   const base=((i*541)%997)/997, seed=((i*1177)%911)/911, w=(t/TAU*(i%3*.12+.55)+base)%1;
   let x=463+seed*730+Math.sin(t*.81+i)*32, y=48+((i*107)%493), s=2+(i%5),alpha=(.22+.39*Math.sin(w*Math.PI)), c=rgb(i%3?a:b,alpha);
   if(['bubbles','embers','cinders','pollen','electrons','redcloud','sunrays','columns'].includes(fx))y=554-w*520;
   if(['rain','snow','petals','leaves','feathers','pressure','ice','mist','dust'].includes(fx))y=30+w*540;
   if(['wind','tendrils','ribbon','scan','signal'].includes(fx))x=449+w*744;
   if(['gravity','spectrum','pearls','stairs','glints'].includes(fx)){const angle=seed*TAU+t*.28,rad=235*(fx==='gravity'?1-w:.5+w*.54); x=846+Math.cos(angle)*rad; y=288+Math.sin(angle)*rad*.59;}
   ctx.fillStyle=c;
   if(fx==='rain')path([[x,y],[x-11,y+22]],c,1.4);
   else if(fx==='bubbles'||fx==='pearls')ring(x,y,s+1,s+1,c,1.5);
   else if(fx==='snow'||fx==='glints'||fx==='sparks'||fx==='stars') {path([[x-s,y],[x+s,y]],c,1.1);path([[x,y-s],[x,y+s]],c,1.1);}
   else if(['feathers','feather','leaves','petals','hearts','clover'].includes(fx)){ctx.beginPath();ctx.ellipse(x,y,s*1.5,s*.64,t+i,0,TAU);ctx.fill();}
   else if(['wind','tendrils','columns','sunrays','scan','signal'].includes(fx)){ctx.fillRect(x,y,s*(fx==='columns'?1:9),1.7);}
   else if(fx==='ice'||fx==='spectrum')path(poly(x,y,s+1,4,t*.3),c,1,c);
   else {ctx.beginPath();ctx.arc(x,y,s*.59,0,TAU);ctx.fill();}
 }
}
function draw(){
 const r=selected, phase=elapsed/r.period*TAU;
 ctx.clearRect(0,0,W,H);ctx.fillStyle='#0d1726';ctx.fillRect(0,0,W,H);
 if(pending6.has(r.key)){cover(image(r.bg),-12,-5,W+24,H+10);physical6(r,phase);return;}
 if(r.key==='blackwhitedsi'){ctx.save();ctx.filter='blur(25px)';cover(image(r.bg),-36,-36,W+72,H+72,0);ctx.restore();ctx.fillStyle='rgba(4,9,18,.38)';ctx.fillRect(0,0,W,H);}else cover(image(r.bg),-12,-5,W+24,H+10,Math.sin(phase*.5)*6);
 const v=ctx.createLinearGradient(0,0,W,0);v.addColorStop(0,'#07101bf7');v.addColorStop(.34,'#07101bbf');v.addColorStop(.66,'#09111a31');v.addColorStop(1,'#0c101525');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);if(r.key==='blackwhitedsi')pairedDSi5(r,phase);else if(hand4.has(r.key))sheen4(r,phase);else if(active3.has(r.key))r3Art(r,phase);else{if(r.key!=="groudon"&&!revisionReplacesGeneric(r))effects(r,phase);revision2(r,phase);}extra5(r,phase,false);groudonBannerFaults(elapsed);
 if(r.cameo){ctx.save();ctx.globalAlpha=.88;fit(image(r.cameo),520+Math.sin(phase)*80,128+Math.sin(phase*.8)*26,104,92);ctx.restore();}
 if(r.art){const water=['current','surface','maelstrom','sea'].includes(r.fx), side=water?19:7;
   ctx.save();ctx.shadowColor=rgb(r.a,.47);ctx.shadowBlur=21;fit(image(r.art),572+Math.sin(phase)*side,32+Math.sin(phase+(water?0:.5))*(water?14:8),551,538);ctx.restore();}
 if(hand4.has(r.key)){}else if(active3.has(r.key))r3Art(r,phase,true);else{if(r.key!=="groudon"&&!revisionReplacesGeneric(r))effects(r,phase,true);revision2(r,phase,true);if(LOCKED.has(r.key)||!ice2.has(r.key))particles(r,phase);}extra5(r,phase,true);
 let vignette=ctx.createLinearGradient(0,0,0,H);vignette.addColorStop(0,'#070c1666');vignette.addColorStop(.46,'#0a103100');vignette.addColorStop(1,'#070b13aa');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
}

function stoneFault(c,r,W,H,t,line,poly,haze,glow){
 const narrow=W<660,u=narrow?48:Math.min(143,W*(r.banner?.204:.104)), warm=r.key==='shinyprimalgroudon'?'#ffcc71':'#ff8849';
 // Silhouettes stay attached to the ground. Only heat, reflected light and ash move.
 const trunk=[[-.27,1.025,18],[.12,.964,15],[.06,.932,13],[.39,.893,14],[.28,.854,9],[.67,.805,8],[.43,.770,5],[.57,.746,5],[.38,.716,3],[.49,.691,2],[.37,.669,0]];
 const branches=[
   [[.39,.893,8],[.67,.899,7],[.76,.869,5],[.99,.864,3],[1.07,.829,2],[1.25,.817,0]],
   [[.67,.805,5],[.92,.811,4],[1.03,.775,3],[1.22,.762,1],[1.36,.734,0]],
   [[.43,.770,5],[.19,.774,4],[.04,.747,3],[-.18,.741,1],[-.36,.71,0]],
   [[.12,.964,6],[.51,.957,5],[.55,.930,3],[.84,.923,2],[.93,.906,0]],
   [[.76,.869,3],[.79,.843,2],[.91,.834,0]]
 ];
 for(let side=0;side<2;side++){
   const D=side?-1:1, edge=side?W:0, sky=side?.036:0, shift=side?.05:0;
   for(const [i,route] of [trunk,...branches].entries()){
     const p=[];
     for(let j=0;j<route.length-1;j++){
       const [a,b,d]=route[j],[e,f,g]=route[j+1];
       for(let k=0;k<4;k++){
         const F=k/4,pos=(j*11+k+side*61+i*81), rnd=rand9(pos,9)-.5;
         const x=edge+D*((a+(e-a)*F+shift)*u+(k?rnd*u*.096:0));
         const y=H*(b+(f-b)*F-sky)+(k?(rand9(pos,3)-.5)*9:0);
         p.push({x,y,w:(d+(g-d)*F)*(narrow?.51:1)*(.88+.32*rand9(pos,1))});
       }
     }
     const [lx,ly,lw]=route.at(-1);p.push({x:edge+D*(lx+shift)*u,y:H*(ly-sky),w:lw});
     const lips=p.map((P,j)=>{
       const Q=p[Math.min(p.length-1,j+1)],A=p[Math.max(0,j-1)],vx=Q.x-A.x,vy=Q.y-A.y,len=Math.hypot(vx,vy)||1;
       const nx=-vy/len,ny=vx/len,ww=P.w, chip=1+2.5*rand9(j+i*45+side*19,12);
       return {...P,nx,ny,L:[P.x+nx*ww*.73,P.y+ny*ww*.73],R:[P.x-nx*ww*.52,P.y-ny*ww*.52],O:[P.x+nx*(ww*.73+chip),P.y+ny*(ww*.73+chip)],B:[P.x-nx*(ww*.52+chip),P.y-ny*(ww*.52+chip)]};
     });
     const points=k=>lips.map(x=>x[k]), rev=k=>points(k).reverse();
     // Rough, dark void between one lit rock face and the fractured shadow lip.
     poly([...points('O'),...rev('B')],'#20100c',.81);
     poly([...points('L'),...rev('R')],'#0b0708',.96);
     for(let j=0;j<lips.length-1;j++){
       const P=lips[j],Q=lips[j+1],rho=rand9(j+i*51+side*4,5), wave=.5+.5*Math.sin(t*(.9+r.m*.07)-j*.33+i*1.3+side);
       poly([P.O,Q.O,Q.L,P.L],rho>.63?'#987261':'#604135',.50+rho*.31);
       poly([P.R,Q.R,Q.B,P.B],rho>.69?'#825542':'#35231e',.75);
       if((r.banner?rho>.26:rho>.48)&&P.w>(narrow?1.6:2.7)){
         const hot=warm, center=P.w*.31, base=[P.x+P.nx*center,P.y+P.ny*center];
         line([base,[Q.x+Q.nx*Q.w*.29,Q.y+Q.ny*Q.w*.29]],hot,(r.banner?.40:.23)+wave*.53,Math.max(.71,P.w*(r.banner?.26:.18)));
         if(rho>.84){haze(base[0],base[1],5+P.w*1.2,.53,hot,.17+wave*.16);
           line([[P.L[0]+P.nx,P.L[1]+P.ny],Q.L],'#ec9a5d',.35+wave*.33,1);}
       }
       if(i===0&&j%3===2&&P.w>2){
         const z=(2+rho*7)*(narrow?.67:1), x=P.O[0]+z*P.nx,y=P.O[1]+z*P.ny;
         poly([[x-z*.70,y+z*.35],[x-z*.16,y-z*.62],[x+z*.56,y-z*.25],[x+z*.72,y+z*.38],[x-z*.31,y+z*.85]],rho>.65?'#826052':'#4a332c',.76);
         line([[x-z*.7,y+z*.35],[x-z*.16,y-z*.62],[x+z*.56,y-z*.25]],'#b78b71',.34,.75);
       }
     }
     if(i<=2)for(let j=0;j<6;j++){
       const rnd=rand9(j+side*29+i*12,10), P=lips[2+(j*7)%(lips.length-3)], u0=fract9(rnd+t*(.22+rnd*.15));
       const py=P.y-u0*(21+rnd*43),px=P.x+D*Math.sin(u0*2+j)*u0*12,o=Math.sin(Math.PI*u0)**2;
       glow(px,py,(1.3+rnd*1.85)*(narrow?.76:1),warm,o*.61);
     }
   }
 }
}

function groudonBannerFaults(el){
 if(selected?.key!=='groudon')return;
 ctx.save();ctx.beginPath();ctx.rect(0,330,1200,270);ctx.clip();
 const line=(p,k,a,w=1)=>{ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=rgb(k,a);ctx.lineWidth=w;ctx.stroke();};
 const poly=(p,k,a)=>{ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=rgb(k,a);ctx.fill();};
 const haze=(x,y,r,s,k,a)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,s);glow(0,0,r,k,a);ctx.restore();};
 // Use the same tapered, chipped routes as the page; preserve the banner subject at center.
 ctx.translate(0,-47);ctx.scale(1.60,1.06);
 stoneFault(ctx,{...selected,m:7,banner:true},750,600,el,line,poly,haze,glow);
 ctx.restore();
}

 function paint(time){
  if(!selected)return false;
  elapsed=time;
  const required=[selected.bg,selected.art,...(selected.pair||[])].filter(Boolean);
  if(required.map(image).some(pic=>!readable(pic)))return false;
  draw();
  if(!announced){announced=true;ready(selected.key);}
  return true;
 }
 return {select(key){selected=byKey.get(key)||null;announced=false;},paint};
}
})(window);
