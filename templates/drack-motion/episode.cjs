// The production path takes pictures from the current storyboard and sound from the mastered episode.
// No fallback to either demonstration's narration, price history, badges or captions.
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const check=(ok,message)=>{if(!ok)throw Error(message)};
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const frames=t=>Math.round(t*30);

function episode(folder,preview=false){
 const base=path.resolve(folder),root=path.join(base,'episode');
 const meta=read(path.join(root,'meta.json'));
 check((meta.format??meta.episode_format)==='Crypto News'&&meta.target_duration_seconds===60&&
  (meta.production_profile??'legacy')==='legacy'&&(meta.fps??30)===30,'Requires a 60-second Drack News episode.');
 check(meta.language==='en'&&meta.voice?.voiceId==='TX3LPaxmHKxFdv7VOQHJ','English Liam narration required.');
 if(meta.experiment_id==='drack-hook-14d'){
  const expected={A:'impact-first',B:'headline-first'}[meta.experiment_variant];
  check(expected&&meta.hook_variant===expected,'Check hook against the assigned A/B variant.');
 }
 const file=path.join(root,'motion.json');
 check(fs.existsSync(file),'Add episode/motion.json from templates/drack-motion before synthesis.');
 const spec=read(file),lines=read(path.join(root,'lines.json'));
 check(nonempty(spec.source)&&nonempty(spec.date)&&nonempty(spec.keyword),'Missing source, date or keyword.');
 const caption=fs.readFileSync(path.join(base,'CAPTION.md'),'utf8').split('# English')[1]?.split('# Indonesia')[0].trim()||'';
 check(caption.split(/\r?\n/)[0].toLowerCase().includes(spec.keyword.trim().toLowerCase())&&caption.includes('@drack.news'),'Caption needs first-line keyword and @drack.news.');
 check(spec.scenes?.length===6&&lines.length>=6,'Six visual beats required. Group lines with the from field.');
 const indices=spec.scenes.map((s,i)=>s.from?lines.findIndex(l=>l.id===s.from):i);
 check(indices[0]===0&&indices.slice(1).every((v,i)=>v>indices[i]),'Scene boundaries must follow the script.');
 check(new Set(spec.scenes.map(s=>s.type)).size>=3&&spec.scenes.at(-1).type==='poll','Vary the visuals and close with a relevant question.');
 const p={key:'episode',audio:'episode',speed:spec.speed??1,logo:'mark',badge:'',source:spec.source,date:spec.date,
  title:meta.title,choices:spec.choices,notes:spec.notes??['','',''],comparison:spec.comparison??[['',0],['',0],['',0]],bars:spec.bars};
 const complete=arr=>Array.isArray(arr)&&arr.length===3&&arr.every(nonempty);
 check(complete(p.choices),'Provide three reply options.');
 const assets=new Map();
 function asset(file){
  check(typeof file==='string'&&/^[a-z0-9][a-z0-9_.-]*\.(png|webp|jpe?g)$/i.test(file),'Use the original episode logo filename.');
  const dir=path.join(base,'public','brand','episode'),location=path.join(dir,file);
  check(fs.realpathSync(location)===location,'Logo must be a file in public/brand/episode.');
  check(fs.statSync(location).size<=6000000,'Optimize the logo before rendering.');
  const key='episode-'+file;
  assets.set(key,location);
  return key;
 }
 let tl;
 if(!preview){
  tl=read(path.join(root,'build','timeline.json'));
  check(tl.fps===30&&tl.frames===1800&&tl.scenes.length===lines.length,'Bad timeline format or duration.');
  let cursor=0;
  for(const [i,row] of tl.scenes.entries()){
   check(row.id===lines[i].id&&frames(row.A)===cursor&&frames(row.B)>cursor&&row.words?.length,'Stale or incomplete narration timeline.');
   cursor=frames(row.B);
  }
  check(cursor===1800,'Narration timeline must end at 60 seconds.');
 }
 p.scenes=spec.scenes.map((s,i)=>{
  check([s.title,s.label,s.detail].every(nonempty),'Missing title, label or description in beat '+(i+1));
  if(s.type==='brief')check(complete(p.notes),'Provide three episode facts.');
  if(s.type==='bars')check(p.comparison.every(row=>nonempty(row[0])),'Provide real comparison labels and data.');
  if(s.type==='map'||s.type==='globe')check(spec.region==='hormuz','The supplied map is specific to Hormuz.');
  const logos=(s.logos||[]).map(asset);
  check(logos.length<=3,'Show at most three marks per scene.');
  if(s.type==='coin')check(logos.length>=1,'Coin scenes require the official project mark.');
  if(s.type==='flow')check(logos.length===2&&s.endpoints?.length===2&&s.endpoints.every(nonempty),'Flow requires two logo files and two labels.');
  const [lo,hi]=[indices[i],indices[i+1]??lines.length];
  const start=tl?frames(tl.scenes[lo].A):300*i,end=tl?frames(tl.scenes[hi-1].B):start+300;
  const words=[];
  if(tl)for(const row of tl.scenes.slice(lo,hi)){
   for(const {w,t0,t1} of row.words){
    check(nonempty(w)&&Number.isFinite(t0)&&Number.isFinite(t1)&&t1>=t0&&t0>=start/30-.1&&t1<=end/30+.1,'Check word timing for '+row.id);
    words.push([t0-start/30,t1-start/30,w]);
   }
  }
  return {type:s.type,title:s.title,label:s.label,detail:s.detail,logos,endpoints:s.endpoints,
   route:s.route===true,start:s.start,end:s.end,focus:s.focus,field:s.field,
   caption:lines.slice(lo,hi).map(l=>l.text).join(' '),duration:(end-start)/30,words};
 });
 const audio=path.join(base,'public/audio/episode_mix.flac');
 if(!preview){
  const seconds=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',audio],{encoding:'utf8',stdio:['ignore','pipe','inherit']}));
  check(seconds>=59.96&&seconds<=61.1,'Unexpected length for the episode master.');
 }
 return {p,assets,audio,out:path.join(base,'out'),metadata:{renderer:'drack-motion',experiment_id:meta.experiment_id,
  experiment_variant:meta.experiment_variant,hook_variant:meta.hook_variant,visuals:p.scenes.map(s=>s.type)}};
}
module.exports=episode;
