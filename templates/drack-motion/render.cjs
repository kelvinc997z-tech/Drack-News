// Offline, frame-accurate renderer. Use only trusted studio source code. Projects are JSON data.
const {createCanvas,loadImage:decode,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('node:fs'), path=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events');
process.chdir(__dirname);
const json=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const DATA={earth:json('assets/earth.json'),bars:json('assets/btc.json'),
 words:{btc:json('assets/btc-words.json'),hormuz:json('assets/hormuz-words.json')}};
const source=['core.js','scene.js','project.js'].map(file=>fs.readFileSync(file,'utf8')).join('\n');
const {images,draw,makeProject,validate}=new Function('DATA',source+'\nreturn {images,draw,makeProject,validate:typeof validate==="function"?validate:null}')(DATA);
const folder='../../brand/logo/';
const out='out/';
fs.mkdirSync(out,{recursive:true});
async function init(){
 for(const w of [500,700])GlobalFonts.registerFromPath(folder+'montserrat-latin-'+w+'-normal.woff2','Montserrat');
 const list={brand:folder+'drack-news-horizontal-dark@2x.png',mark:folder+'drack-news-icon.png',bitcoin:'assets/bitcoin.png',coinbase:'assets/coinbase.png'};
 for(const [key,file] of Object.entries(list))images[key]=await decode(fs.readFileSync(file));
}
async function render(input,stills){
 const p=['btc','hormuz'].includes(input)?makeProject(input):json(input);
 if(validate)validate(p);
 const name=path.parse(input).name.replace(/[^a-z0-9_-]/gi,'_');
 if(p.customLogo)images.custom=await decode(Buffer.from(p.customLogo.split(',')[1],'base64'));
 const canvas=createCanvas(1080,1920);
 const frame=t=>{draw(canvas,p,t);return canvas.toBuffer('image/jpeg',96)};
 if(stills){
  let t=0;
  for(const [i,s] of p.scenes.entries()){
   fs.writeFileSync(out+name+'-'+i+'.jpg',frame(t+s.duration*.54));t+=s.duration;
  }
  return;
 }
 fs.writeFileSync(out+name+'-cover.jpg',frame(name==='btc'?2.85:5.6));
 let audio='assets/'+p.audio+'.mp3';
 if(p.audio==='custom'){
  audio=out+name+'.audio';
  fs.writeFileSync(audio,Buffer.from(p.customAudio.split(',')[1],'base64'));
 }else if(!['btc','hormuz'].includes(p.audio))throw Error('Audio 60 detik diperlukan');
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-vcodec','mjpeg','-framerate','30',
 '-i','pipe:0','-i',audio,'-map','0:v','-map','1:a','-af','apad',
 '-t','60','-c:v','libx264','-pix_fmt','yuv420p','-preset','veryfast','-threads','3',
 '-crf','16','-c:a','aac','-ar','48000','-b:a','160k','-movflags','+faststart',out+'Drack-News-'+name+'.mp4'],
 {stdio:['pipe','inherit','inherit']});
 const done=once(ff,'close');
 for(let n=0;n<1800;n++){
  if(!ff.stdin.write(frame(n/30)))await once(ff.stdin,'drain');
  if(n%300===0)console.log(name,n,'/ 1800');
 }
 ff.stdin.end();
 if((await done)[0])throw Error('FFmpeg failed');
}
(async()=>{
 await init();
 const args=process.argv.slice(2);
 for(const input of args.filter(x=>x!=='--stills'))await render(input,args.includes('--stills'));
})().catch(e=>{console.error(e);process.exitCode=1});
