// Deterministic renderer. All units are pixels on a portrait 1080x1920 master.
const W=1080,H=1920,PI=Math.PI,TAU=2*PI,rad=PI/180;
const white='#F7FAF7',mint='#7BFA9C',green='#4ED958',amber='#FFB85D',red='#FF967F',grey='#B4C5C1';
const clamp=(t,lo=0,hi=1)=>Math.max(lo,Math.min(hi,t)),ease=t=>1-(1-clamp(t))**3;
const smooth=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
const num=(x,k=0)=>x.toLocaleString('en-US',{maximumFractionDigits:k,minimumFractionDigits:k});
const dateStamp=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}).toUpperCase();
const kinds={coin:'Koin 3D',candles:'Grafik lilin',trend:'Grafik harga',bars:'Perbandingan',globe:'Globe Hormuz',map:'Peta Hormuz',vessel:'Kapal tanker',brief:'Fakta & sumber',poll:'Pilihan penonton'};
const templates={
 btc:{title:'Bitcoin Recap 2026',date:'27 DEC 2026',source:'Coinbase Exchange  /  UTC',logo:'bitcoin',badge:'coinbase',bars:DATA.bars,
 scenes:[
 ['coin',9,'BITCOIN 2026','−43.7%','JAN 01  —  DEC 27  /  BTC–USD'],
 ['candles',8,'JAN 01   /   OPEN','$87,498','BTC–USD   /   DAILY CANDLES',0,18,0,1],
 ['candles',8,'JAN 14   /   INTRADAY HIGH','$97,964','BTC–USD   /   DAILY CANDLES',0,23,13,2],
 ['trend',9,'DEC 05   /   INTRADAY LOW','$40,788','DAILY CLOSES   /   LOW MARKED',0,338,338,3],
 ['bars',12,'DEC 27   /   CLOSE','$49,249','BTC–USD   /   JAN 01 – DEC 27',0,360,360,4],
 ['poll',14,'JANUARY 2027','What will you watch?','COMMENT A, B OR C']
 ],choices:['Bitcoin price','Spot ETF flows','Liquidity'],comparison:[['JAN 01   /   OPEN',87497.95],['DEC 05   /   LOW',40787.96],['DEC 27   /   CLOSE',49249.08]]},
 hormuz:{title:'Strait of Hormuz',date:'29 DEC 2026',source:'UKMTO  /  Reuters',logo:'mark',badge:'',
 scenes:[
 ['globe',10,'STRAIT OF HORMUZ','Two tankers hit','GULF OF OMAN   /   REGIONAL CONTEXT'],
 ['vessel',9,'FIRST REPORT','One crew member injured','VESSEL CONTINUED UNDER ITS OWN POWER'],
 ['map',11,'SECOND REPORT','Crew reported safe','REGIONAL MAP   /   NOT INCIDENT POSITIONS'],
 ['brief',10,'INVESTIGATION','What do we know?','UKMTO   /   INCIDENT REPORTS'],
 ['map',13,'GLOBAL OIL SHIPPING','A key energy route','ILLUSTRATIVE SHIPPING ROUTE'],
 ['poll',7,'FOLLOW @DRACK.NEWS','What should we track?','COMMENT A, B OR C']
 ],choices:['Ship traffic','Crew safety','Oil supply'],comparison:[['A',0],['B',0],['C',0]]}
};
function makeProject(key){
 const p=structuredClone(templates[key]);
 p.key=key;p.audio=key;p.speed=1;p.notes=['Unidentified projectiles','Responsibility unknown','Investigation ongoing'];
 p.scenes=p.scenes.map(([type,duration,label,title,detail,start,end,focus,field],i)=>({
  type,duration,label,title,detail,start:start??0,end:end??Math.max(0,(p.bars?.length||1)-1),focus:focus??0,field:field??4,
  words:DATA.words[key][i],caption:DATA.words[key][i].map(w=>w[2]).join(' ')
 }));
 return p;
}
function locate(p,time){
 let start=0;
 for(let i=0;i<p.scenes.length;i++){
  let s=p.scenes[i];
  if(time<start+s.duration||i===p.scenes.length-1)return {s,i,t:time-start,start};
  start+=s.duration;
 }
}
const images={};
async function loadImage(id,src){const im=new Image();im.src=src;await im.decode();images[id]=im}
let c;
function box(x,y,w,h,fill,r=0,outline=null,lw=1){
 c.beginPath();c.roundRect(x,y,w,h,r);
 if(fill){c.fillStyle=fill;c.fill()}
 if(outline){c.lineWidth=lw;c.strokeStyle=outline;c.stroke()}
}
function stroke(points,color,width=1,fill=null){
 c.beginPath();for(let [i,[x,y]] of points.entries())i?c.lineTo(x,y):c.moveTo(x,y);
 if(fill){c.closePath();c.fillStyle=fill;c.fill()}
 if(color){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
}
function oval(x,y,r,h,fill,edge=null,w=1,a=0,from=0,to=TAU){
 c.beginPath();c.ellipse(x,y,r,h,a,from,to);
 if(fill){c.fillStyle=fill;c.fill()}
 if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
}
function gradient(x,y,ex,ey,...cols){
 let g=c.createLinearGradient(x,y,ex,ey);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g;
}
function glow(x,y,r,color){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
function type(size,bold=true,mono=false){c.font=(bold?'700 ':'500 ')+size+'px '+(mono?'Montserrat, monospace':'Montserrat, sans-serif')}
function text(str,x,y,size,col=white,max=900,align='left',bold=true,mono=false){
 type(size,bold,mono);const w=c.measureText(str).width;
 if(w>max)type(size*max/w,bold,mono);
 c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y);
}
function photo(key,x,y,w,h){
 const im=images[key];if(!im)return;
 let k=Math.min(w/im.width,h/im.height);
 c.drawImage(im,x+(w-im.width*k)/2,y+(h-im.height*k)/2,im.width*k,im.height*k);
}
function pulse(x,y,t,col=mint,r=35){
 let k=t-Math.floor(t);oval(x,y,r*k,r*k,null,col+Math.round((1-k)*200).toString(16).padStart(2,'0'),3);
 oval(x,y,10,10,col,'#09130F',3);
}
function background(t,hot){
 box(0,0,W,H,gradient(0,0,900,1900,'#0B1515','#0A1316','#070B10'));
 glow(450+160*Math.sin(t*.35),825,870,hot?'#69502B77':'#14675C88');
 glow(1070,80,750,'#10624E37');
 for(let x=-1600;x<=2600;x+=125)stroke([[540+(x-540)*.28,900],[x,H]],'#9EDDDF0C',1.6);
 for(let i=0;i<22;i++){const y=900+1050*((i+(t*.38)%1)/22)**2;stroke([[0,y],[W,y]],'#92D1DF0D',1.5)}
 for(let i=0;i<92;i++){
  const x=(i*151.317+39*Math.sin(i+t*.29)+1100)%1100,y=(i*587-((i%6)+2)*t+2200)%2100;
  oval(x,y,1+i%3,1+i%3,hot?'#FFD28C42':'#83EBCC40');
 }
}
function rings(x,y,r,t){
 c.save();c.translate(x,y);c.rotate(-.16);
 for(let k=0;k<3;k++){
  const a=t*(.5+k*.19)+k*3,R=r+k*46;
  oval(0,0,R,R*.31,null,'#B9F6E144',1.8);
  oval(0,0,R,R*.31,null,k===1?amber:mint,3,0,a-.57,a);
  oval(R*Math.cos(a),R*.31*Math.sin(a),6,6,white);
 }
 c.restore();
}
function coin(p,t){
 const enter=ease(t/.95),r=239+15*Math.sin(t*1.12)+23*(1-enter),x=519,y=915+13*Math.sin(t*1.35);
 const angle=mix(1.19,.22,enter)+.54*Math.sin(t*1.17)+Math.PI*2*smooth((t-4.35)/1.85);
 const cs=Math.cos(angle),sn=Math.sin(angle),d=r*.16;
 glow(x,y,480,'#FF9C2844');rings(x,y+152,350,t);
 c.save();c.translate(x,y);c.rotate(-.16+.12*Math.sin(.8*t));
 // Orthographic cylinder. Project the fluted rim, then texture the visible cap.
 for(let j=0;j<172;j++){
  const a=j*TAU/172,b=(j+1)*TAU/172;
  if(-sn*Math.cos((a+b)/2)<0)continue;
  const cap=(u,z)=>[r*Math.cos(u)*cs+z*sn,r*Math.sin(u)];
  const l=36-18*Math.sin(a)+12*Math.cos(4*a)+(j%2)*11;
  const col='hsl(36 90% '+l+'%)';
  stroke([cap(a,d),cap(b,d),cap(b,-d),cap(a,-d)],col,1.3,col);
 }
 c.translate(d*sn*Math.sign(cs),0);c.scale(Math.max(.001,Math.abs(cs)),1);
 const metal=gradient(-r,-r,r,r,'#C47612','#FFEAA5','#BB5E09','#FFF2AA','#E9982E');
 oval(0,0,r,r,metal,'#FFDE8E',3);
 oval(0,0,r*.94,r*.94,'#BD6014','#774010',2);
 c.save();c.beginPath();c.arc(0,0,r*.91,0,TAU);c.clip();
 c.fillStyle=p.logo==='bitcoin'?'#F7931A':'#111D20';c.fillRect(-r,-r,2*r,2*r);
 const dim=p.logo==='bitcoin'?1.83*r:1.35*r;
 photo(p.logo,-dim/2,-dim/2,dim,dim);
 const light=Math.sin(angle)*r;
 box(-r,-r,2*r,2*r,gradient(light-r,-r,light+r,r,'#43120234','#FFFFFF06','#FFF9D968','#FFFFFF05','#54270460'));
 c.restore();
 oval(0,0,r*.89,r*.89,null,'#FFF1AE99',2);
 for(let i=0;i<76;i++){let a=i*TAU/76;oval(Math.cos(a)*r*.85,Math.sin(a)*r*.85,2.3,2.3,'#FFFBD196')}
 c.restore();glow(x-r*.62,y-r*.77,75,'#FFEDA7A8');
}
function chart(p,s,t,hover){
 const list=p.bars.slice(s.start,s.end+1),n=list.length;
 const low=Math.min(...list.map(r=>r[3])),high=Math.max(...list.map(r=>r[2])),pad=(high-low||1)*.125;
 const y=v=>1130-406*(v-low+pad)/(high-low+2*pad);
 const f=s.focus-s.start,candle=s.type==='candles',X=i=>177+(i+.5)*745/n;
 const idx=hover==null?f:clamp(Math.floor((hover-177)*n/745),0,n-1);
 const show=hover!=null?1:smooth(t/Math.min(3,s.duration*.42));
 const end=Math.max(1,Math.ceil(n*show));
 for(let j=0;j<=4;j++){
  const yy=724+j*101.5;
  stroke([[177,yy],[923,yy]],'#CAE2D833',1.8);
  let value=high+pad-j*(high-low+2*pad)/4;text('$'+num(value),162,yy,23,grey,92,'right',false,true);
 }
 for(let j of [0,Math.round((n-1)*.5),n-1]){
  text(dateStamp(list[j][0]),clamp(X(j),175,862),1178,25,grey,155,'center',true,true)
 }
 if(candle){
  for(let j=0;j<end;j++){
   const [,op,hi,lo,cl]=list[j],col=cl>=op?mint:red,w=460/n;
   const q=ease((t-j*1.1/n)/.45),mid=(op+cl)/2;
   if(hover==null&&q<=0)continue;
   const Y=v=>y(mix(mid,v,hover==null?q:1));
   stroke([[X(j),Y(hi)],[X(j),Y(lo)]],col,3);
   box(X(j)-w/2,Math.min(Y(op),Y(cl)),w,Math.max(3,Math.abs(Y(op)-Y(cl))),col,2);
  }
 }else{
  const pts=list.slice(0,end).map((r,j)=>[X(j),y(r[4])]);
  const last=pts.at(-1);
  stroke([...pts,[last[0],1140],[X(0),1140]],null,0,gradient(0,720,0,1150,'#FF9B7155','#FF9B7103'));
  stroke(pts,red,5);pulse(...last,t,red);
 }
 if(idx<end){
  const r=list[idx],v=r[hover!=null?4:s.field],cx=X(idx),cy=y(v);
  c.setLineDash([7,8]);stroke([[cx,705],[cx,1147]],white,2);c.setLineDash([]);
  pulse(cx,cy,t,white,45);
  let tag=hover!=null?dateStamp(r[0])+'   $'+num(v,2):['','OPEN','HIGH','LOW','CLOSE'][s.field];
  const tw=hover!=null?330:150,tx=clamp(cx-tw/2,177,925-tw),ty=cy>895?cy-118:cy+65;
  box(tx,ty,tw,54,white,7);text(tag,tx+tw/2,ty+29,27,'#13221E',tw-16,'center',true,true);
 }
}
function comparison(p,t){
 const max=Math.max(1,...p.comparison.map(b=>b[1]));
 p.comparison.forEach(([name,v],i)=>{
  const y=750+i*164,a=ease((t-i*.7)/1.2),f=[white,red,mint][i];
  text(name,87,y,31,grey,480);text('$'+num(v),930,y,49,f,340,'right');
  box(87,y+47,843,43,'#9EE5CA17',7);
  const width=843*v/max*a;
  if(width>4)box(87,y+47,width,43,gradient(87,y,87+width,y,f+'50',f),7);
 });
}
