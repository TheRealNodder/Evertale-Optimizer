
(function(w,d){
'use strict';
const rows=[{"key":"hooh","style":"feather","motif":"Soft rainbow-gradient ribbons glide across the page at varying heights, with a moving sheen","m":7,"a":"#ffbd73","b":"#a4f3b0","seed":41,"holiday":false},{"key":"lugia","style":"water","motif":"Blue-silver ribbons stay in place as soft ripples travel sideways through them","m":4,"a":"#8de7ff","b":"#b7b9f9","seed":220,"holiday":false},{"key":"suicune","style":"aurora","motif":"Translucent northern ribbons mix fast blue-green surface wind and slow water ripples","m":2,"a":"#a1c7ff","b":"#b8f4ed","seed":399,"holiday":false},{"key":"groudon","style":"fault","motif":"Broken volcanic slabs split into branching fissures, with heat glowing within","m":7,"a":"#fc623f","b":"#ffd778","seed":578,"holiday":false},{"key":"kyogre","style":"rain","motif":"Ocean-blue ribbons ride broad underwater swells beneath rain","m":5,"a":"#4eabff","b":"#e87c91","seed":757,"holiday":false},{"key":"rayquaza","style":"wind","motif":"Four distinct wind shapes cross and dissolve: sheet, split ribbon, curl and broken wisps","m":7,"a":"#78f5ba","b":"#ffe47c","seed":936,"holiday":false},{"key":"shinyprimalgroudon","style":"fault","motif":"Gold heat flickers under jagged obsidian lips and across chipped stone","m":3,"a":"#ffd263","b":"#ff663f","seed":1115,"holiday":false},{"key":"shinyprimalkyogre","style":"water","motif":"Primal sea ribbons ripple in magenta and indigo with pale foam and bubbles","m":6,"a":"#ed8cbf","b":"#ffdb76","seed":1294,"holiday":false},{"key":"shinymegarayquaza","style":"wind","motif":"Gold and red gusts race across the storm in four silhouettes","m":3,"a":"#ffe276","b":"#ea6960","seed":1473,"holiday":false},{"key":"dialga","style":"dial","motif":"Ghostly clock faces and delayed hands drift through blue-violet time ribbons","m":7,"a":"#87deff","b":"#d9f9ff","seed":1652,"holiday":false},{"key":"palkia","style":"prism","motif":"Magenta spatial seams stretch and bend around warped star paths","m":4,"a":"#ff9cdc","b":"#b7a0ff","seed":1831,"holiday":false},{"key":"giratina","style":"rift","motif":"A dark Distortion World portal swallows orbiting fragments behind its violet ribbon rim","m":5,"a":"#f0b876","b":"#ab67d0","seed":2010,"holiday":false},{"key":"arceus","style":"dial","motif":"Four gold spikes surround a luminous wheel with a roaming ivory glint","m":4,"a":"#fae2a4","b":"#b3efdd","seed":2189,"holiday":false},{"key":"reshiram","style":"embers","motif":"Pale blue flame cores fade to white-gold ash","m":6,"a":"#abe9ff","b":"#fff2ce","seed":2368,"holiday":false},{"key":"zekrom","style":"bolt","motif":"Forked blue lightning travels along changing outer routes without crossing the controls","m":6,"a":"#73f4ff","b":"#528bff","seed":2547,"holiday":false},{"key":"blackkyurem","style":"bolt","motif":"Ice-blue lightning crawls around fractured blue glacier shelves","m":3,"a":"#86d9ff","b":"#427ee4","seed":2726,"holiday":false},{"key":"whitekyurem","style":"thaw","motif":"Embers light the base of layered blue ice while low frost drifts past","m":5,"a":"#b4dbff","b":"#ff873a","seed":2905,"holiday":false},{"key":"xerneas","style":"branches","motif":"Rainbow gradient ribbons flow in the shape of infinity","m":4,"a":"#b4faf1","b":"#e8a7ff","seed":3084,"holiday":false},{"key":"yveltal","style":"feather","motif":"Crimson feathers sink into the dark perimeter","m":7,"a":"#f36391","b":"#821c56","seed":3263,"holiday":false},{"key":"zygarde","style":"cells","motif":"Green cells join into a slowly assembling hex lattice","m":6,"a":"#a0ff78","b":"#32cd89","seed":3442,"holiday":false},{"key":"solgaleo","style":"solar","motif":"A white-gold sun over the upper right sends rays down the page","m":6,"a":"#ffd874","b":"#fb803e","seed":3621,"holiday":false},{"key":"lunala","style":"lunar","motif":"Moonlight ribbons flow around a violet crescent","m":4,"a":"#cfabff","b":"#7cbdf4","seed":3800,"holiday":false},{"key":"ultranecrozma","style":"prism","motif":"Ultranecrozium Z crystals drift and turn while colored shards and white-gold glints orbit them","m":7,"a":"#fff0a5","b":"#d8ffff","seed":3979,"holiday":false},{"key":"zacian","style":"blade","motif":"Blue and gold wind ribbons sweep beside a glint like a sword slash","m":4,"a":"#ffebad","b":"#80c6e3","seed":4158,"holiday":false},{"key":"zamazenta","style":"shield","motif":"A beveled crimson shield catches gold light, not a floating gemstone","m":5,"a":"#fda0a6","b":"#ffc464","seed":4337,"holiday":false},{"key":"eternatus","style":"rift","motif":"Violet-black and red ribbons twist like ribs through the Dynamax storm","m":7,"a":"#fd477f","b":"#b77cf9","seed":4516,"holiday":false},{"key":"koraidon","style":"dust","motif":"Copper and amber gusts skim the canyon floor under the drifting dust","m":7,"a":"#ffaf70","b":"#f66047","seed":4695,"holiday":false},{"key":"miraidon","style":"circuit","motif":"A circuit board with routed traces, solder pads and chips carries pulsing signals","m":7,"a":"#87fff2","b":"#b291ff","seed":4874,"holiday":false},{"key":"terapagos","style":"cells","motif":"Opalescent tiles light in a slow ripple from the lower right","m":3,"a":"#b7f8f3","b":"#c6a8ff","seed":5053,"holiday":false},{"key":"platinum","style":"rift","motif":"Wide portal ribbons twist around a dark opening while fragments fall inward","m":7,"a":"#ffadf2","b":"#9d56ea","seed":5232,"holiday":false},{"key":"midnight","style":"lunar","motif":"Fine blue starlight with a dim moon gliding at the upper edge","m":2,"a":"#d0dbfa","b":"#82a3df","seed":5411,"holiday":false},{"key":"sakura","style":"petal","motif":"Rose and ivory gusts carry the eye across the page while petals tumble at the edges","m":5,"a":"#ffb3da","b":"#fef3f8","seed":5590,"holiday":false},{"key":"ember","style":"embers","motif":"Red-orange coals float up from the low margin, then go dark","m":5,"a":"#ff9262","b":"#ffdc7e","seed":5769,"holiday":false},{"key":"royal","style":"shield","motif":"Gold highlights travel slowly along plum-colored fluted trim","m":2,"a":"#ffe0a0","b":"#be9be8","seed":5948,"holiday":false},{"key":"forest","style":"branches","motif":"Canopy light drifts over branching shadows and warm pollen","m":1,"a":"#b0e7a2","b":"#dfeb91","seed":6127,"holiday":false},{"key":"aurora","style":"aurora","motif":"Wide green and violet aurora ribbons fold slowly at the edges","m":5,"a":"#84ffe2","b":"#b09def","seed":6306,"holiday":false},{"key":"ocean","style":"water","motif":"Sunlit tide ribbons fold and dissolve at each edge","m":2,"a":"#86e8f9","b":"#bceeff","seed":6485,"holiday":false},{"key":"cyber","style":"circuit","motif":"Signals chase each other through thin traces and nodes","m":4,"a":"#9beaff","b":"#b3a0fc","seed":6664,"holiday":false},{"key":"cosmic","style":"orbit","motif":"Star trails and small moons follow separate orbits","m":6,"a":"#d6adff","b":"#8de4ff","seed":6843,"holiday":false},{"key":"crimsonblack","style":"glass","motif":"Crimson backlight reflects across dark DS Lite glass","m":3,"a":"#fa7c87","b":"#f0cad2","seed":7022,"holiday":false},{"key":"cobaltblack","style":"glass","motif":"Cobalt light moves across the cool-blue DS Lite glass","m":7,"a":"#8ab5f4","b":"#88d0f4","seed":7201,"holiday":false},{"key":"metallicrose","style":"glass","motif":"Soft rose-metal shimmer sweeps a warm LCD reflection","m":3,"a":"#f0acc8","b":"#faddd9","seed":7380,"holiday":false},{"key":"bronzexl","style":"glass","motif":"A bronze reflection rolls slowly across a smoky wide glass plane","m":4,"a":"#d7a57c","b":"#f1d3aa","seed":7559,"holiday":false},{"key":"blackwhitedsi","style":"glass","motif":"Two separate black and pearl LCD reflections move in counterphase","m":5,"a":"#e7edf3","b":"#a8b9d1","seed":7738,"holiday":false},{"key":"galaxystyle","style":"glass","motif":"A violet LCD sweep reveals a faint star field in the reflections","m":6,"a":"#b69df9","b":"#8ee3ff","seed":7917,"holiday":false},{"key":"superfamicom","style":"glass","motif":"Four restrained face-button colors refract beneath neutral glass","m":5,"a":"#e2e0e6","b":"#e16a7f","seed":8096,"holiday":false},{"key":"sunrise","style":"solar","motif":"Low apricot sunlight and slow silvery morning mist","m":2,"a":"#ffc785","b":"#f8a482","seed":8275,"holiday":false}];
const byKey=new Map(rows.map(r=>[r.key,r]));
const two=Math.PI*2, PI=Math.PI, fract=x=>x-Math.floor(x), rand=(i,k)=>fract(Math.sin((i+97)*127.1+k*311.7)*43758.5453);
function rgb(hex,a){const h=hex.replace('#','');const n=parseInt(h.length===3?h.replace(/(.)/g,'$1$1'):h,16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+Math.max(0,Math.min(1,a))+')';}

function silkMesh(W,H,t,mobile,seed,index,opts={}){
 const right=index%2===1, sign=right?-1:1, minor=index>1;
 const margin=mobile?21:Math.min(99,W*.071), amp=mobile?10:Math.min(48,W*.034);
 const sway=t*(opts.speed??.50)+seed*.014+index*2.1;
 return Array.from({length:61},(_,i)=>{
  const u=i/60, fall=i===0||i===60?0:Math.sin(Math.PI*u)**1.15;
  const center=(right?W:0)+sign*(margin*(minor?.84:1.06)+amp*(.68*Math.sin(u*two*1.22-sway)+.36*Math.sin(u*two*2.17+sway*.61)));
  const top=(right?.24:.16)+(minor?.19:0)+(opts.y??0), run=(minor?.47:.72)*(opts.length??1);
  const y=H*(top+run*u)+Math.sin(sway+u*two*.69)*H*.038;
  const twist=.33+u*two*(opts.twist??.72)-sway*.61, bw=(mobile?12:minor?20:36)*fall*(opts.width??1);
  const dx=sign*bw*Math.cos(twist), dy=bw*Math.sin(twist)*.41;
  return {x:center,y,dx,dy,shade:Math.cos(twist),fall,u};
 });
}
function silkRibbon(c,W,H,t,mobile,seed,a,b,opts={}){
 for(let i=0;i<(mobile?2:opts.count??3);i++){
  const p=silkMesh(W,H,t,mobile,seed,i,opts), minor=i>1, alpha=opts.alpha??1;
  for(let j=0;j<p.length-1;j++){
   const P=p[j],Q=p[j+1], face=(P.shade+Q.shade)*.5, fresh=.75+.25*Math.sin(P.u*8-t*.91+i);
   const o=alpha*(minor?.57:1)*(.83+.17*P.fall), front=face>=0;
   for(let k=0;k<3;k++){
    const u=-1+k*2/3,v=u+2/3;
    c.beginPath();c.moveTo(P.x+u*P.dx,P.y+u*P.dy);
    c.lineTo(Q.x+u*Q.dx,Q.y+u*Q.dy);c.lineTo(Q.x+v*Q.dx,Q.y+v*Q.dy);c.lineTo(P.x+v*P.dx,P.y+v*P.dy);c.closePath();
    c.fillStyle=rgb(k===1?(front?a:b):(front?b:a),o*(k===1?.23:.15)*(.68+.32*Math.abs(face))*fresh);c.fill();
   }
  }
  for(const side of [-1,1]){
   c.beginPath();p.forEach((v,k)=>{const x=v.x+side*v.dx,y=v.y+side*v.dy;k?c.lineTo(x,y):c.moveTo(x,y);});
   const g=c.createLinearGradient(0,p[0].y,0,p.at(-1).y);
   g.addColorStop(0,rgb(a,0));g.addColorStop(.15,rgb(a,alpha*(minor?.25:.49)));g.addColorStop(.46,rgb(side===1?'#dafff8':b,alpha*(minor?.32:.62)));g.addColorStop(.82,rgb(a,alpha*(minor?.28:.48)));g.addColorStop(1,rgb(b,0));
   c.strokeStyle=g;c.lineWidth=mobile?.74:1.1;c.stroke();
  }
 }
}


function stoneFault(c,r,W,H,t,line,poly,haze,glow){
 const narrow=W<660,u=narrow?48:Math.min(143,W*.104), warm=r.key==='shinyprimalgroudon'?'#ffcc71':'#ff8849';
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
         const F=k/4,pos=(j*11+k+side*61+i*81), rnd=rand(pos,9)-.5;
         const x=edge+D*((a+(e-a)*F+shift)*u+(k?rnd*u*.096:0));
         const y=H*(b+(f-b)*F-sky)+(k?(rand(pos,3)-.5)*9:0);
         p.push({x,y,w:(d+(g-d)*F)*(narrow?.51:1)*(.88+.32*rand(pos,1))});
       }
     }
     const [lx,ly,lw]=route.at(-1);p.push({x:edge+D*(lx+shift)*u,y:H*(ly-sky),w:lw});
     const lips=p.map((P,j)=>{
       const Q=p[Math.min(p.length-1,j+1)],A=p[Math.max(0,j-1)],vx=Q.x-A.x,vy=Q.y-A.y,len=Math.hypot(vx,vy)||1;
       const nx=-vy/len,ny=vx/len,ww=P.w, chip=1+2.5*rand(j+i*45+side*19,12);
       return {...P,nx,ny,L:[P.x+nx*ww*.73,P.y+ny*ww*.73],R:[P.x-nx*ww*.52,P.y-ny*ww*.52],O:[P.x+nx*(ww*.73+chip),P.y+ny*(ww*.73+chip)],B:[P.x-nx*(ww*.52+chip),P.y-ny*(ww*.52+chip)]};
     });
     const points=k=>lips.map(x=>x[k]), rev=k=>points(k).reverse();
     // Rough, dark void between one lit rock face and the fractured shadow lip.
     poly([...points('O'),...rev('B')],'#20100c',.81);
     poly([...points('L'),...rev('R')],'#0b0708',.96);
     for(let j=0;j<lips.length-1;j++){
       const P=lips[j],Q=lips[j+1],rho=rand(j+i*51+side*4,5), wave=.5+.5*Math.sin(t*(.9+r.m*.07)-j*.33+i*1.3+side);
       poly([P.O,Q.O,Q.L,P.L],rho>.63?'#987261':'#604135',.50+rho*.31);
       poly([P.R,Q.R,Q.B,P.B],rho>.69?'#825542':'#35231e',.75);
       if(rho>.48&&P.w>(narrow?1.6:2.7)){
         const hot=warm, center=P.w*.31, base=[P.x+P.nx*center,P.y+P.ny*center];
         line([base,[Q.x+Q.nx*Q.w*.29,Q.y+Q.ny*Q.w*.29]],hot,.23+wave*.59,Math.max(.71,P.w*.18));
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
       const rnd=rand(j+side*29+i*12,10), P=lips[2+(j*7)%(lips.length-3)], u0=fract(rnd+t*(.22+rnd*.15));
       const py=P.y-u0*(21+rnd*43),px=P.x+D*Math.sin(u0*2+j)*u0*12,o=Math.sin(PI*u0)**2;
       glow(px,py,(1.3+rnd*1.85)*(narrow?.76:1),warm,o*.61);
     }
   }
 }
}

