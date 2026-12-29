const $=id=>document.getElementById(id),screenEl=$('screen'),track=$('track');
const stamp=t=>(t>=60?'01:00':'00:'+String(Math.floor(t)).padStart(2,'0'));
const pad=i=>String(i+1).padStart(2,'0');
const node=(tag,content='',cls='')=>{const e=document.createElement(tag);if(content)e.textContent=content;if(cls)e.className=cls;return e};
const icons=(id,name)=>$(id).querySelector('use').setAttribute('href','#'+name);
let p,time=0,current=-1,edit='scene',playing=false,recording=false,change=false,initial=true,ui={},timer,raf,ctx,source;
const dirty=new Set();
const starters=new Map();
function toast(str){
 $('toast').textContent=str;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,4200);
}
function warn(err){toast(err.message||String(err))}
function saveBlob(blob,file){
 const a=node('a');a.href=URL.createObjectURL(blob);a.download=file;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function userFile(file,limit){
 if(!file||file.size>limit*1024*1024)throw Error('Pilih berkas di bawah '+limit+' MB.');
 return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)});
}
const slug=()=>p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'drack-news';
function list(){
 $('list').replaceChildren();$('segments').replaceChildren();
 let start=0;
 p.scenes.forEach((s,i)=>{
  const at=start,b=node('button'),thumb=node('canvas'),label=node('div');
  thumb.width=144;thumb.height=256;
  b.append(node('span',pad(i)),thumb,label);
  label.append(node('b',s.title),node('time',stamp(at)+'  ·  '+s.duration+' dtk'));
  b.onclick=()=>{setTab('scene');seek(at+Math.min(s.duration*.55,3.45))};
  $('list').append(b);const seg=node('span',pad(i)+'   '+kinds[s.type]);seg.style.flex=s.duration+' 1 0';$('segments').append(seg);
  draw(thumb,p,at+s.duration*.57);
  start+=s.duration;
 });
 highlight();
}
function highlight(){
 for(const id of ['list','segments']){
  [...$(id).children].forEach((e,i)=>{e.classList.toggle('on',i===current);if(id==='list')e.setAttribute('aria-pressed',String(i===current))});
 }
}
function hint(){
 const type=p.scenes[current].type;
 const msg={candles:'Geser di grafik untuk melihat harga penutupan.',trend:'Geser di grafik untuk melihat harga penutupan.',
  poll:ui.vote==null?'Klik A, B, atau C untuk mencoba pilihan.':'Pilihan '+('ABC'[ui.vote])+' hanya terlihat di pratinjau.',
  coin:'Seret koin untuk memutarnya.',globe:'Seret globe untuk menelusuri wilayah.',map:'Klik peta untuk menjeda gerakan.'};
 $('hint').textContent=msg[type]||'Klik video untuk memutar atau menjeda.';
}
function paint(){
 const {i}=locate(p,time);
 if(i!==current){current=i;ui={};highlight();if(edit==='scene')form();hint()}
 $('screen').setAttribute('aria-label',p.scenes[i].title);
 draw(screenEl,p,time,recording?{}:ui);
 $('seek').value=time;$('now').textContent=stamp(time);$('cursor').style.left=(time/60*100)+'%';
 if(recording)$('progress').value=time;
}
function stop(){
 playing=false;track.pause();cancelAnimationFrame(raf);icons('toggle','play');$('toggle').setAttribute('aria-label','Putar');
}
function seek(t){
 if(recording)return;stop();initial=false;time=clamp(t,0,60);ui={};track.currentTime=time;paint();hint();
}
function tick(){
 if(!playing)return;
 time=Math.min(60,track.currentTime);paint();
 if(time>=60||track.ended){stop();if(recording)finishRecord();return}
 raf=requestAnimationFrame(tick);
}
async function play(){
 if(playing){stop();return}
 if(initial||time>=59.98)time=0;
 initial=false;ui={};
 if(ctx?.state==='suspended')await ctx.resume();
 track.currentTime=time;
 await track.play();playing=true;icons('toggle','pause');$('toggle').setAttribute('aria-label','Jeda');tick();
}
function setTab(next){
 edit=next;$('editScene').classList.toggle('on',next==='scene');$('editNews').classList.toggle('on',next==='news');form();
}
function update(refresh=false){
 change=true;dirty.add(p.key);stop();paint();hint();$('project').textContent=p.title;
 if(refresh)list();
 else if(current>=0){
  const b=$('list').children[current];b.querySelector('b').textContent=p.scenes[current].title;
  draw(b.querySelector('canvas'),p,locate(p,time).start+p.scenes[current].duration*.5);
 }
}
function field(parent,label,value,onchange,opts={}){
 const l=node('label',label),f=node(opts.type==='textarea'?'textarea':opts.choices?'select':'input');
 if(opts.choices){
  Object.entries(opts.choices).forEach(([key,v])=>{const opt=node('option',v);opt.value=key;f.append(opt)});
 }else if(opts.type!=='textarea')f.type=opts.type||'text';
 for(let k of ['maxLength','step','min','max','accept'])if(opts[k]!=null)f[k]=opts[k];
 if(opts.type!=='file')f.value=value;
 f.addEventListener('focus',stop);
 const delayed=opts.choices||['file','number'].includes(opts.type);
 f.addEventListener(delayed?'change':'input',async()=>{
  try{if(opts.type==='file'&&!f.files.length)return;await onchange(opts.type==='file'?f.files[0]:f.value);update(opts.all)}
  catch(e){warn(e);form()}
 });
 l.append(f);parent.append(l);return f;
}
function form(){
 const root=$('form');root.replaceChildren();if(current<0)return;
 const s=p.scenes[current],group=()=>{const g=node('div','','group');root.append(g);return g};
 if(edit==='scene'){
  const types=Object.assign({},kinds);
  if(!p.bars){delete types.candles;delete types.trend}
  field(root,'Animasi '+pad(current),s.type,v=>{s.type=v;ui={};form()},{choices:types,all:true});
  for(const [label,k,maxLength] of [['Label atas','label',36],['Judul utama','title',44],['Keterangan visual','detail',54]]){
   field(root,label,s[k],v=>s[k]=v,{maxLength});
  }
  if(['poll','brief'].includes(s.type)){
   const data=s.type==='poll'?p.choices:p.notes,g=group();
   data.forEach((v,j)=>field(g,(s.type==='poll'?'Pilihan ':'Fakta ')+('ABC'[j]),v,w=>data[j]=w,{maxLength:32,all:true}));
   if(s.type==='poll')g.append(node('small','Simulasi ini tidak mengumpulkan suara. Di Reels, penonton dapat menjawab lewat komentar.'));
  }
  if(s.type==='map')field(root,'Lapisan peta',(s.route??(current===4))?'yes':'no',v=>s.route=v==='yes',{choices:{no:'Wilayah',yes:'Ilustrasi rute kapal'}});
  if(s.type==='bars'){
   const g=group();
   p.comparison.forEach(([name,x],j)=>{
    field(g,'Label '+(j+1),name,v=>p.comparison[j][0]=v,{maxLength:27});
    field(g,'Nilai USD',x,v=>{if(!Number.isFinite(+v)||+v<0)throw Error('Nilai tidak valid.');p.comparison[j][1]=+v},{type:'number',min:0,step:.01});
   });
  }
  if(['candles','trend'].includes(s.type)){
   const g=group();
   field(g,'Penanda',s.field,v=>s.field=+v,{choices:{1:'Pembukaan',2:'Tertinggi',3:'Terendah',4:'Penutupan'}});
   field(g,'Tanggal fokus',s.focus,v=>s.focus=+v,{choices:Object.fromEntries(p.bars.slice(s.start,s.end+1).map((r,i)=>[i+s.start,r[0]]))});
   g.append(node('small','Data harga dapat diganti lewat tab Berita. Sesuaikan judul dengan penanda.'));
  }
  const g=group();field(g,'Takarir',s.caption,v=>{s.caption=v;retime(s);p.editedText=true},{type:'textarea',maxLength:450});
  g.append(node('small','Teks yang diedit dibagi rata sesuai durasi adegan. Ganti narasi melalui tab Berita bila isi berubah.'));
 }else{
  for(const [label,k,maxLength] of [['Nama proyek','title',44],['Tanggal / edisi','date',24],['Sumber','source',46]]){
   field(root,label,p[k],v=>{p[k]=v;if(k==='source')p.badge=''}, {maxLength,all:true});
  }
  const g=group();
  const rate=node('small','Gerak visual '+p.speed.toFixed(1)+'×');
  field(g,'Kecepatan animasi',p.speed,v=>{p.speed=+v;rate.textContent='Gerak visual '+p.speed.toFixed(1)+'×'},{type:'range',min:.8,max:1.5,step:.1,all:true});
  g.append(rate);
  field(g,'Logo koin (PNG, JPG, WebP)','',async file=>{
   const val=await userFile(file,3);if(!/^data:image\/(png|jpeg|webp);base64,/.test(val))throw Error('Pilih gambar PNG, JPG atau WebP.');
   await loadImage('custom',val);p.logo='custom';p.customLogo=val;
  },{type:'file',accept:'image/png,image/jpeg,image/webp',all:true});
  field(g,'Audio pengganti · 60 detik','',async file=>{
   const val=await userFile(file,16);if(!/^data:audio\/(mpeg|mp3|wav|x-wav|mp4|ogg);base64,/.test(val))throw Error('Gunakan audio MP3, WAV, M4A atau OGG.');
   const probe=new Audio();await new Promise((yes,no)=>{probe.onloadedmetadata=yes;probe.onerror=()=>no(Error('Audio tidak terbaca.'));probe.src=val});
   if(Math.abs(probe.duration-60)>.12||!Number.isFinite(probe.duration))throw Error('Audio harus berdurasi 60 detik.');
   p.audio='custom';p.customAudio=val;syncAudio();
  },{type:'file',accept:'audio/*'});
  if(p.bars){
   const h=group();
   field(h,'Harga harian · CSV','',async f=>{
    if(f.size>524288)throw Error('Ukuran CSV melebihi 512 KB.');
    replaceBars(p,await f.text());p.editedText=true;form();
    toast('Harga diperbarui. Periksa judul, sumber, narasi, dan tanggal.');
   },{type:'file',accept:'.csv',all:true});
   h.append(node('small','Kolom date,open,high,low,close dalam USD. Gunakan YYYY-MM-DD, urut dari tanggal paling awal.'));
   const sample=node('button','Unduh contoh CSV');sample.onclick=()=>saveBlob(new Blob(['date,open,high,low,close\n'+p.bars.map(a=>a.join(',')).join('\n')]),'data-harga.csv');h.append(sample);
  }
  const reset=node('button','Pulihkan contoh asli');reset.onclick=()=>{if(confirm('Buang perubahan pada contoh ini?')){dirty.delete(p.key);load(makeProject(p.key))}};root.append(reset);
 }
}
async function waveform(src){
 const wave=$('wave'),g=wave.getContext('2d'),ac=new OfflineAudioContext(1,480000,8000);
 const bytes=Uint8Array.from(atob(src.split(',')[1]),ch=>ch.charCodeAt(0));
 const audio=await ac.decodeAudioData(bytes.buffer);if(track.src!==src)return;
 const data=audio.getChannelData(0),n=Math.floor(data.length/370);
 g.clearRect(0,0,wave.width,wave.height);g.fillStyle='#75a7ad';
 for(let j=0;j<370;j++){
  let peak=0;for(let i=j*n;i<(j+1)*n;i++)peak=Math.max(peak,Math.abs(data[i]));
  let a=clamp(peak*35,1,18);g.fillRect(j*4,19-a,2,2*a);
 }
}
function syncAudio(){
 const src=p.audio==='custom'?p.customAudio:DATA.audio[p.audio];
 track.src=src;$('trackname').textContent=p.audio==='custom'?'Audio sendiri':'Liam  ·  ElevenLabs';
 waveform(src).catch(()=>{});
}
function load(project){
 stop();p=project;validate(p);starters.set(p.key,p);change=dirty.has(p.key);
 current=-1;time=p.key==='btc'?2.85:5.6;initial=true;ui={};
 syncAudio();$('project').textContent=p.title;
 for(let b of $('examples').children){b.classList.toggle('on',b.dataset.key===p.key);b.setAttribute('aria-pressed',String(b.dataset.key===p.key))}
 list();paint();form();hint();
}
function pointer(e){
 const r=screenEl.getBoundingClientRect();
 return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
}
let drag=null;
screenEl.onpointerdown=e=>{
 if(recording)return;
 const [x,y]=pointer(e),{s}=locate(p,time);
 if(s.type==='poll'&&x>=82&&x<=932&&y>=687&&y<1149&&(y-687)%165<=132){
  stop();ui.vote=Math.floor((y-687)/165);paint();hint();return;
 }
 if(['candles','trend'].includes(s.type)&&y>=660&&y<=1190){stop();ui.hover=x;paint();return}
 if(['coin','globe'].includes(s.type)&&y>=660&&y<=1190){
  drag={x,start:time,was:playing};screenEl.setPointerCapture(e.pointerId);stop();return;
 }
 play().catch(warn);
};
screenEl.onpointermove=e=>{
 if(recording)return;
 const [x,y]=pointer(e),{s,start}=locate(p,time);
 if(drag){
  time=clamp(drag.start+(x-drag.x)/135,start+.27,start+s.duration-.26);initial=false;paint();
 }else if(['candles','trend'].includes(s.type)){
  ui.hover=y>=660&&y<=1190&&x>=125&&x<=953?x:null;paint();
 }
};
screenEl.onpointerup=e=>{
 if(!drag)return;
 const prev=drag;drag=null;
 if(Math.abs(pointer(e)[0]-prev.x)<8&&!prev.was)play().catch(warn);
};
screenEl.onpointercancel=()=>drag=null;
screenEl.onpointerleave=()=>{if(!recording&&ui.hover!=null){ui.hover=null;paint()}};
$('seek').oninput=e=>seek(+e.target.value);
$('toggle').onclick=()=>play().catch(warn);$('reset').onclick=()=>seek(0);
$('sound').onclick=()=>{track.muted=!track.muted;icons('sound',track.muted?'silent':'volume')};
$('full').onclick=()=>document.body.classList.toggle('focus');
$('editScene').onclick=()=>setTab('scene');$('editNews').onclick=()=>setTab('news');
for(let b of $('examples').children)b.onclick=()=>{
 if(p.key===b.dataset.key)return;
 const next=starters.get(b.dataset.key)||makeProject(b.dataset.key);
 if(next.customLogo)loadImage('custom',next.customLogo).then(()=>load(next)).catch(warn);else load(next);
};
$('open').onclick=()=>$('import').click();
$('import').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  if(f.size>28000000)throw Error('Berkas terlalu besar.');
  const next=JSON.parse(await f.text());validate(next);
  if(dirty.has(next.key)&&!confirm('Ganti draf yang belum disimpan?'))return;
  if(next.customLogo)await loadImage('custom',next.customLogo);
  dirty.delete(next.key);load(next);
 }catch(e){warn(e)}finally{$('import').value=''}
};
$('store').onclick=()=>{
 try{validate(p);saveBlob(new Blob([JSON.stringify(p)],{type:'application/json'}),slug()+'.json');change=false;dirty.delete(p.key);toast('Proyek diunduh. Buka kembali melalui ikon folder.')}catch(e){warn(e)}
};
document.addEventListener('keydown',e=>{
 if(recording||$('dialog').open||/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName))return;
 if(e.code==='Space'){e.preventDefault();play().catch(warn)}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seek(time+(e.key==='ArrowRight'?1:-1))}
 if(e.key==='Escape')document.body.classList.remove('focus');
});
