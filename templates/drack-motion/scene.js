const earthPoints=DATA.earth.dots.map(([x,y])=>[Math.cos(y*rad)*Math.cos(x*rad),Math.cos(y*rad)*Math.sin(x*rad),Math.sin(y*rad)]);
function globe(t){
 const k=smooth(t/5.2), angle=mix(2,56.4,k)*rad,tilt=mix(4,26.5,k)*rad,r=248+34*k;
 const sa=Math.sin(angle),ca=Math.cos(angle),sb=Math.sin(tilt),cb=Math.cos(tilt);
 c.save();c.translate(513,922);glow(0,0,r*1.61,'#20F1AB77');
 oval(0,0,r,r,gradient(-250,-280,180,272,'#286A66','#102D32','#06141B'),'#95FADF',3);
 function point(x,y,z){
  const a=x*ca+y*sa;
  return [(y*ca-x*sa)*r,(a*sb-z*cb)*r,a*cb+z*sb];
 }
 c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();
 for(let j=-6;j<=6;j++){
  let a=j*PI/12;
  oval(0,-Math.sin(a)*r*cb,r*Math.cos(a),r*Math.cos(a)*sb,null,'#93ECD12E',1.7);
 }
 for(let j=0;j<12;j++){
  let a=j*PI/12-angle;
  c.save();c.transform(Math.sin(a),Math.cos(a)*sb,0,cb,0,0);oval(0,0,r,r,null,'#93ECD12D',1.7);c.restore()
 }
 c.fillStyle=mint;
 for(let v of earthPoints){
  const [x,y,z]=point(...v);if(z<=0)continue;
  c.globalAlpha=.3+.67*z;c.fillRect(x-3,y-3,6*z+1,6*z+1);
 }
 c.globalAlpha=1;c.restore();
 const u=56.4*rad,v=26.5*rad;
 const [x,y]=point(Math.cos(v)*Math.cos(u),Math.cos(v)*Math.sin(u),Math.sin(v));
 pulse(x,y,t*.82,amber,96);glow(x,y,45,'#FFA432BA');
 c.save();c.globalAlpha=ease((t-1.8)/.7);
 stroke([[x,y],[x-49,y-69],[x-135,y-69]],amber,3);
 box(x-272,y-125,235,56,amber,4);text('HORMUZ',x-154,y-95,32,'#14201A',215,'center');
 c.restore();c.restore();
}
function region(t,route){
 const k=1+smooth(t/9)*.15;
 const xy=([lon,lat])=>[506+(lon-56.3)*85*k,911-(lat-26.35)*94*k];
 c.save();c.beginPath();c.roundRect(78,655,862,539,18);c.clip();
 box(70,650,878,551,gradient(120,650,870,1185,'#0A313B','#0B222C'));
 for(let list of DATA.earth.land)stroke(list.map(xy),'#A0EBC1',2,'#286254');
 for(let x=-6;x<7;x++){
  const [a,b]=xy([56+x,26+x]);
  stroke([[a,655],[a,1194]],'#DBFFE324',1.5);stroke([[78,b],[940,b]],'#DBFFE324',1.5);
 }
 const routePoints=[[50,26.6],[53.25,26.12],[55,26.39],[56.45,26.65],[56.98,26.11],[57.42,25.34],[58.53,24.8],[61,24.29],[63,24]].map(xy);
 if(route){
  c.setLineDash([13,12]); c.lineDashOffset=-32*t;
  stroke(routePoints,amber,4); c.setLineDash([]);
  for(let i=0;i<3;i++){
   const a=(t*.75+i*2.66)%8,j=Math.floor(a),q=a-j;
   const [x,y]=routePoints[j].map((v,k)=>mix(v,routePoints[j+1][k],q));
   oval(x,y,7,7,amber);glow(x,y,34,'#FFB85D88');
  }
 }
 const [x,y]=xy([56.44,26.57]);pulse(x,y,t*.8,amber,82);
 text('IRAN',438,721,37,white,250,'center');text('UAE',375,1124,31,white,130,'center');
 text('OMAN',502,1156,22,white,85,'center');
 stroke([[x,y],[x+66,y-76],[x+112,y-76]],white,2);
 text('Strait of Hormuz',x+70,y-109,31,white,285);
 text('Gulf of Oman',795,1050,24,'#C4DFDF',230,'center',false);
 c.restore();box(78,655,862,539,null,18,'#95D5B96A',2);
}
function vessel(t){
 // Isometric tanker, animated wake and changing bearing. Illustrative only.
 const bearing=-.21+.09*Math.sin(t*.53),sn=Math.sin(bearing),cs=Math.cos(bearing);
 c.save();c.translate(465+92*smooth(t/8),940+Math.sin(t*2.1)*6);
 const pt=([x,y,z])=>[cs*x-sn*y,(sn*x+cs*y)*.56-z];
 function face(v,color,line='#D0F5E833'){stroke(v.map(pt),line,1.5,color)}
 for(let j=0;j<38;j++){
  const x=((j*167-t*90+2100)%1260)-630,y=(j*217)%700-350;
  stroke([[x,y,0],[x+42+25*Math.sin(j),y,0]].map(pt),'#8EDACD45',3);
 }
 for(let i=-1;i<=1;i+=2) for(let j=0;j<21;j++){
  const a=(t*1.42+j*.238)%4.9, x=315-211*a,y=i*(74+17*a+Math.sin(j*8)*14);
  stroke([[x,y,0],[x-41,y+i*7,0]].map(pt),'#9EF8E099',3);
 }
 const hull=[[-350,-68,62],[270,-68,62],[368,-19,62],[378,0,62],[368,19,62],[270,68,62],[-350,68,62]];
 const low=([x,y])=>[x*.938,y*.9,0];
 for(let i=2;i<6;i++){
  let a=hull[i],b=hull[i+1];
  face([a,b,low(b),low(a)],i===5?'#264744':'#41615F');
  stroke([low(a),low(b)].map(pt),red,9);
 }
 face(hull,'#95B7AB');
 function block(x,y,z,w,d,h,color){
  const a=[x,y,z+h],b=[x+w,y,z+h],e=[x+w,y+d,z+h],f=[x,y+d,z+h];
  face([b,e,[x+w,y+d,z],[x+w,y,z]],'#547772');
  face([e,f,[x,y+d,z],[x+w,y+d,z]],'#416362');
  face([a,b,e,f],color);
 }
 for(let i=0;i<6;i++)for(let j=0;j<2;j++)block(-195+i*78,-53+j*59,62,66,44,12,'#426F63');
 for(let j=-1;j<2;j++)stroke([[-216,j*8,82],[281,j*8,82]].map(pt),amber,5);
 block(-311,-49,62,86,98,80,white);block(-326,-62,142,115,124,22,white);block(-301,-19,164,18,31,54,red);
 for(let i=0;i<6;i++)block(-316+i*17,62,149,9,3,9,mint);
 stroke([[-237,0,164],[-237,0,255]].map(pt),white,4);
 stroke([[-257,0,233],[-217,0,233]].map(pt),white,4);
 const [x,y]=pt([-237,0,255]);oval(x,y,5,5,amber);glow(x,y,22,'#FFB85DA0');
 c.restore();text('ILLUSTRATION',505,1152,25,grey,410,'center',false,true);
}
function options(p,t,poll,selected){
 (poll?p.choices:p.notes).forEach((name,j)=>{
  const y=687+j*165,selectedNow=poll&&selected===j;
  const a=ease((t-.22*j)/.55);
  c.save();c.translate(74*(1-a),0);c.globalAlpha=a;
  box(82,y,850,132,selectedNow?mint:'#102B2B',17,selectedNow?mint:'#37605A',2);
  text(poll?'ABC'[j]:'0'+(j+1),126,y+67,44,selectedNow?'#0A261D':mint,80);
  box(213,y+32,2,68,selectedNow?'#275242':'#355950');
  text(name,253,y+68,45,selectedNow?'#0C231B':white,626);
  c.restore();
 });
}
function captions(s,t){
 const words=s.words;
 if(!words.length)return;
 let k=words.findIndex(w=>t<w[1]+.07);if(k===-1)k=words.length-1;
 let start=0,i=0;type(47);
 // Measure final typography and break only at word boundaries.
 while(i<words.length){
  start=i;let w=0;
  while(i<words.length&&i-start<6){
   const size=c.measureText(words[i][2]).width;
   if(i>start&&(w+size>1510||words[i][0]-words[i-1][1]>.48))break;
   w+=size+14;i++;if(/[.?!]$/.test(words[i-1][2]))break;
  }
  if(i>k)break;
 }
 let chunk=words.slice(start,i);
 if(t<chunk[0][0]-.09||t>chunk.at(-1)[1]+.42)return;
 const len=row=>c.measureText(row.map(w=>w[2]).join(' ')).width;
 let br=chunk.length;
 if(len(chunk)>862)for(let j=1,best=Infinity;j<chunk.length;j++){
  const w=Math.max(len(chunk.slice(0,j)),len(chunk.slice(j)));
  if(w<best){br=j;best=w}
 }
 const rows=[chunk.slice(0,br),chunk.slice(br)].filter(row=>row.length);
 rows.forEach((row,j)=>{
  c.save();type(47);
  const scale=Math.min(1,852/len(row));c.translate(511,1383+(j-(rows.length-1)/2)*60);c.scale(scale,scale);
  let x=-len(row)/2;
  for(let word of row){
   text(word[2],x,0,47,word===words[k]?mint:white,2200);x+=c.measureText(word[2]+' ').width;
  }
  c.restore();
 });
}