const ribbonStyles=Object.freeze({
 aurora:{speed:.28,width:1.18,twist:.58,alpha:.91,y:-.09,length:.91},
 wind:{speed:1.17,width:.64,twist:1.07,alpha:.94,y:-.04,length:1.02,count:3}
});

const windSmooth=x=>{const p=Math.max(0,Math.min(1,x));return p*p*(3-2*p);};

function gustPosition(W,H,t,i,key){
 const mega=key==='shinymegarayquaza', period=(mega?7.1:9.8)+i*.89, beat=t/period+i*.278+.17, lap=Math.floor(beat), slot=fract(beat), seed=133+lap*113+i*977+(mega?491:0), q=j=>rand(seed,j);
 // Draw one stable set per gust, never fresh noise per animation frame.
 const delay=.035+.139*q(1), duration=.53+.27*q(3), phase=Math.max(0,Math.min(1,(slot-delay)/duration));
 const accel=.88+.36*q(4), glide=phase**accel;
 const base=W*(.18+.21*q(5)),length=base*(.77+.39*Math.sin(PI*phase)),travel=W+base*1.94;
 const height=[.32,.49,.73,.24][i]+(q(6)-.5)*.19, rise=(q(8)-.5)*.10;
 const fadeIn=.12+.11*q(9),fadeOut=.19+.17*q(10);
 const opacity=(.55+.45*q(11))*windSmooth(phase/fadeIn)*windSmooth((1-phase)/fadeOut);
 return {phase,length,x:-base*.97+travel*glide,y:H*(height+rise*phase),opacity,seed,bandWidth:.58+.86*q(12),curl:.58+.68*q(13),swirl:.58+.67*q(14)};
}


