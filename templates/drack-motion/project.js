// The imported project contains only JSON and embedded local image/audio data.
function validate(p,production=false){
 const assert=(test,msg='Format proyek tidak sesuai.')=>{if(!test)throw Error(msg)};
 const str=(s,max=280)=>typeof s==='string'&&s.length<=max;
 const three=v=>Array.isArray(v)&&v.length===3;
 const embedded=(s,re)=>typeof s==='string'&&re.test(s)&&s.length<25000000;
 assert(p&&(production?p.key==='episode':['btc','hormuz'].includes(p.key))&&str(p.title,80)&&str(p.source,65)&&str(p.date,28));
 assert((production?p.audio==='episode':['btc','hormuz','custom'].includes(p.audio))&&['bitcoin','mark','custom'].includes(p.logo));
 assert(['','coinbase'].includes(p.badge)&&Number.isFinite(p.speed)&&p.speed>=.5&&p.speed<=2);
 if(p.logo==='custom'||p.customLogo)assert(embedded(p.customLogo,/^data:image\/(png|jpeg|webp);base64,/));
 if(p.audio==='custom'||p.customAudio)assert(embedded(p.customAudio,/^data:audio\/(mpeg|mp3|wav|x-wav|mp4|ogg);base64,/));
 for(let arr of [p.notes,p.choices])assert(three(arr)&&arr.every(v=>str(v,64)));
 assert(three(p.comparison)&&p.comparison.every(a=>Array.isArray(a)&&str(a[0],50)&&Number.isFinite(a[1])&&a[1]>=0));
 assert(Array.isArray(p.scenes)&&p.scenes.length===6);
 assert(Math.abs(p.scenes.reduce((n,s)=>n+s.duration,0)-60)<1e-6);
 if(p.bars)checkBars(p.bars);
 for(const s of p.scenes){
  assert((Object.hasOwn(kinds,s.type)||(production&&['flow','calendar','reminders','clock','unlock'].includes(s.type)))&&(production?Number.isFinite(s.duration):Number.isInteger(s.duration))&&s.duration>=2&&s.duration<=30);
  assert(str(s.label,55)&&str(s.title,66)&&str(s.detail,82)&&str(s.caption,550));
  assert(Array.isArray(s.words)&&s.words.length<400&&s.words.every(w=>Array.isArray(w)&&Number.isFinite(w[0])&&Number.isFinite(w[1])&&str(w[2],550)));
  if(['candles','trend'].includes(s.type)){
   assert([s.start,s.end,s.focus,s.field].every(Number.isInteger));
   assert(s.start>=0&&s.start<s.end&&s.end<p.bars?.length&&s.focus>=s.start&&s.focus<=s.end&&s.field>=1&&s.field<=4);
  }
 }
}
function checkBars(bars){
 if(!Array.isArray(bars)||bars.length<3||bars.length>1500)throw Error('Masukkan 3 hingga 1.500 baris data.');
 for(let i=0;i<bars.length;i++){
  const [d,o,h,l,v]=bars[i],time=Date.parse(d);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==d||
    (i&&bars[i-1][0]>=d)||![o,h,l,v].every(x=>Number.isFinite(x)&&x>0)||l>Math.min(v,o)||h<Math.max(v,o)){
   throw Error('Periksa tanggal atau harga pada baris data '+(i+1)+'.');
  }
 }
}
function replaceBars(p,csv){
 const rows=csv.trim().split(/\r?\n/);
 if(/^date,/i.test(rows[0]))rows.shift();
 const bars=rows.map(line=>{
  const [d,...prices]=line.trim().split(',');
  if(prices.length!==4)throw Error('Gunakan lima kolom CSV.');
  return [d,...prices.map(Number)];
 });
 checkBars(bars);
 p.bars=bars;
 const extreme=field=>bars.reduce((a,b,i)=>(field===2?b[field]>bars[a][field]:b[field]<bars[a][field])?i:a,0);
 const last=bars.length-1,low=extreme(3),hi=extreme(2);
 for(const s of p.scenes){
  s.focus=[0,0,hi,low,last][s.field];
  s.start=s.type==='candles'?clamp(s.focus-10,0,Math.max(0,last-22)):0;
  s.end=s.type==='candles'?Math.min(last,s.start+22):last;
  if(['candles','trend','bars'].includes(s.type)){
   s.title='$'+num(bars[s.focus][s.field],2);
   s.label=dateStamp(bars[s.focus][0])+' / '+['','OPEN','HIGH','LOW','CLOSE'][s.field];
   s.detail=s.type==='candles'?'DAILY CANDLES':'DAILY PRICES  /  USD';
  }
 }
 const span=dateStamp(bars[0][0])+' – '+dateStamp(bars[last][0]);
 const change=(bars[last][4]/bars[0][1]-1)*100;
 if(p.scenes[0].type==='coin'){
  p.scenes[0].title=(change<0?'−':'+')+num(Math.abs(change),1)+'%';p.scenes[0].detail=span;
 }
 p.comparison=[[dateStamp(bars[0][0])+' / OPEN',bars[0][1]],[dateStamp(bars[low][0])+' / LOW',bars[low][3]],[dateStamp(bars[last][0])+' / CLOSE',bars[last][4]]];
 p.badge='';p.source='';p.date=bars[last][0];
}
function retime(s){
 const words=s.caption.match(/\S+/g)||[],step=(s.duration-.55)/words.length;
 s.words=words.map((w,j)=>[.25+j*step,.25+(j+1)*step,w]);
}