function transfer(s,t){
 const a=smooth((t-.5)/Math.min(4,s.duration*.46));
 const x=271+470*a,y=937-156*Math.sin(PI*a);
 const track=Array.from({length:81},(_,j)=>[271+470*j/80,937-156*Math.sin(PI*j/80)]);
 stroke(track,'#3A6568',6);
 stroke(track.slice(0,1+Math.ceil(80*a)),mint,6);
 for(let i=0;i<2;i++){
  const cx=i?741:271,k=i?a:1-a;
  glow(cx,937,175,'#47DF7D5F');
  oval(cx,937,118,118,'#0D2324',k>.5?mint:'#436668',4);
  oval(cx,937,136,136,null,amber,3,0,t+i*PI,t+i*PI+2.2);
  photo(s.logos[i],cx-78,859,156,156);
  text(s.endpoints[i],cx,1140,38,white,362,'center');
 }
 if(a>0&&a<1){glow(x,y,61,'#7BFA9CBB');oval(x,y,13,13,white,mint,3)}
 if(a===1)pulse(844,852,t,mint,43);
}
function draw(canvas,p,time,interaction={}){
 c=canvas.getContext('2d',{alpha:false});c.save();c.scale(canvas.width/W,canvas.height/H);
 c.lineJoin='round';c.lineCap='round';
 const {s,i,t}=locate(p,time),a=ease(t/.55),motion=t*p.speed;
 const hot=s.type==='coin',isChart=['candles','trend'].includes(s.type);
 background(time*p.speed,hot);
 const main=s.title.match(/^([−$+]?)([\d,]+(?:\.\d+)?)(%?)$/);
 const ink=hot?amber:s.type==='trend'?red:mint;
 photo('brand',64,219,285,82);
 if(p.key==='episode')s.logos.forEach((logo,j)=>photo(logo,378+79*j,226,66,66));
 text(p.date,946,255,32,grey,p.key==='episode'?314:484,'right',true,true);
 box(79,308,866,2,'#BCD8D035');
 c.save();c.globalAlpha=(i===0 ? .88 : .25)+a*(i===0 ? .12 : .75);c.translate(0,(1-a)*19);
 box(82,373,8,45,ink,3);text(s.label,112,399,41,white,819);
 let head=s.title;
 type(85);const pieces=head.split(' ');let split=0;
 if(!main&&c.measureText(head).width>865){
  let score=Infinity;
  for(let j=1;j<pieces.length;j++){
   const w=Math.max(c.measureText(pieces.slice(0,j).join(' ')).width,c.measureText(pieces.slice(j).join(' ')).width);
   if(w<score){split=j;score=w}
  }
 }
 if(split){
  text(pieces.slice(0,split).join(' '),73,498,85,white,862);text(pieces.slice(split).join(' '),73,585,85,ink,862);
 }else text(head,69,536,main?161:99,main?ink:white,873);
 c.restore();
 c.save();c.translate(0,(1-a)*50);c.globalAlpha=.90+.10*a;
 if(hot)coin(s.logos?.length?{logo:s.logos[0]}:p,motion);
 if(s.type==='flow')transfer(s,motion);
 if(['calendar','reminders','clock','unlock'].includes(s.type))taxScene(s,t);
 if(isChart)chart(p,s,motion,interaction.hover);
 if(s.type==='bars')comparison(p,motion);
 if(s.type==='globe')globe(motion);
 if(s.type==='map')region(motion,s.route??(i===4));
 if(s.type==='vessel')vessel(motion);
 if(s.type==='brief'||s.type==='poll')options(p,motion,s.type==='poll',interaction.vote);
 c.restore();
 text(s.detail,509,1251,29,ink,852,'center',true,true);
 captions(s,t);
 box(80,1471,861,2,'#D8FDF536');
 if(p.badge)photo(p.badge,81,1493,34,34);
 text(p.source,p.badge?131:81,1512,26,grey,556,'left',false);
 text('@drack.news',941,1512,29,mint,267,'right');
 for(let j=0;j<6;j++){
  box(80+145*j,1534,133,5,'#77918B60');
  if(j<=i)box(80+145*j,1534,133*(j<i?1:clamp(t/s.duration)),5,mint);
 }
 // The slanted wipe straddles the cut, leaving the last CTA readable.
 const delta=t<.23&&i?t:s.duration-t<.23&&i<5?t-s.duration:1;
 if(delta<.24){
  c.save();
  if(p.key==='episode'){c.beginPath();c.rect(66,223,888,1316);c.clip()}
  c.transform(1,0,-.29,1,0,0);
  const x=-350+smooth((delta+.23)/.46)*3780;
  box(x-1690,0,1690,H,'#15362D');box(x-1510,0,1445,H,'#49D65B');box(x-1445,0,1340,H,'#0B1916');
  c.restore();
 }
 c.restore();
}
function taxScene(s,t){
 const dark='#0A2425', blue='#143D3D', x=514;
 const cue=(word,f)=>s.words.find(w=>w[2].toLowerCase().includes(word))?.[0]??f;
 c.save();c.translate(x,902+6*Math.sin(2*t));glow(0,0,356,'#22D7A451');
 if(s.type==='calendar'){
  c.scale(.91+.09*ease(t/1.2),.91+.09*ease(t/1.2));
  box(-310,-201,620,419,dark,32,mint,4);
  box(-308,-200,616,107,mint,27);
  for(let j=-2;j<=2;j++)box(j*113-9,-223,18,57,grey,9,dark,4);
  text('JANUARY    2027',0,-137,48,dark,545,'center');
  photo(s.logos[0],-268,-43,239,160);
  c.save();c.scale(1,.05+.95*ease(t/.75));text('01',140,50,199,white,280,'center');c.restore();
  box(-260,153,520*ease(t/3),5,mint,2);
 }else if(s.type==='reminders'){
  const y=120;
  stroke([[-286,y],[286,y]],blue,8);
  for(let j=0;j<3;j++){
   const a=ease((t-[0,cue('missing',3),cue('reminders',5)][j])/.62),u=286*(j-1);
   c.save();c.translate(u,(1-a)*42);c.globalAlpha=.26+.74*a;
   const color=j?mint:white;
   box(-112,-108,224,151,dark,20,color,5);
   stroke([[-105,-98],[0,-18],[105,-98]],color,6);
   if(j){oval(92,-107,38,38,mint,dark,6);text(String(j),92,-105,42,dark,50,'center')}
   oval(0,y-(1-a)*42,12,12,color);text(['REQUEST','REMINDER 1','REMINDER 2'][j],0,183,32,color,255,'center');
   c.restore();
  }
 }else if(s.type==='clock'){
  const a=ease(t/(cue('sixty',1)+1));
  oval(0,0,215,215,dark,blue,9);oval(0,0,215,215,null,mint,10,0,-PI/2,TAU*a-PI/2);
  for(let j=0;j<60;j++){
   let k=j*TAU/60-PI/2,r=j%5?179:162;
   stroke([[r*Math.cos(k),r*Math.sin(k)],[192*Math.cos(k),192*Math.sin(k)]],j/60<a?mint:grey,j%5?3:6)
  }
  text(String(Math.round(60*a)),0,-21,144,white,287,'center');text('DAYS',0,88,44,mint,250,'center');
  pulse(215*Math.sin(t*.8),-215*Math.cos(t*.8),t,mint,30);
 }else{
  const a=smooth((t-cue('complete',5))/1.2),ink=a>.5?mint:amber;
  photo(s.logos[0],-367,-108,218,218);
  for(let i=0;i<3;i++){let k=-93+53*i;stroke([[k,-24],[k+21,0],[k,24]],i===Math.floor(t*3)%3?mint:grey,7)}
  c.save();c.translate(235,-75*a);
  oval(0,-48,77,78,null,ink,26,0,PI,TAU);
  stroke([[-77,-49],[-77,92]],ink,26);stroke([[77,-49],[77,27]],ink,26);c.restore();
  box(99,-14,272,190,ink,28);
  if(a>.5)stroke([[181,73],[221,113],[291,45]],dark,16);
  else{oval(235,60,28,28,dark);box(224,67,22,58,dark,6)}
 }
 c.restore()
}