const gustForms=Object.freeze(['sheet','split','curl','wisps']);
function ribbonShape(g,i,form,mobile){
 const w=(mobile?13:31)*g.bandWidth, a=g.phase, flick=Math.sin(a*two+i*.81);
 function strand(start,end,steps,offset,depth,shape){
  return Array.from({length:steps+1},(_,j)=>{
   const u=j/steps,s=start+(end-start)*u,e=j===0||j===steps?0:Math.sin(u*PI)**.96;
   let x=(s-.50)*g.length,y=0,h=0,dx=0;
   if(shape==='sheet'){
    y=w*(.64*Math.sin(s*two-a*4.1)+.28*Math.sin(s*two*2.2+i));
    h=e*w*depth*Math.cos(s*two*.48-.94+a*1.8);
    dx=e*w*.2*Math.sin(s*two);
   }else if(shape==='split'){
    y=w*(.35*Math.sin(s*two-a*5.3)+offset*Math.sin(u*PI*.78)*(.73+.45*Math.sin(a*PI)));
    h=e*w*depth*Math.cos(u*two*.65+a*2+offset*.35);
   }else if(shape==='curl'){
    const q=Math.max(0,(u-.57)/.43), turn=q*two*.94, radius=(1-q*.55)*w*1.48;
    if(u<.57){ x=-g.length*.49+u/.57*g.length*.73;y=w*(.56*Math.sin(u*two-a*5)-.34*u); }
    else { x=g.length*.24+Math.sin(turn)*radius;y=w*(.56*Math.sin(.57*two-a*5)-.34*.57)+(1-Math.cos(turn))*radius; }
    h=e*w*depth*(1-q*.63)*Math.cos(turn+a*2);dx=e*w*depth*.60*Math.sin(turn);
   }else{
    y=w*(offset+Math.sin(u*two*.38+a*5.7+offset)*.40);
    h=e*w*depth*(.82-.37*u);dx=e*w*.12;
   }
   return {x:g.x+x,y:g.y+y+w*flick*.46,dx,h};
  });
 }
 if(form==='sheet')return [strand(0,1,32,0,1.15,form)];
 if(form==='split')return [strand(0,1,26,-.78,.39,form),strand(.08,.88,26,.83,.35,form),strand(.22,.72,17,.13,.19,form)];
 if(form==='curl')return [strand(0,1,40,0,.58,form)];
 return [strand(0,.32,12,.58,.23,form),strand(.22,.62,15,-.82,.19,form),strand(.50,.78,13,.83,.26,form),strand(.69,1,13,-.18,.13,form)];
}
const windAccents=Object.freeze({
 sakura:{strength:.38,rate:.70,width:.76,drop:.056,primary:'#ff97bd',secondary:'#ffe9f4'},
 koraidon:{strength:.54,rate:1.13,width:.85,drop:.143,primary:'#ffad69',secondary:'#ba5137'},
 thanksgiving:{strength:.39,rate:.83,width:.83,drop:.113,primary:'#f9d18b',secondary:'#c66332'}
});
const windEnabled=r=>r?.style==='wind'||!!windAccents[r?.key];
function crosswind(c,r,W,H,t,mobile,only){
 const accent=windAccents[r.key],{key}=r,a=accent?.primary||r.a,b=accent?.secondary||r.b;
 for(let i=0;i<(accent?(mobile?2:3):mobile?3:4);i++){
  const g=gustPosition(W,H,t*(accent?.rate??1),i,key);
  if(accent){g.opacity*=accent.strength;g.bandWidth*=accent.width;g.y+=H*accent.drop;}

  const form=gustForms.includes(only)?only:gustForms[((Math.floor(g.seed/113)+i*2)%4+4)%4];
  const core=i%2?b:a, strips=ribbonShape(g,i,form,mobile);
  if(accent?.backflow&&i%2===1)for(const p of strips.flat()){p.x=W-p.x;p.dx=-p.dx;}
  for(const [j,pts] of strips.entries()){
   const low=form==='sheet'?.32:form==='wisps'?.19:.27, peak=form==='sheet'?.54:form==='wisps'?.34:.49;
   function blend(lo,hi){
    const z=c.createLinearGradient(pts[0].x,pts[0].y,pts.at(-1).x,pts.at(-1).y);
    z.addColorStop(0,rgb(core,0));z.addColorStop(.22,rgb(core,g.opacity*lo));z.addColorStop(.62,rgb(j%2?a:b,g.opacity*hi));z.addColorStop(.85,rgb(core,g.opacity*lo));z.addColorStop(1,rgb(core,0));return z;
   }
   const edge=(pts,v)=>{
    pts.forEach((p,k)=>{const x=p.x+p.dx*v,y=p.y+p.h*v;k?c.lineTo(x,y):c.moveTo(x,y);});
   };
   c.beginPath();edge(pts,1);[...pts].reverse().forEach(p=>c.lineTo(p.x-p.dx,p.y-p.h));c.closePath();
   c.fillStyle=blend(low,peak);c.fill();
   for(const v of [-1,1]){
    c.beginPath();edge(pts,v);c.strokeStyle=blend(.29,v===1?.85:.59);c.lineWidth=mobile?1.05:1.45;c.stroke();
   }
   if(form==='sheet'||form==='curl'){
    c.beginPath();edge(pts,.13);c.strokeStyle=blend(.17,.41);c.lineWidth=.85;c.stroke();
   }
  }
 }
}


function tideRibbonMesh(W,H,t,i){
 const band=[
   [-.06,.88,.39,1,0],
   [.12,1.08,.61,-1,1.9],
   [-.09,.72,.78,1,4.2]
 ][i];
 const [start,end,height,d,offset]=band, small=W<660, w=small?13:25;
 return Array.from({length:65},(_,j)=>{
  const u=j/64, s=d===1?u:1-u, x=W*(start+(end-start)*u);
  const taper=(j===0||j===64)?0:Math.sin(PI*u)**.84;
  // A travelling packet deforms fixed points: the ribbon stays, the ripple moves.
  const packet=fract(t*.103+offset*.18)*1.62-.28;
  const pulse=Math.exp(-Math.pow((s-packet)*5.5,2));
  const wave=Math.sin(s*two*1.63-t*.78+offset);
  const crest=Math.sin((s-packet)*23)*pulse;
  const y=H*height+(w*.39*wave+w*.55*crest+Math.sin(u*two*.46)*w*.44)*taper;
  const width=w*(.52+.16*Math.sin(s*two-t*.54+offset)+.17*pulse)*taper;
  const bend=.45*Math.cos(s*two-t*.55+offset)+.21*crest;
  return {x,y,upper:y-width*(.83+bend),lower:y+width*(.70-bend*.44),pulse};
 });
}
function tideRibbons(c,W,H,t){
 for(let i=0;i<(W<660?2:3);i++){
  const p=tideRibbonMesh(W,H,t,i), first=p[0],last=p.at(-1);
  const g=c.createLinearGradient(first.x,0,last.x,0);
  const phase=.95+.05*Math.sin(t*.48+i);
  g.addColorStop(0,rgb('#a4e8f8',0));g.addColorStop(.18,rgb('#a4e8f8',phase*.28));
  g.addColorStop(.45,rgb(i%2?'#d1ecff':'#79d7ee',phase*.43));g.addColorStop(.74,rgb('#acdafa',phase*.29));g.addColorStop(1,rgb('#d0eeff',0));
  c.beginPath();p.forEach((v,j)=>j?c.lineTo(v.x,v.upper):c.moveTo(v.x,v.upper));[...p].reverse().forEach(v=>c.lineTo(v.x,v.lower));c.closePath();c.fillStyle=g;c.fill();
  for(const [edge,alpha] of [['upper',.68],['lower',.39]]){
   const rim=c.createLinearGradient(first.x,0,last.x,0);
   rim.addColorStop(0,rgb('#b1e4fa',0));rim.addColorStop(.18,rgb('#bdedff',alpha*.55));rim.addColorStop(.48,rgb('#e9faff',alpha));rim.addColorStop(.79,rgb('#b6e3ff',alpha*.60));rim.addColorStop(1,rgb('#b1e4fa',0));
   c.beginPath();p.forEach((v,j)=>j?c.lineTo(v.x,v[edge]):c.moveTo(v.x,v[edge]));c.lineWidth=edge==='upper'?1.5:1;c.strokeStyle=rim;c.stroke();
  }
 }
}



