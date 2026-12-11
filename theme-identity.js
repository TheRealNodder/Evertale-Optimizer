/* Presentation-only accents. Existing artwork, theme picker and game state stay untouched. */
(function(g,d){
  'use strict';
  const rows={
    hooh:['feather','Rainbow Wing'],lugia:['wave','Whirlpool Islands'],suicune:['ribbon','North Wind'],
    groudon:['fissure','Continental fissures'],kyogre:['wave','Primordial tides'],rayquaza:['delta','Sky Pillar · Delta winds'],
    shinyprimalgroudon:['fissure','Desolate Land'],shinyprimalkyogre:['wave','Primordial Sea'],shinymegarayquaza:['delta','Delta Stream'],
    dialga:['clock','Time rings'],palkia:['rift','Spatial rift'],giratina:['rift','Distortion World'],arceus:['halo','Creation wheel'],
    reshiram:['flame','TurboBlaze'],zekrom:['bolt','Teravolt'],blackkyurem:['ice','Freeze Shock'],whitekyurem:['ice','Ice Burn'],
    xerneas:['antler','Rainbow antlers'],yveltal:['wing','Oblivion Wing'],zygarde:['cell','Cells assembling'],
    solgaleo:['sun','Radiant Sun'],lunala:['moon','Full Moon'],ultranecrozma:['prism','Prismatic Light'],
    zacian:['blade','Behemoth Blade'],zamazenta:['shield','Dauntless Shield'],eternatus:['core','Dynamax core'],
    koraidon:['ribbon','Scarlet plumes'],miraidon:['bolt','Electric terrain'],terapagos:['cell','Stellar shell'],
    gold:['ingot','Johto · Gold','hooh'],silver:['ingot','Johto · Silver','lugia'],
    ruby:['oval','Hoenn · Ruby','groudon'],sapphire:['oval','Hoenn · Sapphire','kyogre'],emerald:['cut','Hoenn · Emerald','rayquaza'],
    diamond:['brilliant','Sinnoh · Diamond','dialga'],pearl:['pearl','Sinnoh · Pearl','palkia'],platinum:['ingot','Sinnoh · Platinum','giratina'],
    quartz:['prism','Quartz points'],amethyst:['prism','Amethyst cluster'],topaz:['oval','Faceted topaz'],
    opal:['pearl','Opal cabochon'],jade:['jade','Carved jade'],obsidian:['shard','Obsidian glass'],
    crimsonblack:['ds','DS Lite · Crimson / Black'],cobaltblack:['ds','DS Lite · Cobalt / Black'],
    metallicrose:['dsi','DSi XL · Metallic Rose'],bronzexl:['dsi','DSi XL · Bronze'],blackwhitedsi:['paired','Black & White · DSi'],
    galaxystyle:['three','New 3DS XL · Galaxy Style'],superfamicom:['famicom','Super Famicom · New 3DS LL'],
    cinderfall:['flame','Erden · Fire'],undertow:['wave','Erden · Water'],frostbite:['ice','Erden · Ice'],
    thunderwake:['bolt','Erden · Storm'],worldroot:['leaf','Erden · Earth'],dawnspire:['sun','Erden · Light'],voidcrown:['halo','Erden · Dark'],
    spring:['bloom','First blossoms'],summer:['sun','Summer sun'],autumn:['leaf','Falling maple'],winter:['ice','Snow crystals'],
    newyear:['spark','Midnight fireworks'],valentine:['heart','Valentine hearts'],stpatrick:['clover','Shamrocks'],
    easter:['egg','Painted eggs'],independence:['flag','Stars & stripes'],halloween:['pumpkin','Jack-o’-lanterns'],
    thanksgiving:['harvest','Harvest wheat'],christmas:['tree','Evergreen ornaments'],
    midnight:['moon','Moonlit sky'],aurora:['ribbon','Aurora ribbons'],sakura:['bloom','Cherry blossoms'],ocean:['wave','Ocean swells'],
    ember:['flame','Rising embers'],royal:['crown','Royal crest'],cyber:['chip','Circuit traces'],forest:['leaf','Forest canopy'],
    cosmic:['halo','Orbital rings'],sunrise:['sun','Dawn rays']
  };
  const motifs={
    feather:'M8 25Q8 10 27 3Q29 19 11 25L5 30M10 24L23 9M14 19L14 12M19 14L25 14',
    wave:'M2 14Q9 5 16 14T30 14M2 22Q9 13 16 22T30 22M2 27Q9 18 16 27T30 27',
    ribbon:'M2 22C9 1 22 33 30 10M2 17C9-4 22 28 30 5',
    fissure:'M15 2L19 9 13 14 19 21 16 30M14 14L5 12 2 17M19 21L27 17 30 20',
    delta:'M27 8C22 1 4 4 5 12S27 20 27 13 16 6 13 12 18 23 5 27M25 5L29 2 30 10M9 6L13 9M19 16L18 21',
    clock:'M16 3A13 13 0 1 0 16 29 13 13 0 0 0 16 3ZM16 7V16L21 20M16 3V5M16 27V29M3 16H5M27 16H29',
    rift:'M23 2L11 10 21 12 8 21 18 21 9 31M29 8L26 15 30 19M3 8L7 12 3 20',
    halo:'M16 3A13 13 0 1 0 16 29 13 13 0 0 0 16 3ZM3 16L16 7 29 16 16 25ZM16 2V8M16 24V30',
    flame:'M17 2Q28 12 27 21Q26 30 16 30Q5 30 5 21Q5 15 10 11Q8 18 14 17Q20 12 17 2ZM16 28Q11 25 17 19Q23 26 16 28Z',
    bolt:'M19 2L5 18H14L11 30L27 12H18Z',
    ice:'M16 2V30M4 9L28 23M28 9L4 23M13 5L16 8 19 5M13 27L16 24 19 27M5 13L10 13 8 7M24 25L22 19 27 19M27 13L22 13 24 7M8 25L10 19 5 19',
    antler:'M16 29V16L10 13 4 5M10 13L9 5M7 9L2 9M16 16L22 13 28 5M22 13L23 5M25 9L30 9',
    wing:'M16 28L12 18 3 15 5 11 1 4 11 8 16 13 21 8 31 4 27 11 29 15 20 18Z',
    cell:'M16 3L27 9V23L16 29 5 23V9ZM16 9L22 13V19L16 23 10 19V13Z',
    sun:'M16 9A7 7 0 1 0 16 23 7 7 0 0 0 16 9ZM16 2V6M16 26V30M2 16H6M26 16H30M6 6L9 9M23 23L26 26M26 6L23 9M9 23L6 26',
    moon:'M24 5A13 13 0 1 0 28 24A12 12 0 0 1 24 5ZM24 10V18M20 14H28',
    prism:'M16 2L26 10V23L16 30 6 23V10ZM16 2V30M6 10L16 15 26 10',
    blade:'M6 27L25 7 30 3 27 11 11 27M4 21L13 30M4 29L9 24',
    shield:'M16 3L28 7 26 19Q23 26 16 30Q9 26 6 19L4 7ZM16 8V24M10 13H22',
    core:'M16 7L24 16 16 25 8 16ZM16 7V2M24 16L30 12M24 16L30 21M8 16L2 12M8 16L2 21M16 25V30',
    ingot:'M9 7H23L30 25H2ZM9 7L11 12H21L23 7M11 12L6 25M21 12L26 25M11 21H21',
    oval:'M16 3A10 13 0 1 0 16 29 10 13 0 0 0 16 3ZM10 11L16 7 22 11V21L16 25 10 21ZM6 16H10M22 16H26',
    cut:'M9 3H23L28 8V24L23 29H9L4 24V8ZM11 8H21L23 10V22L21 24H11L9 22V10Z',
    brilliant:'M8 6H24L30 13 16 29 2 13ZM2 13H30M8 6L11 13 16 6 21 13 24 6M11 13L16 29 21 13',
    pearl:'M16 4A12 12 0 1 0 16 28 12 12 0 0 0 16 4ZM8 14Q12 6 20 9M22 24L26 20',
    jade:'M16 4A12 12 0 1 0 16 28 12 12 0 0 0 16 4ZM16 11A5 5 0 1 0 16 21 5 5 0 0 0 16 11Z',
    shard:'M18 2L28 21 14 30 4 22 8 11ZM18 2L18 20 14 30M4 22L18 20 28 21',
    ds:'M5 3H27V14H5ZM4 17H28V29H4ZM10 19H22V27H10ZM6 23H9M24 23H26',
    dsi:'M4 2H28V14H4ZM3 17H29V30H3ZM9 19H23V28H9ZM16 15v1M5 23H8M25 23H27',
    paired:'M2 4H13V14H2ZM19 4H30V14H19ZM2 17H13V28H2ZM19 17H30V28H19ZM6 22H10M22 22H26',
    three:'M3 2H29V14H3ZM3 17H29V30H3ZM9 19H23V28H9ZM5 22A1 1 0 1 0 7 22 1 1 0 1 0 5 22ZM25 23H27',
    famicom:'M3 2H29V14H3ZM3 17H29V30H3ZM9 19H22V28H9ZM5 23H8M25 22H28',
    leaf:'M6 26Q3 8 26 5Q29 26 6 26ZM3 29L22 10M12 20L10 13M17 15L23 17',
    bloom:'M16 12C8-3 24-3 16 12C32 4 34 20 19 16C33 25 18 33 16 20C9 35 0 23 12 17C-3 20 1 5 16 12Z',
    spark:'M16 2V10M16 22V30M2 16H10M22 16H30M6 6L11 11M21 21L26 26M26 6L21 11M11 21L6 26',
    heart:'M16 27L4 15Q-2 4 9 4Q14 4 16 9Q18 4 23 4Q34 4 28 15Z',
    clover:'M16 16C4 12 8 0 16 8C24 0 28 12 16 16C30 8 33 22 23 22C21 30 14 28 16 16C11 29 1 26 6 20C0 13 9 10 16 16ZM16 16Q20 27 15 31',
    egg:'M16 3C23 3 28 14 28 21A12 9 0 0 1 4 21C4 14 9 3 16 3ZM6 15L11 18 16 15 21 18 26 15M6 23H26',
    flag:'M4 30V3H28V22H4M4 9H28M4 15H28M14 3V15',
    pumpkin:'M16 7C0 3 0 26 13 27H19C32 26 32 3 16 7ZM16 7L19 3M9 14L12 11 15 14ZM18 14L21 11 24 14ZM9 20L14 23 18 21 23 20',
    harvest:'M8 30L24 3M13 21Q5 20 6 13Q12 14 13 21ZM17 16Q9 15 10 8Q16 9 17 16ZM17 16Q25 18 27 11Q20 10 17 16ZM13 22Q21 24 23 17Q16 16 13 22Z',
    tree:'M16 2L23 12H19L28 22H19V30H13V22H4L13 12H9ZM10 19H22',
    crown:'M3 8L10 14 16 5 22 14 29 8 26 25H6ZM8 20H24',
    chip:'M8 8H24V24H8ZM12 12H20V20H12ZM12 3V8M20 3V8M12 24V29M20 24V29M3 12H8M3 20H8M24 12H29M24 20H29'
  };
  const family=(cfg)=>cfg.material;
  const slots={
    legendary:[[9,23,-18,96],[93,41,14,134],[8,76,-24,126],[92,88,16,91]],
    gem:[[8,14,-16,82],[91,23,18,120],[5,49,11,104],[94,58,-20,91],[7,81,-12,134],[89,90,17,78]],
    handheld:[[7,35,-10,96],[93,66,12,126],[8,89,-8,83]],
    other:[[8,23,-14,70],[92,51,16,93],[7,80,-8,84],[91,91,20,61]]
  };
  let selection='',header,field;
  const build=(tag,cls)=>{const e=d.createElement(tag);e.className=cls;e.setAttribute('aria-hidden','true');return e;};
  const icon=(motif)=>'<svg viewBox="0 0 32 32" focusable="false" aria-hidden="true"><path d="'+motifs[motif]+'"/></svg>';
  const describe=key=>rows[key]?.slice()??null;
  function sync(){
    const cfg=g.EvertaleTheme?.getActiveTheme?.(),row=describe(cfg?.key);
    const brand=d.querySelector('.brandTitle'),layer=d.getElementById('siteThemeFx');
    if(!row||!layer){
      header?.remove();field?.remove();selection='';
      d.documentElement.removeAttribute('data-theme-identity');
      d.documentElement.removeAttribute('data-theme-motif');
      return;
    }
    if(selection===cfg.key&&field?.parentNode===layer&&(!brand||header?.parentNode===brand))return;
    header?.remove();field?.remove();selection=cfg.key;
    const [motif,cue,versionArt]=row;
    const kind=family(cfg);
    const art=kind==='legendary'?cfg.key:versionArt;
    if(brand){
      header=build('span','themeIdentityBadge');header.setAttribute('title',cue);
      header.innerHTML=icon(motif);
      if(art){
        const img=build('img','themeIdentityPortrait');img.alt='';img.width=40;img.height=40;
        img.addEventListener('error',()=>img.remove(),{once:true});
        img.src=new URL('./assets/themes/pokemon/'+art+'.png',d.baseURI||g.location.href).href;header.append(img);
      }
      brand.append(header);
    }
    field=build('div','themeIdentityField');
    field.setAttribute('data-motif',motif);field.setAttribute('data-kind',kind);field.setAttribute('data-edition',cfg.key);
    for(const [i,[x,y,r,s]] of (slots[kind]||slots.other).entries()){
      const figure=build('span','themeIdentityFigure');figure.innerHTML=icon(motif);
      for(const [k,v] of Object.entries({'--ix':x+'%','--iy':y+'%','--ir':r+'deg','--is':s+'px','--id':-(i*2.7)+'s'}))figure.style.setProperty(k,v);
      field.append(figure);
    }
    layer.append(field);
    const symbol='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="none" stroke="white" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" d="'+motifs[motif]+'"/></svg>';
    d.documentElement.style.setProperty('--theme-identity-mask','url("data:image/svg+xml,'+encodeURIComponent(symbol)+'")');
    d.documentElement.setAttribute('data-theme-identity',kind);
    d.documentElement.setAttribute('data-theme-motif',motif);
  }
  g.EvertaleThemeIdentity=Object.freeze({describe,keys:Object.freeze(Object.keys(rows)),motifs:Object.freeze(Object.keys(motifs))});
  d.addEventListener('evertale:theme-applied',sync,true);
  d.readyState==='loading'?d.addEventListener('DOMContentLoaded',sync,{once:true}):sync();
})(window,document);
