import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {test} from 'node:test';

const read = path => fs.readFileSync(new URL('../'+path, import.meta.url),'utf8');
const window={};
class Image {
 set src(value){
   assert.ok(fs.statSync(new URL('../'+value,import.meta.url)).size>100,value);
   this.complete=true;this.naturalWidth=840;this.naturalHeight=480;
 }
}
const ctx=vm.createContext({window,document:{},matchMedia:()=>({matches:false}),Image});
vm.runInContext(read('theme-reviewed-page.js'),vm.createContext({window,document:{}}));
vm.runInContext(read('theme-reviewed-banner.js'),ctx);
const {EvertaleReviewedBanner:banner,PageAtmosphere:page}=window;
test('only the 47 reviewed profiles ship on Catalog, Roster, and Optimizer',()=>{
 assert.equal(page.rows.length,47);
 assert.deepEqual(Array.from(banner.keys).sort(),Array.from(page.byKey.keys()).sort());
 for(const key of ['newyear','valentine','stpatrick','easter','independence','halloween','thanksgiving','christmas','diamond','gold']) assert.equal(page.byKey.has(key),false,key);
 for(const name of ['index.html','roster.html','optimizer.html']){
   const html=read(name);
   for(const script of ['theme-reviewed-page.js','theme-reviewed-banner.js','theme-reviewed-live.js']) assert.ok(html.includes(script),name);
   assert.ok(!html.includes('pageReviewHeading'));
 }
});
test('all reviewed banners draw with only local art; both DSi edition assets are included',()=>{
 let count=0;
 const canvas=new Proxy({},{
  set(o,k,v){o[k]=v;return true},
  get(o,k){return o[k]??((...args)=>{
    assert.ok(args.every(n=>typeof n!=='number'||Number.isFinite(n)),k);
    count++;return {addColorStop(){}};
  })},
 });
 const ready=[];
 const view=banner.create({getContext:()=>canvas},key=>ready.push(key));
 for(const key of banner.keys){
  view.select(key);
  for(const t of [0.1,2.7,7.2]){
   const start=count;
   assert.ok(view.paint(t),key);
   assert.ok(count>start,key);
  }
 }
 assert.deepEqual(ready,Array.from(banner.keys));
 assert.equal(banner.get('blackwhitedsi').pair.length,2);
 assert.notEqual(...banner.get('blackwhitedsi').pair);
 view.select('christmas');
 assert.equal(view.paint(2),false);
});