const hoRibbonColors=Object.freeze(['#ff676c','#ffac64','#ffe579','#95edaa','#79eafb','#88b9ff','#d3a1fa','#ff91bd']);
function hoRibbonSweep(W,H,t,i){
 const R=rand, beat=t/(9.2+i*1.66)+i*.373+.22, lap=Math.floor(beat),seed=181+i*173+lap*293,phase=fract(beat),r=j=>R(seed,j);
 const dir=(i===1||i===3)?-1:1, s=phase**(.91+.25*r(16));
 const span=W*(.49+.28*r(3)), center=dir>0?-span*.54+(W+span*1.08)*s:W+span*.54-(W+span*1.08)*s;
 const h=[.35,.66,.81,.19][i],y=H*(h+(r(6)-.5)*.135+Math.sin(phase*two+i)*.045);
 const baseWidth=(W<660?22:38)*(0.8+r(8)*.67), opacity=windSmooth(phase/.195)*windSmooth((1-phase)/.233)*(.72+.23*r(11));
 const p=Array.from({length:49},(_,j)=>{
  const u=j/48,taper=j===0||j===48?0:Math.sin(PI*u)**1.19;
  const bend=Math.sin(u*two*(.54+r(12)*.25)-phase*two*.67+i), roll=Math.cos(u*two*(.55+r(9)*.22)-phase*two*.81);
  const yy=y+(bend*.86+Math.sin(u*two*1.27+phase*4+i)*.24)*baseWidth;
  return {x:center+(u-.5)*span,y:yy,h:baseWidth*taper*(.36+.64*Math.abs(roll))};
 });
 return {p,phase,opacity,seed,shift:(i*3+lap)%hoRibbonColors.length};
}
function hoGradientRibbons(c,W,H,t){
 for(let i=0;i<(W<660?3:4);i++){
  const {p,phase,opacity,shift}=hoRibbonSweep(W,H,t,i), x0=p[0].x,x1=p.at(-1).x;
  function path(v){
   c.beginPath();
   p.forEach((n,j)=>j?c.lineTo(n.x,n.y+n.h*v):c.moveTo(n.x,n.y+n.h*v));
   [...p].reverse().forEach(n=>c.lineTo(n.x,n.y-n.h*v));c.closePath();
  }
  function spectrum(strength){
   const g=c.createLinearGradient(x0,0,x1,0);
   g.addColorStop(0,rgb(hoRibbonColors[(shift+7)%8],0));
   for(let j=0;j<8;j++){
    const x=.09+j*.116+Math.sin(phase*two+j*.44)*.024, lit=.78+.22*Math.sin(PI*x);
    g.addColorStop(x,rgb(hoRibbonColors[(j+shift+8)%8],opacity*strength*lit));
   }
   g.addColorStop(1,rgb(hoRibbonColors[(shift+6)%8],0));return g;
  }
  path(1.38);c.fillStyle=spectrum(.11);c.fill();
  path(1);c.fillStyle=spectrum(.50);c.fill();
  path(.53);c.fillStyle=spectrum(.36);c.fill();
  // Slide a broad pale sheen through the rainbow without flattening it into a line.
  const shine=.18+.64*phase, xx=x0+(x1-x0)*shine, L=(x1-x0)*.21;
  const light=c.createLinearGradient(xx-L,0,xx+L,0);
  light.addColorStop(0,rgb('#fff6d7',0));light.addColorStop(.5,rgb('#fff9e6',opacity*.31));light.addColorStop(1,rgb('#fffafa',0));
  path(.77);c.fillStyle=light;c.fill();
  c.beginPath();p.forEach((n,j)=>j?c.lineTo(n.x,n.y-n.h*.85):c.moveTo(n.x,n.y-n.h*.85));
  c.strokeStyle=spectrum(.79);c.lineWidth=W<660?1.2:1.65;c.stroke();
 }
}


