/* Published holiday scene painters from the approved local gallery. */
(function(w){
'use strict';
const tau=2*Math.PI;
const profiles={
  "newyear": {
    "key": "newyear",
    "art": "./assets/themes/reviewed-holidays/newyear-9474f2bddd0e.webp",
    "holiday": true
  },
  "valentine": {
    "key": "valentine",
    "art": "./assets/themes/reviewed-holidays/valentine-8cc4d6253f55.webp",
    "holiday": true
  },
  "stpatrick": {
    "key": "stpatrick",
    "art": "./assets/themes/reviewed-holidays/stpatrick-503f6ba99bb5.webp",
    "holiday": true
  },
  "easter": {
    "key": "easter",
    "art": "./assets/themes/reviewed-holidays/easter-59dddc6ba579.webp",
    "holiday": true
  },
  "independence": {
    "key": "independence",
    "art": "./assets/themes/reviewed-holidays/independence-ac997e3af703.webp",
    "holiday": true
  },
  "halloween": {
    "key": "halloween",
    "art": "./assets/themes/reviewed-holidays/halloween-5a6d003356ac.webp",
    "holiday": true
  },
  "thanksgiving": {
    "key": "thanksgiving",
    "art": "./assets/themes/reviewed-holidays/thanksgiving-59de1cd64a1c.webp",
    "holiday": true
  },
  "christmas": {
    "key": "christmas",
    "art": "./assets/themes/reviewed-holidays/christmas-626ae97fba88.webp",
    "holiday": true
  }
};
const byKey=new Map(Object.values(profiles).map(row=>[row.key,Object.freeze(row)]));
const hash=(i,j=1)=>{const n=Math.sin(i*127.7+j*319.3)*43758.5453;return n-Math.floor(n);};
const cyc=n=>n-Math.floor(n);
function paint(c,row,W,H,t){
function path(pts,fill,stroke,w=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke();}}
function oval(x,y,rx,ry,angle,fill){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=fill;c.fill();}
function glow(x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');oval(x,y,r,r,0,g);}
function edge(i,spread=.21){return i%2?W*(1-spread*hash(i,2)):W*spread*hash(i,2);}
function gradient(x,y,x1,y1,colors){const g=c.createLinearGradient(x,y,x1,y1);colors.forEach(([u,v])=>g.addColorStop(u,v));return g;}
function fireworks(ind){
 const colors=ind?['255,72,73','248,249,255','97,164,255']:['255,195,108','255,230,167','255,251,218'];
 for(let i=0;i<6;i++){
  const phase=t/(4.3+i*.53)+i*.217, u=cyc(phase), n=Math.floor(phase)*9+i, xx=edge(i,.29)+Math.sin(n)*W*.037, yy=H*(.14+hash(n,4)*.40), R=Math.min(W*.25,102)+hash(n,8)*49, rgb=colors[i%3];
  if(u<.22){const a=u/.22,s=Math.pow(1-a,1.4), px=xx+(i%2?1:-1)*s*26,py=yy+s*H*.63;path([[px,py],[px,py+17*s]],null,'rgba('+rgb+','+(a*.54)+')',1);glow(px,py,4,rgb,.58);continue;}
  const p=(u-.22)/.78, a=(1-p)**1.75,r=R*(1-Math.pow(1-p,2.35));
  glow(xx,yy,25+p*49,rgb,.15*a);
  for(let j=0;j<43;j++){
   const ang=j*tau/43+hash(n,j+21)*.14,l=r*(.62+hash(n,j+73)*.43), fall=p*p*(24+j%6*2), dx=Math.cos(ang)*l,dy=Math.sin(ang)*l;
   const x=xx+dx,y=yy+dy+fall;
   const strength=a*(.28+hash(n,j+199)*.53);
   const tailX=x-dx*.21,tailY=y-dy*.21-4;
   const warm=ind?rgb:'225,104,37',mid=ind?rgb:'255,178,65';
   const trail=gradient(tailX,tailY,x,y,[[0,'rgba('+warm+',0)'],[.32,'rgba('+warm+','+(strength*.34)+')'],[.67,'rgba('+mid+','+(strength*.74)+')'],[1,'rgba(255,245,216,'+Math.min(1,strength*1.22)+')']]);
   path([[tailX,tailY],[x-dx*.08,y-dy*.08],[x,y]],null,trail,j%5?1.15:1.9);
   if(j%4===0)oval(x,y,1.05,1.05,0,'rgba(255,249,226,'+a+')');
   if(!ind&&j%4===0){const wy=H*.70+Math.abs(yy+dy-H*.6)*.60+Math.sin(j+t*2)*4;path([[x-5,wy],[x+7,wy]],null,'rgba('+rgb+','+(a*.25)+')',1);}
  }
 }
}
function petal(x,y,s,ang,flip){
 c.save();c.translate(x,y);c.rotate(ang);c.scale(flip,1);
 const g=gradient(-s,0,s,s,[[0,'#3f1429'],[.29,'#961c51'],[.75,'#ff8fac'],[1,'#ffd4db']]);
 c.beginPath();c.moveTo(0,s*.64);c.bezierCurveTo(-s*.81,s*.36,-s,-s*.17,-s*.65,-s*.48);c.bezierCurveTo(-s*.34,-s*.91,-s*.05,-s*.5,s*.2,-s*.7);c.bezierCurveTo(s*.89,-s*.67,s*.72,.06*s,0,s*.64);c.fillStyle=g;c.fill();
 path([[-s*.48,-s*.3],[-s*.1,-s*.12],[0,s*.47]],null,'#ffd2de61',.72);c.restore();
}
function valentines(){
 for(let i=0;i<10;i++){const side=i%2?1:-1,x=edge(i,.14),y=H-(12+hash(i,5)*107),s=16+hash(i,7)*18;path([[x-side*40,H],[x,y]],null,'#52724d',2);for(let j=0;j<12;j++)petal(x+Math.cos(j)*s*.28,y+Math.sin(j)*s*.27,s*(.80-j*.035),j*.69,1);}
 for(let i=0;i<20;i++){const f=cyc(t*(.022+hash(i,4)*.019)+hash(i,5)),x=edge(i,.21)+Math.sin(t*.63+i+f*5)*25,y=(H+70)*f-34;c.globalAlpha=Math.sin(Math.PI*f)*.90;petal(x,y,4+hash(i,8)*8,t*.61+i,.3+.7*Math.abs(Math.sin(t+i)));c.globalAlpha=1;}
 for(let i=0;i<3;i++)glow(edge(i+10,.24),H*(.74+i*.067),42,'255,181,100',.21+Math.sin(t*3+i)**2*.14);
}
function clover(x,y,s,i){
 c.save();c.translate(x,y);c.rotate(Math.sin(t*.73+i)*.16);
 path([[0,s*1.7],[s*.16,s*.81],[0,0]],null,'#659a4b',s*.15);
 for(let j=0;j<3;j++){c.save();c.rotate((j-1)*1.32);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-s*1.18,-s*.42,-s*.82,-s*1.34,0,-s*.96);c.bezierCurveTo(s*.79,-s*1.29,s*1.03,-s*.37,0,0);c.fillStyle=gradient(-s,0,s,-s,[[0,'#104630'],[.55,'#2e8644'],[1,'#94bf65']]);c.fill();path([[0,0],[-s*.072,-s*.43],[0,-s*.85]],null,'#aad98b85',.65);if(j===1){oval(-s*.2,-s*.42,s*.13,s*.10,0,'#b6e9ca99');oval(-s*.24,-s*.455,s*.053,s*.03,0,'#f3fff9aa');}c.restore();}c.restore();
}
function grass(key){const f=key==='easter';for(let i=0;i<60;i++){const x=edge(i,.25),y=H-15*hash(i,9),h=8+hash(i,5)*47,d=Math.cos(t*.8+i*.13)*h*.22;path([[x,y],[x+d-h*.18,y-h*.65],[x+d,y-h],[x+3,y]],f?(i%3===0?'#484f2d':'#283c29'):(i%2?'#102e20':'#254430'));}}
function saints(){grass('green');for(let i=0;i<22;i++)clover(edge(i,.234),H-(18+hash(i,3)*117),6+hash(i,9)*14,i);for(let i=0;i<19;i++){const f=cyc(t*.034+hash(i,3));glow(edge(i,.18)+Math.sin(i+t)*8,H*(.46+f*.48),2+hash(i,8)*3,'194,244,172',Math.sin(f*Math.PI)*.39);}}
function easter(){
 for(let i=0;i<7;i++){const x=edge(i,.18),y=H-16-hash(i,7)*44,s=14+hash(i,12)*25;const color=['#d880a1','#7e9db7','#b19ac9','#d6ad6d'][i%4];c.save();c.translate(x,y);c.rotate((hash(i,8)-.5)*.7);oval(0,s*.77,s*.89,s*.21,0,'#07191680');c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(-s*.64,-s,-s*.84,s*.56,-s*.45,s*.75);c.bezierCurveTo(s*.10,s*1.07,s*.70,s*.75,s*.70,s*.35);c.bezierCurveTo(s*.71,-s*.15,s*.39,-s,0,-s);c.fillStyle=gradient(-s,-s,s,s,[[0,'#fff0e5'],[.45,color],[1,'#402a50']]);c.fill();c.clip();for(let j=0;j<3;j++)path([[-s,s*(j*.23-.28)],[-.3*s,s*(j*.23-.10)],[.3*s,s*(j*.23-.27)],[s,s*(j*.23-.04)]],null,j===1?'#f6e5d399':'#f6e5d34e',j===1?2.4:.8);c.restore();}
 grass('easter');
 for(let i=0;i<19;i++){const x=edge(i+27,.17),y=H-(25+hash(i,5)*77),a=t*.9+i;path([[x+Math.sin(a)*4,H],[x,y]],null,'#719150',1);for(let j=0;j<5;j++)oval(x+Math.cos(j*tau/5)*3,y+Math.sin(j*tau/5)*3,2.3,2.1,0,i%3?'#f9ecce':'#dbb0fa');oval(x,y,1.8,1.8,0,'#edbb63');}
}
// Coordinates are measured in the painted landscape. Match CSS cover at any viewport size.
const lanternFaces=[
 [328,255,14,8,274],[735,291,20,11,311],[643,337,15,8,352],[740,387,29,18,422]
];
function spooky(){
 const k=Math.max(W/840,H/472), ox=(W-840*k)*(W<=720?.83:.5),oy=(H-472*k)*.5;
 c.save();c.translate(ox,oy);c.scale(k,k);
 for(const [i,[x,y,rx,ry,floor]] of lanternFaces.entries()){
   const f=.64+.14*Math.sin(t*4.4+i*2)+.09*Math.sin(t*7.1+i)+.07*Math.sin(t*12.6+i*1.8);
   // Filtered spread on the stone, not a detached ball of light.
   c.save();c.translate(x-2,floor);c.scale(1,.22);
   const pool=c.createRadialGradient(0,0,0,0,0,rx*2.2);
   pool.addColorStop(0,'rgba(255,181,78,'+(.28*f)+')');
   pool.addColorStop(.39,'rgba(241,124,30,'+(.16*f)+')');
   pool.addColorStop(.76,'rgba(158,57,17,'+(.075*f)+')');
   pool.addColorStop(1,'rgba(105,32,18,0)');
   oval(0,0,rx*2.2,rx*2.2,0,pool);c.restore();
   c.save();c.globalCompositeOperation='screen';
   const warmth=c.createRadialGradient(x,y+ry*.18,0,x,y,rx*1.7);
   warmth.addColorStop(0,'rgba(255,216,131,'+(.29*f)+')');
   warmth.addColorStop(.42,'rgba(253,158,49,'+(.14*f)+')');
   warmth.addColorStop(.74,'rgba(185,64,14,'+(.09*f)+')');
   warmth.addColorStop(1,'rgba(164,38,7,0)');
   oval(x,y,rx*1.79,rx*1.70,0,warmth);
   c.translate(x,y+ry*.27);c.scale(1,.39);
   glow(0,0,rx*.65,'255,236,162',.31*f);c.restore();
 }
 c.restore();
 for(let i=0;i<7;i++){
   const x=edge(i,.3)+Math.sin(t*.24+i)*67,y=H*(.83+.028*i);
   c.save();c.translate(x,y);c.scale(2.5,.26);
   glow(0,0,92+i*12,'184,146,208',.095);c.restore();
 }
}
function leaf(x,y,s,a){
 c.save();c.translate(x,y);c.rotate(a);
 const g=gradient(0,-s,0,s,[[0,'#e9ad56'],[.4,'#b96131'],[.78,'#892b2a'],[1,'#4d251e']]);
 const p=[[0,-1],[.16,-.55],[.44,-.7],[.40,-.36],[.83,-.42],[.70,-.11],[.97,.05],[.58,.38],[.30,.42],[.15,.65],[0,.52],[-.17,.65],[-.35,.41],[-.68,.39],[-.94,.07],[-.70,-.11],[-.79,-.41],[-.41,-.36],[-.43,-.70],[-.18,-.54]];
 path(p.map(([a,b])=>[a*s,b*s]),g,'#cf8a5290',.67);
 for(const j of [-1,1])path([[0,s*.46],[j*s*.29,s*.07],[j*s*.65,-s*.09]],null,'#e5a76d9c',.54);
 path([[0,-s*.74],[0,s*.78],[s*.09,s]],null,'#e8b67f',.7);c.restore();
}
function harvest(){
 for(let i=0;i<33;i++){const x=edge(i,.20),y=H+4,h=40+hash(i,9)*118,d=Math.sin(t*.8+i*.11)*15,tip=x+d+(i%2?1:-1)*(.13*h);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+d,y-h*.49,tip,y-h);c.strokeStyle=i%3?'#b58a4a':'#655335';c.lineWidth=1.3;c.stroke();
 for(let j=0;j<6;j++){const z=j*3.1,hue=i%3?'#dcad65':'#c89048';oval(tip+z*.09-2,y-h+z,2,4.5,-.69,hue);oval(tip+z*.09+2,y-h+z+1.3,1.8,4.2,.66,hue);} }
 for(let i=0;i<15;i++){const f=cyc(t*(.025+hash(i,7)*.024)+hash(i,5)),x=edge(i,.23)+Math.sin(t*.63+i*.42+f*7)*30,y=f*(H+40)-20;c.globalAlpha=.88*Math.sin(f*Math.PI);leaf(x,y,4+hash(i,5)*10,Math.sin(t*.71+i)*1.9);c.globalAlpha=1;}
}
function christmas(){
 for(let i=0;i<16;i++){const side=i%2?1:-1,x=i%2?W+9:-9,y=H*(.52+Math.floor(i/2)*.082),L=35+hash(i,3)*(W<500?60:117),end=x-side*L, yy=y-(12+hash(i,8)*31);
  const branch=gradient(x,y,end,yy,[[0,'#132e26'],[.50,'#2a624f'],[1,'#7f9c7c']]);path([[x,y],[end,yy]],null,'#412e20',2);
  for(let k=0;k<22;k++){const f=k/23,px=x+(end-x)*f,py=y+(yy-y)*f,sz=(1-f)*18+3;path([[px,py],[px-side*sz*.7,py-sz*.72]],null,branch,k%3===0?1.6:.9);path([[px,py],[px-side*sz*.42,py+sz*.55]],null,branch,1);}
  if(i%3!==0){const u=.37+hash(i,9)*.44,k=x+(end-x)*u,py=y+(yy-y)*u,a=.55+.35*Math.cos(t*.72+i)**2;glow(k,py,13,'255,180,86',.55*a);oval(k,py,1.8,2.2,0,'rgba(255,220,152,'+a+')');}
 }
 for(let i=0;i<72;i++){const f=cyc(t*(.026+hash(i,9)*.073)+hash(i,7)),x=W*hash(i,3)+Math.sin(t*.45+i+f*3)*19,y=(H+22)*f-11,r=.55+hash(i,6)*1.8,a=Math.sin(f*Math.PI)*(.23+hash(i,10)*.56);oval(x,y,r,r,0,'rgba(227,242,255,'+a+')');}
}
 switch(row.key){case'newyear':fireworks(false);break;case'valentine':valentines();break;case'stpatrick':saints();break;case'easter':easter();break;case'independence':fireworks(true);break;case'halloween':spooky();break;case'thanksgiving':harvest();break;case'christmas':christmas();break;}
}
w.EvertaleHolidayArt=Object.freeze({get:key=>byKey.get(key),keys:Object.freeze([...byKey.keys()]),paint});
})(window);
