// Local, real-time browser capture. Use render.cjs for a guaranteed 1800-frame H.264 master.
const formats=['video/mp4;codecs=avc1.42E02A,mp4a.40.2','video/mp4;codecs=avc1.4D402A,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus'];
const codec=window.MediaRecorder&&screenEl.captureStream&&formats.find(fmt=>MediaRecorder.isTypeSupported(fmt));
const ext=codec?.includes('mp4')?'mp4':'webm';
let recorder,destination,stream,aborted,mutedBefore,watchdog;
$('export').onclick=()=>{
 stop();const available=!!codec;
 $('record').textContent=available?'Rekam '+ext.toUpperCase():'Rekaman tidak tersedia';
 $('record').disabled=!available||!p.source.trim()||p.scenes.some(s=>!s.title.trim());
 let msg=available?'Biarkan tab ini aktif selama 60 detik. Rekaman menyertakan narasi dan takarir. Pilihan penonton hanya aktif di pratinjau.':'Gunakan renderer lokal untuk ekspor MP4. Browser ini tetap dapat menyimpan sampul dan proyek.';
 if(p.editedText||change)msg+=' Periksa kesesuaian narasi dengan naskah dan sumber yang diedit sebelum ekspor.';
 if(!p.source.trim()||p.scenes.some(s=>!s.title.trim()))msg='Lengkapi judul dan sumber di tab pengaturan sebelum ekspor.';
 $('notice').textContent=msg;
 $('dialog').showModal();
};
$('cover').onclick=()=>{
 const tmp=node('canvas');tmp.width=W;tmp.height=H;draw(tmp,p,time);
 tmp.toBlob(blob=>{if(blob)saveBlob(blob,slug()+'-cover.jpg')},'image/jpeg',.96);
};
function finished(){
 clearTimeout(watchdog);
 if(stream)stream.getVideoTracks().forEach(v=>v.stop());
 track.muted=mutedBefore;recording=false;stop();$('dialog').close();
 $('progress').hidden=true;$('dismiss').textContent='Tutup';$('cover').hidden=$('record').hidden=false;
 recorder=null;paint();
}
function finishRecord(cancel=false){
 if(!recording)return;
 aborted=cancel;
 stop();
 if(recorder?.state==='recording')recorder.stop();else finished();
}
$('record').onclick=async()=>{
 if(recording||!codec)return;
 try{
  validate(p);stop();mutedBefore=track.muted;track.muted=false;
  if(!ctx){
   ctx=new AudioContext();source=ctx.createMediaElementSource(track);
   destination=ctx.createMediaStreamDestination();source.connect(destination);source.connect(ctx.destination);
  }
  await ctx.resume();seek(0);
  stream=screenEl.captureStream(30);
  stream.addTrack(destination.stream.getAudioTracks()[0]);
  recorder=new MediaRecorder(stream,{mimeType:codec,videoBitsPerSecond:10000000,audioBitsPerSecond:160000});
  const chunks=[];aborted=false;
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  recorder.onerror=()=>{aborted=true;toast('Rekaman gagal. Simpan proyek untuk renderer lokal.')};
  recorder.onstop=()=>{
   if(!aborted&&chunks.length&&time>=59.8)saveBlob(new Blob(chunks,{type:codec}),slug()+'.'+ext);
   else toast('Rekaman dihentikan. Video parsial tidak disimpan.');
   finished();
  };
  recording=true;$('notice').textContent='Merekam Reel dengan audio. Pertahankan tab ini di depan.';
  $('progress').hidden=false;$('dismiss').textContent='Batalkan';$('cover').hidden=$('record').hidden=true;
  recorder.start(1000);watchdog=setTimeout(()=>finishRecord(true),69000);await play();
 }catch(e){if(recording)finishRecord(true);else finished();warn(e)}
};
$('dismiss').onclick=()=>recording?finishRecord(true):$('dialog').close();
$('dialog').oncancel=e=>{if(recording){e.preventDefault();finishRecord(true)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&recording)finishRecord(true)});
window.ready=Promise.all([...Object.entries(DATA.images).map(([k,v])=>loadImage(k,v)),document.fonts.load('700 51px Montserrat'),document.fonts.load('500 28px Montserrat')]).then(()=>{
 $('brand').src=DATA.images.brand;
 load(makeProject('btc'));
}).catch(e=>{warn(e);throw e});