const legendaryPageKeys=new Set('suicune kyogre shinyprimalkyogre dialga palkia giratina arceus zekrom blackkyurem whitekyurem xerneas lunala ultranecrozma zacian zamazenta eternatus miraidon platinum'.split(' '));
const gameCrystal=typeof Image==='undefined'?null:new Image();
if(gameCrystal)gameCrystal.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeBAMAAADJHrORAAAAKlBMVEUhISH///8hISGEc1KclHOlhEK1nGO1tZS1ta3ezpzm3q3/987//+b//+9BFZ3mAAAAAnRSTlMAAHaTzTgAAACsSURBVBhXYxBEBQz04QswMEL5AgxgoAShGKF8pV1KcD4TkHv2NkhAAczXVVA6e7d79y4lpksgPtPdTWfv9rZv371L97YCIwOD7t3dd+/eaK/evfvu7U0MDExnzp4529HR4uIy58ydMwoMDJqz02bOnOJslpY2c1sSA1D/7KTMmZ7OyWmpmtsUQOZrKyhlzpyclqrEtAluf+a0VLj9YPelItyH6n50/2H3P934AKAnRIH3xsY5AAAAAElFTkSuQmCC';
function featuredLegend(c,r,W,H,t,o){
 const {line,poly,glow,haze,ring,particles}=o,{key,a,b}=r,mobile=W<660, D=mobile?59:Math.min(153,W*.125);
 const nodes=[[W*.042,H*.62,1],[W*.951,H*.31,-1]];
 const seq=(i,j)=>rand(i+37+r.seed,j);
 const jewel=['#ff99bc','#ffbd6f','#f0f483','#a0ffb3','#78e4e8','#9acdff','#dfadff'];
 const solidRibbon=(get,count,colors,opacity=.61,width=12,rotation=0)=>{
  const p=Array.from({length:count+1},(_,j)=>{
   const u=j/count,[x,y]=get(u),[nx,ny]=get(Math.min(1,u+.001)),[px,py]=get(Math.max(0,u-.001)),d=Math.hypot(nx-px,ny-py)||1,taper=j===0||j===count?0:Math.sin(PI*u)**.77;
   const h=width*taper*(.42+.58*Math.abs(Math.cos(two*u*.61+t*.45+rotation))),dx=(py-ny)/d*h,dy=(nx-px)/d*h;
   return {x,y,dx,dy};
  });
  const grad=(op)=>{
   const l=p[0],m=p.at(-1);
   const g=c.createLinearGradient(l.x,l.y,Math.abs(l.x-m.x)+Math.abs(l.y-m.y)<1?m.x+1:m.x,m.y);
   g.addColorStop(0,rgb(colors[0],0));colors.forEach((col,j)=>g.addColorStop(.09+.82*j/Math.max(1,colors.length-1),rgb(col,op)));g.addColorStop(1,rgb(colors.at(-1),0));return g;
  };
  c.beginPath();p.forEach((v,j)=>j?c.lineTo(v.x+v.dx,v.y+v.dy):c.moveTo(v.x+v.dx,v.y+v.dy));[...p].reverse().forEach(v=>c.lineTo(v.x-v.dx,v.y-v.dy));c.closePath();
  c.fillStyle=grad(opacity*.63);c.fill();c.beginPath();p.forEach((v,j)=>j?c.lineTo(v.x+v.dx,v.y+v.dy):c.moveTo(v.x+v.dx,v.y+v.dy));
  c.strokeStyle=grad(opacity);c.lineWidth=1.35;c.stroke();
 };
 const tide=(colors,n,depth=1,offset=0)=>{
  for(let j=0;j<n;j++){
   const p=tideRibbonMesh(W,H,t*.94+offset,(j+1)%3),dy=(j-1)*H*.047, w=(mobile?8:15)*depth;
   solidRibbon(u=>{const v=p[Math.min(p.length-1,Math.round(u*(p.length-1)))];const j0=Math.min(p.length-2,Math.floor(u*(p.length-1))),f=u*(p.length-1)-j0,A=p[j0],B=p[j0+1];return [A.x+(B.x-A.x)*f,A.y+(B.y-A.y)*f+dy+v.pulse*2];},64,colors,.49+j*.066,w,j+offset);
  }
 };
 function lightning(cold){
  for(let i=0;i<(mobile?4:7);i++){
   const edge=i%2?W:0, D0=i%2?-1:1, F=(t+i*.37)/(1.65+i*.27),beat=Math.floor(F),u=fract(F);
   if(u>.78)continue;
   const k=beat*79+i*221+648, root=H*(.19+.66*rand(k,1)), reach=D*(.63+rand(k,2)*.99), dt=H*(rand(k,4)-.5)*.53;
   const pts=Array.from({length:18},(_,j)=>{
    const f=j/17,x=edge+D0*(D*.13+reach*Math.sin(f*PI*.89)*(.8+.15*Math.sin(f*8)))+D0*(rand(k+j,8)-.5)*D*.32*f,
          y=root+dt*f+(rand(k+j,6)-.5)*H*.047*Math.sin(PI*f);return [x,y];
   });
   const len=Math.min(pts.length,2+Math.floor(u/.34*(pts.length-1))), seg=pts.slice(0,len), gain=windSmooth(u/.10)*windSmooth((.78-u)/.39), tone=cold?'#71c4ff':'#53c6ff';
   line(seg,tone,.20*gain,9);line(seg,'#a7e9ff',.42*gain,3.3);line(seg,'#ecffff',.90*gain,1.3);
   for(let j=4;j<len-1;j+=5){const [x,y]=seg[j],q=[[x,y],[x+D0*D*.17,y+14*(j%2?1:-1)],[x+D0*D*.14,y+34*(j%2?1:-1)]];line(q,tone,.32*gain,2.4);line(q,'#caf5ff',.55*gain,.7);}
   glow(seg.at(-1)[0],seg.at(-1)[1],9+(i%2)*3,'#bcecff',gain*.43);
  }
 }
 function glaciers(hot){
  const reach=mobile?W*.235:Math.max(88,Math.min(205,(W-1100)*.48));
  const height=mobile?Math.min(230,H*.27):Math.min(340,H*.37);
  const palette=hot?['#183456','#5087b4','#a6ccdf','#eaf9ff']:['#0b1733','#294e8d','#79bce1','#d6f8ff'];
  for(let side=0;side<2;side++){
   const edge=side?W:0,d=side?-1:1;
   const shape=(coords)=>{c.beginPath();coords.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.closePath();};
   const slab=(id,dx,dy,sw,sh,tilt)=>{
    const q=id+side*73, randAt=k=>seq(q,k);
    const base=H+dy, w=reach*sw,h=height*sh;
    const p=(u,v)=>[edge+d*(reach*dx+w*u+tilt*w*v),base-h*v];
    const left=[p(-.90,0),p(-.62,.19),p(-.69,.31),p(-.45,.48),p(-.49,.65),p(-.27,.74),p(-.34,.84),p(-.13,.94),p(.04,1)];
    const right=[p(.19,.95),p(.36,.93),p(.39,.81),p(.54,.72),p(.46,.56),p(.71,.43),p(.67,.24),p(.95,.07),p(.93,0)];
    const hull=[...left,...right],top=left.at(-1),shoulder=right[2];
    const facet=[top,p(.10,.79),p(.17,.57),p(.34,.41),p(.31,.26),p(.53,0)];
    const fill=(path,colors,alphas)=>{
      const g=c.createLinearGradient(...top,...p(-.12,0));
      colors.forEach((color,i)=>g.addColorStop(i===1?.34:i/(colors.length-1),rgb(color,alphas[i])));
      shape(path);c.fillStyle=g;c.fill();
    };
    fill(hull,[palette[2],palette[1],palette[0]],[.92,.80,.98]);
    fill([...facet,...right.slice().reverse()],[palette[3],palette[1],palette[0]],[.88,.55,.85]);
    c.save();shape(hull);c.clip();
    // Compressed layers under the exposed face, pinned to the glacier.
    for(let row=0;row<18;row++){
      const level=.065+row*.048+randAt(30+row)*.023;
      const band=[p(-.83,level-.07),p(-.53,level-.025),p(-.24,level+.014),p(.03,level-.007),p(.34,level+.035),p(.7,level+.024)];
      line(band,row%3===0?palette[3]:palette[1],row%3===0?.29:.23,row%3===0?1.45:.65);
    }
    // Subsurface stress cracks have weaker branches and a bright displaced lip.
    for(let f=0;f<3;f++){
      const start=.24+f*.19+randAt(65+f)*.07,slope=(randAt(72+f)-.5)*.10;
      const path=[p(-.56,start+.11),p(-.29,start+.032),p(-.15,start+.051),p(.02,start-.027),p(.15,start-.019),p(.31,start-.15+slope)];
      line(path,palette[0],.71,Math.max(1.15,w*.021));
      line(path.map(([x,y])=>[x,y-1]),palette[3],.51,.8);
      line([path[2],p(-.04,start+.14),p(.075,start+.19)],palette[2],.45,.7);
    }
    // Trapped air catches light in clusters, rather than drifting like snow.
    for(let k=0;k<22;k++){
      const v=.1+randAt(90+k)*.79,u=(randAt(127+k)-.5)*(.89-v*.49);
      const [x,y]=p(u,v),sz=(.36+randAt(189+k)*1.52)*(mobile?.74:1);
      c.beginPath();c.ellipse(x,y,sz,sz*(.44+randAt(211+k)*.40),-.36*d,0,two);
      c.fillStyle=rgb(palette[3],.14+randAt(249+k)*.36);c.fill();
    }
    if(hot){
     const [x,y]=p(.21,.23);
     haze(x,y,w*.85,.76,'#ff994d',.13+.08*Math.sin(t*.88+q));
    }
    c.restore();
    line(left.slice(2),palette[2],.61,1.12);
    line([left[6],left[7],top,...right.slice(0,3)],palette[3],.82,1.15);
    line(facet.slice(0,4),palette[3],.35,.83);
    line([right[1],shoulder,right[3]],hot?'#e3f3ff':'#a4d7ff',.56,.8);
   };
   // Three staggered shelves with different lean, height and silhouette.
   const plans=side?[[.02,10,.57,1.04,.53],[.34,16,.34,.76,.17],[.72,19,.42,.46,-.32],[.07,24,.62,.59,.23],[.42,32,.39,.38,-.41]]:
     [[.17,11,.54,.94,-.13],[.49,15,.38,.70,.19],[-.08,21,.69,.62,.25],[.73,23,.36,.48,-.28],[.31,34,.49,.35,.44]];
   plans.forEach((a,i)=>slab(i,...a));
   for(let j=0;j<4;j++)haze(edge+d*(reach*.28+Math.sin(t*.36+j)*reach*.30),H*(.89+j*.032),reach*(1.05+j*.26),.12,palette[2],.13+j*.023);
  }
 }
 if(key==='suicune'){
  tide(['#8cc6ff','#d1ffff','#8df6f4','#d6c7ff'],3,1.02,.27);
  crosswind(c,{...r,a:'#c5fff4',b:'#a0c6fa'},W,H,t*.79,mobile);
  particles('water',mobile?9:16);return;
 }
 if(key==='kyogre'||key==='shinyprimalkyogre'){
  tide(key==='kyogre'?['#446efb','#59c9ff','#d9fcff','#a55296']:['#e97fb9','#ffd6bb','#826aff','#5f92e8'],3,1.20,1.1);
  particles(key==='kyogre'?'rain':'water',mobile?15:24);return;
 }
 if(key==='zekrom'||key==='blackkyurem'||key==='whitekyurem'){
  if(key!=='zekrom')glaciers(key==='whitekyurem');
  if(key!=='whitekyurem')lightning(key==='blackkyurem');
  else particles('thaw',mobile?21:42);
  return;
 }
 if(key==='xerneas'){
  for(let i=0;i<3;i++){
   const [X,Y,d]=i===1?nodes[1]:nodes[0],p=t*(.24+i*.04)+i*.89;
   solidRibbon(u=>{const z=u*two+p;return [X+d*(D*.62+Math.sin(z)*D*(.64+i*.21)),Y+Math.sin(z*2)*D*(.29+i*.12)];},60,jewel,.80-i*.16,mobile?7:13,i);
   glow(X+d*D*.62,Y,D*.55,'#adffe0',.20+.06*Math.sin(t+i));
  }
  particles('stars');return;
 }
 if(key==='ultranecrozma'){
  for(const [i,[x,y,d]] of nodes.entries()){
   const R=D*(mobile?.48:.64),phase=t*(i?.94:1.11)+i*2.8;
   const gutter=mobile?W*.061:Math.max(35,Math.min(W*.058,(W-1136)*.27));
   const px=(d>0?gutter:W-gutter)+d*Math.sin(phase*.53)*R*.17,py=y+Math.sin(phase)*R*.44;
   const turn=Math.cos(phase*.83),tilt=Math.sin(phase*.64)*.46;
   const depth=.24+.76*Math.abs(turn),flip=turn>=0?1:-1;
   const glint=Math.max(0,Math.cos(phase*2.2+.7))**7;
   glow(px,py,R*1.95,'#ffe4a2',.30+glint*.29);
   const orb=(j,back)=>{
    const k=phase*(.93+j*.105)+j*two/7, z=Math.sin(k);
    if((z<0)!==back)return;
    const a=.34+.56*(z+1)*.5,p=R*(1.19+seq(j,24)*.50);
    const ox=px+Math.cos(k)*p,oy=py+z*p*.55+Math.sin(k*.5)*R*.20;
    const s=R*(.05+seq(j,8)*.065)*(1+.29*z),col=jewel[(j+3)%7];
    const trail=k-.24;
    line([[px+Math.cos(trail)*p,oy+(Math.sin(trail)-z)*p*.55],[ox,oy]],col,a*.62,s*.27);
    poly([[ox,oy-s],[ox+s*.43,oy],[ox,oy+s],[ox-s*.43,oy]],col,a);
    glow(ox,oy,s*2.15,col,a*.52);
   };
   for(let j=0;j<7;j++)orb(j,true);
   c.save();c.translate(px,py);c.rotate(tilt);c.scale(flip*depth,1);
   if(gameCrystal?.complete&&gameCrystal.naturalWidth){
     c.imageSmoothingEnabled=false;
     c.drawImage(gameCrystal,-R,-R,R*2,R*2);
   }else{
     const shape=[[0,-R*.62],[R*.52,-R*.23],[R*.31,R*.37],[0,R*.56],[-R*.31,R*.37],[-R*.52,-R*.23]];
     poly(shape,'#7d6258',.95);line([...shape,shape[0]],'#ffe2a2',.86,2);poly([shape[0],shape[1],[0,0],shape[5]],'#fff6b0',.74);
   }
   const shine=R*.39*Math.sin(phase*1.1);
   glow(shine,-R*.28+shine*.77,R*.46,'#fff1af',.13+glint*.63);
   if(glint>.09){
     line([[shine-R*.16,-R*.28+shine*.77],[shine+R*.16,-R*.28+shine*.77]],'#fff7dd',glint,1.2);
     line([[shine,-R*.49+shine*.77],[shine,-R*.07+shine*.77]],'#fff7dd',glint,1.2);
   }
   c.restore();
   for(let j=0;j<7;j++)orb(j,false);
  }
  particles('stars');return;
 }
 if(key==='dialga'){
  for(const [i,[x,y,d]] of nodes.entries()){
   const R=D*(mobile?.79:.79),turn=t*.21+i, symbols=['XII','III','VI','IX'];
   glow(x,y,R*1.95,'#769bff',.34);
   for(let j=3;j>=0;j--){
    const S=R*(.88+j*.12),s=turn-j*.22;
    solidRibbon(u=>{const z=u*two*.88+s;return [x+d*D*.17+Math.cos(z)*S,y+Math.sin(z)*S*.80];},50,['#4160b7','#bde4ff','#b6a7ff','#edfcff'],.60-j*.11,mobile?4:8,j);
   }
   if(typeof c.fillText==='function'){
    c.save();c.textAlign='center';c.font=(mobile?11:16)+'px Georgia';c.fillStyle=rgb('#d5edff',.73);
    symbols.forEach((nm,j)=>{const z=j*PI*.5-PI*.5; c.fillText(nm,x+d*D*.17+Math.cos(z)*R*.73,y+Math.sin(z)*R*.59);});c.restore();
   }
   for(let j=3;j>=0;j--){
    const hand=turn*2.4-j*.16-PI*.5,cx=x+d*D*.17;
    line([[cx,y],[cx+R*.76*Math.cos(hand),y+R*.62*Math.sin(hand)]],'#d7f2ff',.68-j*.17,1.9);
   }
  }
  particles('stars');return;
 }
 if(key==='palkia'){
  for(const [i,[x,y,d]] of nodes.entries()){
   const X=x+d*D*.22,R=D*(mobile?.83:1.11),freq=t*.69+i;
   haze(X,y,R*1.6,.75,'#b54abd',.42);
   for(let j=0;j<7;j++){
    const offset=(j-3)*R*.25;
    solidRibbon(u=>{const v=u*2-1, attract=Math.exp(-v*v*3.2), warp=Math.sin(v*5.3+freq)*R*.28*attract;return [X+offset*(1+attract*.80)+warp,y+v*R*1.42+Math.cos(freq+offset*.09+v*2.3)*R*.16*attract];},39,['#8b6aff','#fd9ee1','#ffeeff','#983ac0'],.48+(j%2)*.12,mobile?3:7,j*2);
   }
   for(let j=0;j<12;j++){
    const p=fract(t*.07+seq(j,8)),theta=j*1.9+freq*.3,dom=R*(.21+p*1.27);
    glow(X+Math.cos(theta)*dom,y+Math.sin(theta)*dom*.79,2+seq(j,12)*4,'#ffc9ff',.63*Math.sin(p*PI));
   }
  }
  return;
 }
 if(key==='giratina'||key==='platinum'||key==='eternatus'){
  const isPt=key==='platinum',red=key==='eternatus', cool=red?'#f94576':isPt?'#fc9ae9':'#9759fa', mid=red?'#995ced':isPt?'#854df8':'#e5a7ff';
  for(const [i,[x,y,d]] of nodes.entries()){
   const X=x+d*D*.27,R=D*(mobile?.75:.91),turn=t*(i===0?.30:-.26);
   if(!red){
    glow(X,y,R*1.87,cool,.34);
    const g=c.createRadialGradient(X,y,R*.15,X,y,R);
    g.addColorStop(0,'#010108');g.addColorStop(.72,'#070313');g.addColorStop(.91,rgb(mid,.47));g.addColorStop(1,rgb(cool,0));
    c.save();c.translate(X,y);c.scale(1,.81);c.translate(-X,-y);c.fillStyle=g;c.fillRect(X-R,y-R,2*R,2*R);c.restore();
   }
   for(let j=0;j<(red?4:5);j++){
    const rr=R*(.62+j*.27);
    solidRibbon(u=>{const z=u*two*(isPt?1.18:.91)+turn+j*.84, draw=rr*(1+.11*Math.sin(z*(red?4:3)+turn*1.4)-u*.22);return [X+Math.cos(z)*draw,y+Math.sin(z)*draw*(red?.57:.79)];},65,[cool,mid,'#eee0ff',cool],(red?.60:.83)-j*.087,mobile?5:12,j);
   }
   for(let j=0;j<14;j++){
    const u=fract(t*.09+seq(j,8)),z=turn+j*1.83+u*.95,k=R*(1.9-u*1.37),xx=X+Math.cos(z)*k,yy=y+Math.sin(z)*k*.79;
    const o=.78*Math.sin(PI*u),q=2+seq(j,6)*4;
    poly([[xx-q,yy],[xx,yy-q*.71],[xx+q*.86,yy+q*.2],[xx+q*.27,yy+q*.83]],j%3===0?'#06030e':cool,o);
   }
  }
  if(red)tide(['#411a70','#9b54e3','#fa4c7a','#a5224c'],2,.84,1.7);
  return;
 }
 if(key==='arceus'||key==='zamazenta'){
  const shield=key==='zamazenta';
  for(const [i,[x,y,d]] of nodes.entries()){
   const R=D*.77,X=x+d*R*.39,sig=.83+.17*Math.sin(t*.78+i*1.6);
   glow(X,y,R*1.94,shield?'#e73f62':'#ffe3a1',.33+.12*sig);
   if(shield){
    const scaled=p=>p.map(([u,v])=>[X+u*R,y+v*R]), shell=scaled([[-.82,-.72],[-.41,-.59],[0,-.99],[.41,-.59],[.82,-.72],[.78,.14],[.56,.54],[0,1.02],[-.56,.54],[-.78,.14]]), trim=scaled([[-.63,-.47],[-.31,-.39],[0,-.67],[.31,-.39],[.63,-.47],[.54,.19],[.31,.46],[0,.76],[-.31,.46],[-.54,.19]]);
    poly(shell,'#b48748',.94);poly(trim,'#57243a',.95);line([...shell,shell[0]],'#ffdc82',.90,2.25);line([...trim,trim[0]],'#ffba74',.8,1.6);
    poly(scaled([[-.55,-.42],[-.36,.29],[0,.73],[.35,.28],[.55,-.42],[.27,-.19],[0,.21],[-.28,-.19]]),'#812b49',.9);
    line(scaled([[-.51,-.38],[-.23,-.21],[0,-.47],[.23,-.21],[.51,-.38]]),'#fff3ad',sig*.76,2.2);
    const gl=fract(t*.22+i*.35);glow(X+(gl-.5)*R*1.38,y-R*.53+gl*R,16,'#ffe3a4',Math.sin(gl*PI)*.6);
   }else{
    ring(X,y,R*.70,0,two,'#493821',.85,R*.17,.91);
    ring(X,y,R*.70,0,two,'#d5ad62',.88,R*.099,.91);
    ring(X,y,R*.70,0,two,'#ffefb3',.80*sig,3.5,.91);
    for(let j=0;j<4;j++){
     const z=PI*.25+j*PI*.5+Math.sin(t*.29+i)*.18, P=(ang,k)=>[X+Math.cos(ang)*R*k,y+Math.sin(ang)*R*k*.91], pts=[P(z-.24,.59),P(z-.13,.83),P(z,1.19),P(z+.13,.83),P(z+.24,.59)];
     poly(pts,'#d5b275',.83);line(pts,'#fff2b7',.95*sig,2.3);glow(...P(z,.70),8,'#c9ffbb',sig*.64);
    }
    const z=t*.80+i,rx=X+Math.cos(z)*R*.70,ry=y+Math.sin(z)*R*.64;glow(rx,ry,16,'#fff6d3',.87);
   }
  }
  return;
 }
 if(key==='lunala'||key==='zacian'){
  tide(key==='lunala'?['#6047ad','#a57ff4','#efc4ff','#a1cdff']:['#7fa5e7','#b5ecff','#e5f9fe','#ffe4ad'],3,1.05,key==='lunala'?2.3:1.73);
  for(const [i,[x,y,d]] of nodes.entries()){
   const R=D*.69;
   if(key==='lunala'){
    const X=x+d*R*.34;glow(X,y,R*1.40,'#7754db',.38);
    ring(X,y,R,.41,5.54,'#c599ff',.72,5.5,.88);ring(X+d*R*.25,y-4,R*.85,.68,5.21,'#eff2ff',.80,2,.88);
   }else{
    const S=.47+.41*Math.sin(PI*fract(t*.24+i*.49)),X=x+d*D*.61;
    glow(X,y,R*1.13,'#97bcfb',.30);
    line([[x-d*12,y+R*.61],[X,y-R*.39],[X+d*R*.48,y-R*.69]],'#ffeca6',S*.72,2.25);
   }
  }
  particles('stars',mobile?13:22);return;
 }
 if(key==='miraidon'){
  for(const [i,[x,y,d]] of nodes.entries()){
   const edge=i===0?0:W,pitch=mobile?10:18;
   for(let j=0;j<14;j++){
    const a0=H*(.135+j*.061),reach=D*(.30+seq(j,4)*.73),width=2+seq(j,8)*1.9;
    const p=[[edge,a0],[edge+d*reach*.32,a0],[edge+d*reach*.58,a0+pitch*(j%3-1)],[edge+d*reach,a0+pitch*(j%3-1)],[edge+d*(reach+pitch*.87),a0+pitch*(j%2?2:-2)]], signal=fract(t*(.23+seq(j,7)*.08)+j*.17);
    line(p,'#241044',.82,width+2.6);line(p,j%3===0?'#d78af1':'#6fe3ef',.63,width*.73);
    for(let j=1;j<p.length;j+=2)ring(p[j][0],p[j][1],3.0,0,two,'#c9a8ff',.65,1.2);
    const at=Math.min(p.length-2,Math.floor(signal*(p.length-1))),frac=signal*(p.length-1)-at, A=p[at],B=p[at+1];
    glow(A[0]+(B[0]-A[0])*frac,A[1]+(B[1]-A[1])*frac,8,j%3===0?'#e5a9ff':'#a8fbfa',.87);
   }
   const xx=edge+d*D*.49, yy=H*(i?.69:.31),w=D*.31,h=D*.22;
   c.fillStyle=rgb('#1a2a50',.93);c.fillRect(xx-w,yy-h,2*w,2*h);
   c.strokeStyle=rgb('#bb9df6',.79);c.lineWidth=1.7;c.strokeRect(xx-w,yy-h,2*w,2*h);
   for(let n=0;n<6;n++){
    const X=xx-w*.75+n*w*.30;
    line([[X,yy-h-pitch*.44],[X,yy-h+2]],'#c7bfff',.64,1.1);line([[X,yy+h-2],[X,yy+h+pitch*.44]],'#a1e9ee',.64,1.1);
   }
   glow(xx,yy,Math.max(9,w*.54),'#8ef4ff',.61+.17*Math.sin(t*.93+i));
  }
 }
}

