/* Ambient artwork for game editions and Pokémon. No player, page transition, or UI input. */
(function(w,d){
  'use strict';
  const versions={
    gold:['hooh','dawn','Ho-Oh','Johto · Game Boy Color'],silver:['lugia','deep','Lugia','Johto · Game Boy Color'],
    ruby:['groudon','fault','Groudon','Hoenn · Game Boy Advance'],sapphire:['kyogre','deep','Kyogre','Hoenn · Game Boy Advance'],
    emerald:['rayquaza','storm','Rayquaza','Hoenn · Game Boy Advance'],
    diamond:['dialga','diamond','Dialga','Sinnoh · Nintendo DS'],pearl:['palkia','pearl','Palkia','Sinnoh · Nintendo DS'],
    platinum:['giratina-origin','portal','Giratina · Origin Forme','Sinnoh · Nintendo DS']
  };
  const scenes={
    hooh:'dawn',lugia:'deep',suicune:'north',groudon:'fault',kyogre:'deep',rayquaza:'storm',shinyprimalgroudon:'fault',shinyprimalkyogre:'deep',shinymegarayquaza:'storm',
    dialga:'diamond',palkia:'pearl',giratina:'portal',arceus:'temple',reshiram:'furnace',zekrom:'lightning',blackkyurem:'glacier',whitekyurem:'glacier',
    xerneas:'canopy',yveltal:'eclipse',zygarde:'cave',solgaleo:'dawn',lunala:'lunar',ultranecrozma:'prism',zacian:'mist',zamazenta:'mist',
    eternatus:'darkest',koraidon:'mesa',miraidon:'lightning',terapagos:'prism'
  };
  let key='',banner,animationLayer;
  const make=(tag,cls)=>{const n=d.createElement(tag);n.className=cls;return n;};
  function syncMotion(){
    const root=d.documentElement;
    root.style.setProperty('--ga-state',root.getAttribute('data-theme-motion')==='paused'?'paused':'running');
  }
  function sync(){
    syncMotion();
    const cfg=w.EvertaleTheme?.getActiveTheme?.();
    const version=cfg&&versions[cfg.key], effect=cfg&&(version?.[1]||scenes[cfg.key]);
    if(!effect){banner?.remove();animationLayer?.remove();key='';d.documentElement.removeAttribute('data-game-ambient');return;}
    if(cfg.key===key&&animationLayer?.parentNode)return;
    banner?.remove();animationLayer?.remove();
    const fx=d.getElementById('siteThemeFx');
    if(!fx)return;
    key=cfg.key;
    const root=d.documentElement;
    root.setAttribute('data-game-ambient',effect);
    animationLayer=make('div','gameAmbientBeyond');animationLayer.setAttribute('aria-hidden','true');
    fx.append(animationLayer);
    if(!version)return;
    const main=d.querySelector('main.page');
    if(!main)return;
    const base=d.baseURI||w.location.href;
    const art=(file)=>new URL('assets/themes/'+file,base).href;
    banner=make('section','gameAmbientEdition');banner.setAttribute('aria-label',cfg.label+' artwork');
    const picture=make('picture','gameAmbientPicture');
    const mobile=make('source','');mobile.media='(max-width: 700px)';mobile.srcset=art('scenes/'+key+'-mobile.webp');
    const scenery=make('img','');scenery.alt='';scenery.decoding='async';scenery.src=art('scenes/'+key+'.webp');
    picture.append(mobile,scenery);
    const ink=make('div','gameAmbientLabel');
    const over=make('div','gameAmbientRegion');over.textContent=version[3];
    const heading=make('h2','gameAmbientName');heading.textContent=version[2];
    ink.append(over,heading);
    const face=make('img','gameAmbientActor');face.alt='';face.decoding='async';face.src=art('pokemon/'+version[0]+'.png');
    banner.append(picture,ink,face);
    main.insertBefore(banner,main.firstChild);
  }
  w.EvertaleGameAmbient=Object.freeze({versions:Object.freeze(Object.keys(versions)),characters:Object.freeze(Object.keys(scenes)),effect:key=>versions[key]?.[1]||scenes[key]||null,art:key=>versions[key]?.[0]||null});
  d.addEventListener('evertale:theme-applied',sync,true);
  d.addEventListener('evertale:theme-motion',syncMotion);
  d.readyState==='loading'?d.addEventListener('DOMContentLoaded',sync,{once:true}):sync();
})(window,document);
