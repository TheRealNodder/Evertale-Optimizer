/* Connect reviewed theme art to the live theme picker. No review UI or storage. */
(function(w,d){
'use strict';
const root=d.documentElement;
/* The seven Evertale element themes show their own scenery; elemental-themes.css supplies the picture. */
const ELEMENT_ICON={cinderfall:'Fire',undertow:'Water',frostbite:'Water',thunderwake:'Storm',worldroot:'Earth',dawnspire:'Light',voidcrown:'Dark'};
function elementBanner(main){
 const make=(tag,name)=>{const node=d.createElement(tag);if(name)node.className=name;return node;};
 const hero=make('section','reviewedThemeBanner elementBanner');hero.hidden=true;
 const art=make('div','elementBanner__art'),light=make('div','elementBanner__light');
 art.setAttribute('aria-hidden','true');light.setAttribute('aria-hidden','true');
 const copy=make('div','reviewedThemeBanner__copy'),group=make('span'),icon=make('img'),element=make('b'),heading=make('h2');
 icon.alt='';icon.width=icon.height=30;icon.onerror=()=>{icon.hidden=true;};
 const toggle=make('button','themeMotionToggle reviewedThemeBanner__motion');toggle.type='button';
 group.append(icon,element);copy.append(group,heading);hero.append(art,light,copy,toggle);
 w.EvertaleTheme.bindMotionControl(toggle);main.prepend(hero);
 const sync=()=>{
  const theme=w.EvertaleTheme.getActiveTheme(),name=ELEMENT_ICON[theme?.key];
  hero.hidden=!name;if(!name||hero.dataset.element===theme.key)return;
  const [kind,title]=String(theme.label).split(' · ');
  hero.dataset.element=theme.key;icon.hidden=false;icon.src='https://ik.imagekit.io/r8fsa98s9/UI/'+name+'.png';
  element.textContent='Evertale · '+kind;heading.textContent=title||theme.label;hero.setAttribute('aria-label',heading.textContent+' scenery');
 };
 d.addEventListener('evertale:theme-applied',sync);sync();
}
function boot(){
 const page=d.querySelector('main.page');
 if(page&&w.EvertaleTheme)elementBanner(page);
 const effects=w.PageAtmosphere, renderer=w.EvertaleReviewedBanner, holidays=w.EvertaleHolidayArt, seasons=w.EvertaleSeasonArt;
 const main=d.querySelector('main.page');
 if(!main||!effects||!renderer||!w.EvertaleTheme)return;
 const canvas=d.createElement('canvas');canvas.id='pageAtmosphere';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const backdrop=d.createElement('div');backdrop.id='reviewedHolidayBackdrop';backdrop.hidden=true;backdrop.setAttribute('aria-hidden','true');
 const hero=d.createElement('section');hero.className='reviewedThemeBanner';hero.hidden=true;
 const banner=d.createElement('canvas');banner.width=1200;banner.height=600;banner.setAttribute('aria-hidden','true');
 // The banner is composed on a 1200x600 stage; only the number of drawn pixels follows the screen.
 const sharpen=()=>{
  const wanted=banner.clientWidth*(w.devicePixelRatio||1)/1200, k=W<700?1:Math.max(1,Math.min(1.75,Math.ceil(wanted*4)/4));
  if(banner.width===1200*k)return;
  banner.width=1200*k;banner.height=600*k;banner.getContext('2d').setTransform(k,0,0,k,0,0);
 };
 const copy=d.createElement('div');copy.className='reviewedThemeBanner__copy';
 const group=d.createElement('span'),heading=d.createElement('h2'),caption=d.createElement('p');
 const credits=d.createElement('a');credits.className='reviewedThemeBanner__credit';
 credits.href='https://github.com/TheRealNodder/Evertale-Optimizer/blob/main/docs/THEME_ARTWORK.md';credits.textContent='Fan artwork credits';
 const toggle=d.createElement('button');toggle.className='themeMotionToggle reviewedThemeBanner__motion';toggle.type='button';
 copy.append(group,heading,caption);hero.append(banner,copy,credits,toggle);
 w.EvertaleTheme.bindMotionControl(toggle);
 main.prepend(hero);d.body.append(backdrop,canvas);
 const drawBanner=renderer.create(banner,(key)=>{
   if(key!==current?.key)return;
   root.setAttribute('data-reviewed-banner',key);hero.hidden=false;sharpen();
   draw();
 });
 if(!drawBanner){hero.remove();backdrop.remove();canvas.remove();return;}
 const reduced=w.matchMedia('(prefers-reduced-motion: reduce)');
 let current=null, W=0,H=0, last=0,t=2.7,frame=0,bannerInView=true;
 const mayAnimate=()=>current&&!d.hidden&&!reduced.matches&&root.getAttribute('data-theme-motion')!=='paused';
 function draw(){
  if(!current||d.hidden||!W||!H)return;
  ctx.clearRect(0,0,W,H);(current.holiday?holidays:current.season?seasons:effects).paint(ctx,current,W,H,t);
  if(bannerInView)drawBanner.paint(t);
 }
 function tick(now){
   frame=0;if(!mayAnimate())return;
   if(!last||now-last>=29){if(last)t+=Math.min(.075,(now-last)/1000);last=now;draw();}
   frame=w.requestAnimationFrame(tick);
 }
 function motion(){
   if(frame)w.cancelAnimationFrame(frame);frame=0;last=0;draw();
   if(mayAnimate())frame=w.requestAnimationFrame(tick);
 }
 function sync(){
  const key=w.EvertaleTheme.getActiveTheme()?.key;
  const next=holidays?.get(key)||seasons?.get(key)||effects.byKey.get(key)||null;
  if(next===current)return;
  current=next;canvas.hidden=!current;root.removeAttribute('data-reviewed-banner');hero.hidden=true;
  root.removeAttribute('data-reviewed-holiday');
  root.removeAttribute('data-reviewed-season');
  backdrop.hidden=!current?.art;
  if(backdrop.hidden){
   backdrop.style.removeProperty('--reviewed-landscape');
   backdrop.style.removeProperty('--reviewed-portrait');
  }else{
   root.setAttribute(current.holiday?'data-reviewed-holiday':'data-reviewed-season',current.key);
   backdrop.style.setProperty('--reviewed-landscape','url("'+current.art+'")');
   backdrop.style.setProperty('--reviewed-portrait','url("'+(current.phoneArt||current.art)+'")');
  }
  if(current){
   root.setAttribute('data-page-art',current.key);
   const row=renderer.get(current.key);
   if(row){hero.style.setProperty('--banner-scene','url("'+(row.real||row.bg)+'")');group.textContent=row.group;heading.textContent=row.label;caption.textContent=row.title;hero.setAttribute('aria-label',row.label+' artwork');}
   t=current.season?3:2.7;bannerInView=true;drawBanner.select(current.key);
  }else{root.removeAttribute('data-page-art');drawBanner.select(null);}
  motion();
 }
 function resize(){
   W=w.innerWidth;H=w.innerHeight;
   const scale=Math.min(w.devicePixelRatio||1,W<700?1.2:1.5);
   canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);ctx.setTransform(scale,0,0,scale,0,0);if(!hero.hidden)sharpen();draw();
 }
 if('IntersectionObserver' in w)new IntersectionObserver(([entry])=>{bannerInView=entry.isIntersecting;if(bannerInView)draw();}).observe(hero);
 d.addEventListener('evertale:theme-applied',sync);
 d.addEventListener('evertale:theme-motion',motion);
 d.addEventListener('visibilitychange',motion);
 reduced.addEventListener('change',motion);w.addEventListener('resize',resize,{passive:true});
 new MutationObserver(motion).observe(root,{attributes:true,attributeFilter:['data-theme-motion']});
 resize();sync();
}
d.readyState==='complete'?boot():d.addEventListener('DOMContentLoaded',boot,{once:true});
})(window,document);
