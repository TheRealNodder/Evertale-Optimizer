/* Published painters from the four approved seasonal previews. */
(function(w){
'use strict';
const tau=2*Math.PI;
const rows=new Map(Object.entries({
  "spring": {
    "key": "spring",
    "season": true,
    "art": "./assets/themes/scenes/spring.webp",
    "phoneArt": "./assets/themes/scenes/spring-mobile.webp"
  },
  "summer": {
    "key": "summer",
    "season": true,
    "art": "./assets/themes/scenes/summer.webp",
    "phoneArt": "./assets/themes/scenes/summer-mobile.webp"
  },
  "autumn": {
    "key": "autumn",
    "season": true,
    "art": "./assets/themes/scenes/autumn.webp",
    "phoneArt": "./assets/themes/scenes/autumn-mobile.webp"
  },
  "winter": {
    "key": "winter",
    "season": true,
    "art": "./assets/themes/scenes/winter.webp",
    "phoneArt": "./assets/themes/scenes/winter-mobile.webp"
  }
}).map(([key,row])=>[key,Object.freeze(row)]));
const fract=x=>x-Math.floor(x), rand=(i,k)=>fract(Math.sin((i+77)*127.1+k*311.7)*43758.5453), mix=(a,b,t)=>a+(b-a)*t, ease=n=>n*n*(3-2*n);
function paint(c,row,W,H,t){
 const portrait=W<=580&&H>=W;
 const width=portrait?480:1440,height=portrait?854:810,scale=Math.max(W/width,H/height);
 const iw=width*scale,ih=height*scale,X=(W-iw)/2,Y=(H-ih)/2;
 const pos=(x,y)=>[X+x*iw,Y+y*ih];
function path(pts,fill,stroke,w=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke();}}
function oval(x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill();}
function grad(x,y,x1,y1,colors){const g=c.createLinearGradient(x,y,x1,y1);for(const [p,col] of colors)g.addColorStop(p,col);return g;}
function diffuse(x,y,r,flat,col,a){if(a<=0)return;c.save();c.translate(x,y);c.scale(1,flat);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');oval(0,0,r,r,g);c.restore();}
function spring(){
 const m=portrait, density=m?22:33;
 for(let j=0;j<density;j++){
  const k=j+80, age=t/(7+rand(k,9)*7)+rand(k,4), u=fract(age), n=Math.floor(age)*113+k, sway=rand(n,3);
  const [x0,y0]=pos((m?.42:.65)+rand(n,18)*(m?.56:.33),.02+rand(n,21)*.28);
  const drift=iw*(.10+rand(n,7)*.54), y=y0+u*ih*(.58+rand(n,8)*.46), x=x0-drift*(u*.56+u*u*.44)+Math.sin(t*.95+sway*8+u*14)*(.018*iw);
  const s=(3+rand(n,2)*9)*(m?.78:1), alpha=.91*Math.sin(Math.PI*ease(Math.min(1,u*1.03))), spin=t*(.79+sway)+n;
  if(x<-s*2||x>W+s*2||y<0||y>H+20)continue;
  c.save();c.translate(x,y);c.rotate(spin*.69);c.scale(.23+.77*Math.abs(Math.cos(spin)),1);c.globalAlpha=alpha;
  c.beginPath();c.moveTo(-.08*s,.71*s);c.bezierCurveTo(-.73*s,.38*s,-.92*s,-.16*s,-.67*s,-.51*s);c.bezierCurveTo(-.40*s,-.85*s,-.11*s,-.74*s,.08*s,-.59*s);c.bezierCurveTo(.28*s,-.76*s,.58*s,-.64*s,.62*s,-.34*s);c.bezierCurveTo(.80*s,.08*s,.37*s,.48*s,-.08*s,.71*s);
  c.fillStyle=grad(-s,-s,s,s,[[0,'#fff2f0'],[.42,'#ffc6d3'],[.77,'#e994b0'],[1,'#a64d74']]);c.fill();
  path([[-.08*s,.52*s],[-.16*s,.21*s],[.01*s,-.26*s]],null,'#fff0ed8a',.56);c.restore();
 }
 for(let i=0;i<12;i++){
  const u=fract(t*.037+rand(i,3));const [x,y]=pos((m?.15:.66)+rand(i,7)*(m?.79:.30),.48+u*.5);
  diffuse(x+Math.sin(t*.7+i)*8,y,4,1,'250,235,170',Math.sin(Math.PI*u)*.33);
 }
}
function waterline(samples,u,taper,index,width,col,alpha){
 const points=[];
 for(let j=0;j<=57;j++){const f=j/57,k=Math.min(samples.length-2,Math.floor(f*(samples.length-1))),r=f*(samples.length-1)-k,A=samples[k],B=samples[k+1];const x=mix(A[0],B[0],r),y=mix(A[1],B[1],r),by=Math.sin(f*Math.PI)**.75;const sid=(1-u)*by;const [px,py]=pos(x-(taper?sideways(sid,index):0),y-(taper?sid*.040:0));points.push([px,py+Math.sin(f*48+u*7+index)*by*(1.5+2.6*(1-u)),f,by]);}
 const g=grad(points[0][0],points[0][1],points.at(-1)[0],points.at(-1)[1],[[0,'rgba('+col+',0)'],[.15,'rgba('+col+','+(alpha*.58)+')'],[.52,'rgba('+col+','+alpha+')'],[.87,'rgba('+col+','+(alpha*.86)+')'],[1,'rgba('+col+',0)']]);
 const top=points.map(([x,y,f,b])=>[x,y-width*b*(.48+Math.sin(f*24+index)*.43)]);
 const bottom=points.map(([x,y,f,b])=>[x,y+width*b*.78]).reverse();
 path([...top,...bottom],g);
 for(let j=3;j<points.length-1;j+=2){const [x,y,f,b]=points[j],r=rand(j+index*99,9),burst=Math.max(0,Math.sin(u*4.6+f*28+index))**2;if(r>.26&&burst>.2)oval(x,y+(rand(j,8)-.5)*width*2,.65+r*1.75,.45+r*.43,'rgba('+col+','+(alpha*burst*r*.62)+')');}
}
function sideways(f,index){return f*(.018+index*.007);}
function summer(){
 const m=portrait;
 const shore=m?[[0,.613],[.11,.592],[.22,.557],[.26,.518],[.38,.492],[.47,.464],[.45,.420],[.35,.386],[.20,.368],[.08,.343],[0,.338]]:
 [[.29,.98],[.42,.896],[.50,.85],[.59,.799],[.66,.746],[.72,.688],[.78,.633],[.84,.582],[.89,.52],[.84,.472],[.79,.441],[.73,.424]];
 for(let j=0;j<4;j++){const k=fract(t/(4.8+j*.37)+j/4),a=Math.sin(Math.PI*k)**1.3;waterline(shore,k,true,j,Math.max(.85,ih*.0034)*(1-k*.54),'240,255,251',.62*a);}
 for(let i=0;i<48;i++){
  const v=rand(i,10), ru=rand(i,9),cx=m?(.012+ru*(.38-v*.29)):(.20+ru*(.49-v*.08)),cy=m?(.37+v*.18):(.37+v*.44),[x,y]=pos(cx,cy);
  const tx=x+Math.sin(t*.79+i)*5, a=Math.max(0,Math.sin(t*(1.4+ru)+i*2.65))**4;
  if(a>.06){path([[tx-3-v*6,y],[tx+4+v*5,y-.43]],null,'rgba(226,255,240,'+(a*.46)+')',.9);if(i%6===0)diffuse(tx,y,3+v*3,.51,'255,253,219',a*.42);}
 }
}
function maple(x,y,s,a,turn,col){
 c.save();c.translate(x,y);c.rotate(a);c.scale(turn,1);
 const p=[[0,-1],[.19,-.58],[.38,-.69],[.41,-.54],[.34,-.35],[.74,-.48],[.71,-.21],[.94,-.13],[.75,.02],[.93,.13],[.63,.29],[.29,.33],[.15,.54],[0,.46],[-.18,.58],[-.29,.35],[-.69,.31],[-.94,.12],[-.76,-.01],[-.86,-.20],[-.64,-.31],[-.67,-.48],[-.35,-.34],[-.38,-.67],[-.18,-.57]];
 path(p.map(([a,b])=>[s*a,s*b]),grad(-s,-s,s,s,[[0,'#fecb76'],[.40,col],[.81,'#9d4528'],[1,'#74362d']]),'#f9bf727f',.63);
 for(const a0 of [-1,1])path([[0,s*.42],[a0*s*.35,s*.03],[a0*s*.71,-s*.1]],null,'#ffe49888',.66);
 path([[0,-s*.68],[0,s*.41],[s*.06,s*.75]],null,'#ffe2a1ad',.77);c.restore();
}
function autumn(){
 const m=portrait;
 for(let j=0;j<(m?21:30);j++){
  const k=j+199, clock=t/(8+rand(k,9)*7)+rand(k,19),u=fract(clock),n=k+97*Math.floor(clock),pulse=ease(Math.min(1,u*1.25)),color=['#d78532','#bb4728','#de9a49','#e37b36'][j%4];
  const [x0,y0]=pos((m?-.04:.11)+rand(n,3)*(m?1.08:.81),-.05+rand(n,5)*.34);
  const gust=.035*Math.sin(13*u+rand(n,8)*6)+.024*Math.sin(t*1.15+n),cross=u*(rand(n,12)>.62?-.25:.43)+(pulse-u)*.36;
  const x=x0+iw*(cross+gust),y=y0+ih*(u*.82+u*u*.25)+Math.sin(20*u+n)*8, s=(4+rand(n,8)*10)*(m?.8:1);
  if(x<-20||x>W+20||y>H+20)continue;
  c.globalAlpha=Math.sin(Math.PI*u)*.92;maple(x,y,s,n+u*6.5+Math.sin(t*1.3+n),.24+.76*Math.abs(Math.cos(u*9+n)),color);c.globalAlpha=1;
 }
 const stream=m?[[.34,.495],[.45,.534],[.56,.555],[.59,.579],[.55,.616],[.42,.642],[.59,.672],[.76,.691],[.92,.704]]:
 [[.58,.553],[.65,.552],[.72,.563],[.76,.583],[.74,.609],[.69,.633],[.77,.669],[.84,.695],[.92,.712],[.98,.755]];
 for(let i=0;i<4;i++){const u=fract(t*.18+i*.245);waterline(stream,u,false,i,1.15,'255,205,122',.14*Math.sin(Math.PI*u));}
}
function winter(){
 const m=portrait;
 const mist=m?[[.04,.52],[.19,.53],[.25,.59],[.43,.66],[.68,.71],[.76,.76],[.90,.78]]:
 [[.42,.48],[.57,.52],[.69,.59],[.83,.62],[.89,.68],[.87,.73],[.73,.81],[.83,.90],[.98,.96]];
 for(let i=0;i<mist.length;i++){const [x,y]=pos(...mist[i]);diffuse(x+Math.sin(t*.36+i)*iw*.008,y+Math.sin(t*.33+i)*3,35+i*8,.13,'192,217,235',.12+(Math.sin(t*.42+i)**2)*.09);}
 for(let i=0;i<(m?66:104);i++){
  const near=i%6===0, u=fract(t*(near?.10+rand(i,9)*.058:.033+rand(i,9)*.048)+rand(i,2)), k=(near?24:8)+rand(i,8)*16;
  const x=W*rand(i,7)+(u-.5)*k+Math.sin(t*(near?.87:.39)+i+u*8)*(near?30:12),y=u*(H+21)-10;
  const r=near?1.6+rand(i,7)*1.47:.4+rand(i,7)*.91, a=Math.sin(u*Math.PI)*(near?.62:.40)*(.39+rand(i,4)*.61);
  if(near&&i%3===0)diffuse(x,y,4.5+rand(i,8)*3,.84,'223,244,255',a*.61);
  else oval(x,y,r,r*(near?.74:.87),'rgba(229,244,255,'+a+')');
 }
}
  ({spring,summer,autumn,winter})[row.key]();
}
w.EvertaleSeasonArt=Object.freeze({get:key=>rows.get(key),keys:Object.freeze([...rows.keys()]),paint});
})(window);
