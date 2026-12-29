// Exercise the actual standalone bundle without opening a browser or using a network.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {createCanvas,Image}=require('@napi-rs/canvas');
const page=fs.readFileSync('out/Drack-News-Studio.html','utf8');
const scripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,1);
const markup=page.slice(0,scripts[0].index),ids={};
function elem(tagName='div'){
 const el=tagName==='canvas'?createCanvas(1,1):{};
 return Object.assign(el,{tagName,style:{},dataset:{},children:[],classList:{toggle(){}},
  append(...list){this.children.push(...list)},replaceChildren(...list){this.children=[...list]},
  querySelector(tag){return this.children.find(e=>e.tagName===tag)||this.children.map(e=>e.querySelector(tag)).find(Boolean)||(tag==='use'?elem('icon'):null)},
  addEventListener(k,v){this[k]=v},setAttribute(k,v){this[k]=v},pause(){},play:async()=>{},
  getBoundingClientRect(){return {left:0,top:0,width:1080,height:1920}},
  showModal(){this.open=true},close(){this.open=false}});
}
for(const [,tag,key] of markup.matchAll(/<(\w+)[^>]*\sid="([^"]+)"/g)){
 assert(!ids[key]);ids[key]=elem(tag);
}
ids.screen.width=1080;ids.screen.height=1920;
for(const key of ['btc','hormuz']){let btn=elem('button');btn.dataset.key=key;ids.examples.append(btn)}
const document={getElementById:k=>{assert(ids[k],k);return ids[k]},createElement:elem,fonts:{load:async()=>{}},addEventListener(){},body:elem()};
const context=vm.createContext({Image,document,console,structuredClone,setTimeout,clearTimeout,cancelAnimationFrame(){},requestAnimationFrame(){},window:{},Blob});
const run=s=>vm.runInContext(s,context);
const digest=()=>require('node:crypto').createHash('sha256').update(ids.screen.toBuffer('image/png')).digest('hex');
(async()=>{
 run(scripts[0][1]);
 await context.window.ready;
 assert.equal(ids.list.children.length,6);
 assert.equal(ids.project.textContent,'Bitcoin Recap 2026');
 const init=digest();run('seek(4.75)');assert.notEqual(digest(),init);
 run('seek(2.85)');assert.equal(digest(),init);
 ids.list.children[1].onclick();assert.equal(run('current'),1);
 const before=digest();
 ids.screen.onpointermove({clientX:380,clientY:880});assert.notEqual(digest(),before);
 ids.screen.onpointerleave();assert.equal(digest(),before);
 ids.list.children[5].onclick();
 const poll=digest();ids.screen.onpointerdown({clientX:422,clientY:913});assert.equal(run('ui.vote'),1);
 assert.notEqual(digest(),poll);run('draw(screenEl,p,time,{})');assert.equal(digest(),poll);
 ids.examples.children[1].onclick();assert.equal(run('p.key'),'hormuz');
 for(const b of ids.list.children)b.onclick();
 ids.editNews.onclick();assert.equal(run('edit'),'news');
 const f=ids.form.children[0].children[0];f.value='New topic';await f.input();
 assert.equal(ids.project.textContent,'New topic');
 ids.examples.children[0].onclick();ids.examples.children[1].onclick();assert.equal(ids.project.textContent,'New topic');
 ids.export.onclick();assert(ids.dialog.open);ids.dismiss.onclick();
 assert.throws(()=>run('validate({})'));assert.throws(()=>run('replaceBars(p,"invalid CSV")'));
 run('const data=makeProject("btc");replaceBars(data,"date,open,high,low,close\\n2026-03-01,100,110,91,99\\n2026-03-02,99,105,90,95\\n2026-03-03,95,108,92,107");validate(data)');
 assert.equal(run('data.scenes[0].title'),'+7.0%');
 for(const key of ['btc','hormuz']){
  run('load(makeProject("'+key+'"))');
  for(let i=0;i<6;i++) {
   ids.list.children[i].onclick();run('validate(JSON.parse(JSON.stringify(p)))');
   assert.equal(run('current'),i);
  }
 }
 console.log('OK — embedded script, two projects, navigation, canvas timing, price hover, local poll, edit, CSV, JSON and export dialog.');
})().catch(e=>{console.error(e.message,e.stack?.split('\n').filter(l=>l.length<300).slice(0,6));process.exitCode=1});