function paint(c,r,W,H,t,opts={}){
 const {a,b,m,style,key}=r, s=r.seed, mobile=W<660, side=mobile?54:Math.min(205,W*.15), n=mobile?16:32, edge=i=>i%2?W:0, inward=i=>i%2?-1:1, q=(i,j)=>rand(i+s,j), breath=.89+.11*Math.sin(t*.65+s);
 const line=(p,k,alpha,width=1)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=rgb(k,alpha);c.lineWidth=width;c.stroke();};
 const glow=(x,y,l,k,o)=>{const g=c.createRadialGradient(x,y,0,x,y,l);g.addColorStop(0,rgb(k,o));g.addColorStop(.37,rgb(k,o*.47));g.addColorStop(1,rgb(k,0));c.fillStyle=g;c.fillRect(x-l,y-l,l*2,l*2);};
 const haze=(x,y,l,r0,k,o)=>{c.save();c.translate(x,y);c.scale(1,r0);glow(0,0,l,k,o);c.restore();};
 const ring=(x,y,R,aa,bb,K,o,v=1,ey=1)=>{c.beginPath();c.ellipse(x,y,R,R*ey,0,aa,bb);c.strokeStyle=rgb(K,o);c.lineWidth=v;c.stroke();};
 const poly=(points,k,o)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=rgb(k,o);c.fill();};
 function particles(type,count=n){
  for(let i=0;i<count;i++){
   const u=fract(q(i,1)+t*(.034+.07*q(i,3))*(.74+m*.083)), z=q(i,8), wing=inward(i), x=edge(i)+wing*(side*(.08+.88*q(i,5))+Math.sin(u*7+i)*side*.14), down=['petal','feather','snow','hearts','rain','clover','harvest','dust'].includes(type), y=(down?u:1-u)*(H+110)-55, fade=Math.sin(PI*u), R=(.9+2.9*z)*(mobile?.77:1), col=i%3===1?b:a;
   if(type==='rain'){line([[x-wing*10,y-23-z*12],[x,y]],col,.67*fade,1+z);continue;}
   if(type==='stars'||type==='glass'){glow(x,y,R*3,col,(.28+.36*Math.sin(t*1.15+i)**2)*fade);continue;}
   if(type==='water'){ring(x,y,R*2.2,0,two,col,.65*fade,1.15);continue;}
   if(type==='dust'||type==='snow'){glow(x,y,R*2.5,col,.59*fade);continue;}
   c.save();c.translate(x,y);c.rotate(u*6.4+i);c.scale(1,.45+.55*Math.abs(Math.cos(u*6+i)));
   if(type==='embers'||type==='thaw'){const col=u<.3?'#fff2a9':u<.65?b:'#fa512a';glow(0,0,4.9*R,col,.78*fade);poly([[-R,-R*.3],[0,-R*.7],[R,-.4],[R*.4,R*.7],[-R*.5,R*.5]],col,.97*fade);}
   else if(type==='hearts'){c.beginPath();c.moveTo(0,R*2);c.bezierCurveTo(-R*3,-R*.5,-R*2.3,-R*2.8,0,-R*.85);c.bezierCurveTo(R*2.3,-R*2.8,R*3,-R*.5,0,R*2);c.fillStyle=rgb(col,.80*fade);c.fill();}
   else if(type==='clover'){for(let l=0;l<3;l++){c.rotate(two/3);glow(0,R*1.2,R*1.9,col,.79*fade);}line([[0,0],[R*.6,-R*2.6]],col,.65*fade);}
   else{c.beginPath();c.ellipse(0,0,R*2.03,R*.82,0,0,two);c.fillStyle=rgb(col,.85*fade);c.fill();line([[-R*1.8,0],[R*1.9,0]],b,.53*fade,.7);}
   c.restore();
  }
 }
 haze(0,H*.44,side*2.3,2.8,a,.21*breath);haze(W,H*.63,side*2.1,1.85,b,.20*breath);
 if(legendaryPageKeys.has(key)){featuredLegend(c,r,W,H,t,{line,poly,glow,haze,ring,particles});return;}
 if(style==='wind'){crosswind(c,r,W,H,t,mobile,opts.windForm);return;}
 if(windAccents[key])crosswind(c,r,W,H,t,mobile,opts.windForm);
 if(key==='lugia'){tideRibbons(c,W,H,t);particles('water',n);return;}
 if(ribbonStyles[style]){const variant=key==='suicune'?{}:ribbonStyles[style];silkRibbon(c,W,H,t,mobile,s,a,b,variant);particles('stars',Math.ceil(n/2));return;}
 switch(style){
 case 'solar':{
  const low=key==='sunrise', x=W*(low?.976:.963), y=H*(low?.77:.23), R=mobile?17:32;
  haze(x,y,side*2.9,.92,a,low?.36:.58);
  for(let j=0;j<12;j++){
   const ang=(low?-.82:.72)+((j-6)*.17)+.015*Math.sin(t*.52+j), vx=-Math.cos(ang),vy=Math.sin(ang), len=(mobile?153:290)*(1+q(j,10)*1.14), wid=9+q(j,1)*47;
   const g=c.createLinearGradient(x,y,x+vx*len,y+vy*len);g.addColorStop(0,rgb('#fff1bb',.77));g.addColorStop(.29,rgb(a,.41*breath));g.addColorStop(1,rgb(b,0));
   c.beginPath();c.moveTo(x,y);c.lineTo(x+vx*len-vy*wid,y+vy*len+vx*wid);c.lineTo(x+vx*len+vy*wid,y+vy*len-vx*wid);c.closePath();c.fillStyle=g;c.fill();
  }
  glow(x,y,R*4,a,.84);glow(x,y,R*1.88,'#fff1b3',1);glow(x,y,R*.85,'#ffffed',1);
  if(low)for(let i=0;i<4;i++)haze(W*.92+Math.sin(t*.21+i)*side,H*(.80+i*.05),side*2,.065,i%2?a:b,.26);
  break;}
 case 'water':case 'rain':case 'thaw':{
  const fog=style==='thaw', horizontal=false, water=style==='water'||style==='rain';
  for(let i=0;i<(mobile?8:14);i++){
   const sign=inward(i), base=H*((.22+i*.13)%1), len=side*(1.4+q(i,5)*1.4), off=horizontal?H*.1:fog?H*.74:base, points=Array.from({length:26},(_,j)=>{const u=j/25;return [edge(i)+sign*(u*len-16), off+(fog?i*12:horizontal?i*10:0)+Math.sin(u*(water?9:6)+t*(.35+m*.08)+i*.78)*(fog?8:horizontal?30:26+q(i,1)*43)];});
   c.save();const g=c.createLinearGradient(edge(i),0,edge(i)+sign*len,0);g.addColorStop(0,rgb(i%3?a:b,.21));g.addColorStop(.33,rgb(i%3?a:b,.39));g.addColorStop(1,rgb(b,0));c.beginPath();points.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));const span=fog?8:water?7:4;c.beginPath();points.forEach(([x,y],j)=>{const lift=span*Math.sin(Math.PI*j/(points.length-1));j?c.lineTo(x,y-lift):c.moveTo(x,y-lift);});for(let j=points.length-1;j>=0;j--){const [x,y]=points[j];c.lineTo(x,y+span*Math.sin(Math.PI*j/(points.length-1)));}c.closePath();c.fillStyle=g;c.fill();c.restore();
  }
  particles(style==='thaw'?'thaw':style==='rain'?'rain':style==='water'?'water':'stars',fog?n+12:style==='rain'?n+10:n);break;}
 case 'fault':stoneFault(c,r,W,H,t,line,poly,haze,glow);break;
 case 'bolt':case 'circuit':case 'blade':{
  for(let i=0;i<(mobile?8:14);i++){
   const sideSign=inward(i), y0=H*(.09+q(i,8)*.85), length=(mobile?48:100)+q(i,3)*side, base=edge(i)+sideSign*(2+q(i,7)*side*.20), speed=.072+.025*m, period=fract(t*speed+q(i,1)), lead=Math.min(1,period*1.67);
   const pts=Array.from({length:10},(_,j)=>{const u=j/9;return [base+sideSign*u*length,y0+(q(i,j+28)-.5)*(style==='blade'?4:style==='circuit'?48:115)*(u+1)*.61+u*33*(i%3-1)];});
   if(style==='circuit')for(let j=1;j<pts.length;j+=2)pts[j][1]=pts[j-1][1];
   {line(pts,b,style==='blade'?.05:.19,1.2);const gain=(Math.sin(PI*period)**(style==='bolt'?7:3))*.90, k=Math.max(2,Math.round(lead*pts.length));line(pts.slice(0,k),a,gain*.48,style==='blade'?4:5);line(pts.slice(0,k),style==='bolt'?'#deefff':a,gain,1.4);const e=pts[k-1];glow(e[0],e[1],style==='blade'?18:10,a,gain*.58);}
  }
  particles('stars',Math.ceil(n/2));break;}
 case 'dial':case 'rift':case 'lunar':case 'orbit':{
  for(let sideIndex=0;sideIndex<2;sideIndex++){
   const X=sideIndex?W*.978:W*.022,Y=H*(sideIndex?.34:.69), R=side*(.54+m*.14), rot=t*.11*(sideIndex?-1:1)+s, flat=style==='orbit'?.61:style==='rift'?.77:1;
   glow(X,Y,R*2.1,b,style==='rift'?.40:.21);
   if(style==='lunar'){ring(X,Y,R*.62,rot-.7,rot+3.52,a,.83,5);ring(X+(sideIndex?-8:8),Y,R*.57,rot-.7,rot+3.56,b,.56,1.7);}
   else for(let j=0;j<5;j++){
    const rr=R*(.52+j*.23);ring(X,Y,rr,rot+j*.8,rot+j*.8+PI*(j%2?1.6:.83),j%2?a:b,.28+j*.08,style==='rift'?(5-j)*1.1:1.9,flat);
    const p=rot*(.7+j*.27)+j;glow(X+rr*Math.cos(p),Y+rr*flat*Math.sin(p),liveSize(j),j%2?b:a,.86);
   }
   if(style==='dial')for(let j=0;j<32;j++){const p=j*two/32+rot*.35,R0=R*1.63;line([[X+Math.cos(p)*(R0-5-j%4),Y+Math.sin(p)*(R0-5-j%4)],[X+Math.cos(p)*R0,Y+Math.sin(p)*R0]],a,.58,1.45);}
   if(style==='rift'){haze(X,Y,R*.84,.74,'#11051f',.9);for(let j=0;j<17;j++){const u=fract(t*.11+q(j,4)),p=rot+j*1.21;glow(X+(1.65-u)*R*Math.cos(p),Y+(1.65-u)*R*.76*Math.sin(p),2.3+q(j,8)*4,j%2?a:b,.72*Math.sin(PI*u));}}
  }
  particles('stars');break;}
 case 'prism':case 'cells':case 'shield':{
  for(let i=0;i<(mobile?17:30);i++){
   const x=edge(i)+inward(i)*(side*(.1+.96*q(i,4))), y=H*q(i,1), R=8+q(i,6)*(side*.27+8), phase=.18+.82*((.5+.5*Math.sin(t*.91-i*.77))**3);
   if(style==='cells') {const p=Array.from({length:7},(_,j)=>[x+R*Math.cos(j*PI/3),y+R*Math.sin(j*PI/3)]);poly(p,i%3===0?b:a,phase*.19);line(p,i%3===0?b:a,phase*.72,1.3);}
   else {const p=[[x-R,y+R*1.14],[x-R*.55,y-R*.75],[x+R*.12,y-R*1.36],[x+R,y+R*.72]];poly(p,i%2?a:b,phase*.22);line([...p,p[0]],i%2?b:a,phase*.62,style==='shield'?2.4:1.1);if(style==='prism')line([p[1],p[3]],a,phase*.57,1);}
  }
  particles('stars');break;}
 case 'snow':{
 for(let i=0;i<10;i++){
   const sign=inward(i), size=52+q(i,4)*119, x=edge(i)+sign*(side*(.12+.56*q(i,6))),y=H*(.53+q(i,5)*.51), thick=size*.215;
   const points=[[x,y-size],[x+thick*.64,y-size*.65],[x+thick*.38,y-size*.65],[x+thick*.96,y-size*.38],[x+thick*.64,y-size*.38],[x+thick*1.33,y],[x-thick*1.33,y],[x-thick*.64,y-size*.38],[x-thick*.96,y-size*.38],[x-thick*.38,y-size*.65],[x-thick*.64,y-size*.65]];
   poly(points,i%3?'#10493f':'#0c2d33',.82);line([points[0],points[1],points[2],points[3]],'#b9efdf',.27,1.2);
   for(let j=0;j<7;j++){const yy=y-size*(.18+j*.094),xx=x+(q(i,j+26)-.5)*thick*(1.8-j*.15);glow(xx,yy,5+q(i,j+40)*4,j%4?'#ffd985':'#f78d62',.34+.57*Math.sin(t*.85+j+i)**2);}
 }
 particles('snow',n+12);break;}
 case 'branches':case 'harvest':{
  for(let i=0;i<12;i++){
   const x=edge(i)+inward(i)*side*.04, y=H*(.42+q(i,11)*.62), d0=inward(i), sway=Math.sin(t*.6+i)*6, span=side*(.41+q(i,3)*.86), dy=40+q(i,7)*120;
   const points=[[x,y],[x+d0*span*.43,y-dy*.33],[x+d0*span*.72,y-dy*.58],[x+d0*span+sway,y-dy]];line(points,b,.39,style==='snow'?2.8:1.9);
   for(let j=1;j<=3;j++){const [xx,yy]=points[j];line([[xx,yy],[xx+d0*(7+j*4),yy-(12+j*8)]],a,.49,1.1);glow(xx+d0*8,yy-8,style==='snow'?7:5,j%2?a:b,.61*breath);}
  }
  particles(style==='snow'?'snow':style==='harvest'?'harvest':'stars');break;}
 case 'glass':{
  for(let i=0;i<2;i++){
   const x=edge(i)+inward(i)*side*.42, direction=inward(i), y=H*(.51+.28*Math.sin(t*.41+i*2)), panel=side*.91, tone=key==='blackwhitedsi'&&i?'#fff8ec':i?a:b;
   const g=c.createLinearGradient(x-direction*panel,0,x+direction*panel,0);
   g.addColorStop(0,rgb(tone,0));g.addColorStop(.52,rgb(tone,.39));g.addColorStop(.61,rgb('#eff4ff',.30));g.addColorStop(.68,rgb(tone,.23));g.addColorStop(1,rgb(tone,0));
   c.save();c.translate(x,y);c.rotate(direction*(.13+m*.02));c.fillStyle=g;c.fillRect(-panel,-H*.62,panel*2,H*1.24);c.restore();
   for(let j=0;j<7;j++)line([[edge(i),y-60+j*11],[edge(i)+direction*panel,y-50+j*11]],key==='superfamicom'?['#ff726e','#86a1fb','#f6d86c','#75e4a0'][j%4]:tone,.32,1.2);
  }
  if(key==='galaxystyle')particles('glass');break;}
 case 'fireworks':{
  for(let i=0;i<5;i++){
   const u=fract(t*(.101+i*.009)+q(i,3)), X=edge(i)+inward(i)*(side*.2+side*.65*q(i,1)), Y=H*(key==='newyear'?.64:.21)+q(i,8)*H*.18;
   const R=(34+q(i,8)*side*.45)*u;
   for(let j=0;j<28;j++){const p=j*two/28;const col=key==='independence'?['#ff6f75','#fff6e5','#76aeff'][i%3]:j%3===0?b:a;const tx=X+R*Math.cos(p),ty=Y+R*Math.sin(p)+u*u*29;glow(tx,ty,2.1+q(j,7)*2,col,.79*Math.sin(PI*u));}
  }
  break;}
 case 'eggs':case 'lantern':{
  for(let i=0;i<8;i++){
   const x=edge(i)+inward(i)*(side*.16+side*.78*q(i,4)),y=H*(.73+q(i,3)*.27),R=8+q(i,6)*15;
   if(style==='lantern'){haze(x,y,45,.68,a,.50*breath);ring(x,y,R,.05,two,b,.54,2,.72);poly([[x-R*.69,y-R*.18],[x-R*.19,y-R*.49],[x-R*.11,y+R*.12],[x+R*.26,y+R*.12],[x+R*.42,y-R*.46],[x+R*.73,y-.2*R],[x+R*.66,y+R*.37],[x-R*.55,y+R*.38]],a,.73*breath);}
   else {c.save();c.translate(x,y);c.rotate((i%3-1)*.29);c.beginPath();c.ellipse(0,0,R*.71,R,0,0,two);c.fillStyle=rgb(i%2?a:b,.43);c.fill();c.clip();for(let j=0;j<4;j++)line([[-R,-R+j*6],[R,R*.4+j*4]],i%2?b:a,.68,2);c.restore();}
  }particles('dust');break;}
 default: if(key==='hooh')hoGradientRibbons(c,W,H,t);particles(style);
 }
 function liveSize(j){return 4+j*1.3;}
}
w.PageAtmosphere=Object.freeze({rows,byKey,paint,silkMesh,gustPosition,ribbonShape,gustForms,windEnabled,tideRibbonMesh,hoRibbonSweep,legendaryPageKeys});
})(window,document);
