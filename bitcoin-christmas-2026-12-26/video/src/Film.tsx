import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import {Box, CX, CY, Cam, Coin, DARK, Flat, Head, Kick, LIGHT, Lab, Mark, Open, P, Shell, Tag, Th, back, cl, ez, io, mix} from './kit';
type S = {t: number; th: Th; still?: boolean};
const End: React.FC<S> = ({t, th}) => { const k = back((t - 55) / .5); return <>{[0, 1, 2, 3, 4].map(i => { const r = 182 + i * 44 + 7 * Math.sin(3 * t - i); return <circle key={i} cx={CX} cy={850} r={r * Math.min(1, ez((t - 55 - i * .07) / .5))} fill={i ? 'none' : '#0E1513'} stroke={i ? '#3E8267' : th.green} strokeWidth={i ? 2 : 4} opacity={1 - i * .17} />; })}
  <g transform={`translate(${CX},850) scale(${k})`}><clipPath id="rb"><circle r={166} /></clipPath><image href={staticFile('icon.png')} x={-168} y={-168} width={336} height={336} clipPath="url(#rb)" /></g><Head t={t} at={55.12} s="Follow *@drack.news*" th={th} y={1330} max={112} /><text x={CX} y={1428} textAnchor="middle" fontFamily="Mono" fontSize={39} fill={th.mut} opacity={ez((t - 56.3) / .4)}>One crypto story a day.</text></>; };
import times from './timeline.json';
const Frame=({t,cover=false}:{t:number,cover?:boolean})=>{
 const i=Math.max(0,times.filter(a=>a<=t).length-1),u=t-times[i],th=i%2===0?DARK:LIGHT;
 if(t>=55)return <Shell t={t} th={DARK}><End t={t} th={DARK}/></Shell>
 const book=i===3||i===4, shift=io((u-2)/1.1),second=io((u-5)/1.1);
 const a=new Cam(.46+.12*Math.sin(t*.85),CX,1180,1);
 const title=['Bitcoin topped','Christmas Day','Bitstamp','How trades work','Next buyer','Check the quote'][i];
 const h=['*$50,000*','*Two-week* high',u<5.4?'*$50,200*':'Above *$50,600*',u<5?'Buyers & *sellers*':u<10?'Lowest *offer*':'Last *trade*',u<4?'Offer *taken*':'Price can *rise*',u<4?'Two *snapshots*':u<7?'Same *moment?*':'Venue • pair • time'][i];
 const label=['CHRISTMAS DAY   /   TWO-WEEK HIGH','WHY TWO DIFFERENT PRICES?',u<5.4?'SOURCE   /   COINTELEGRAPH':'SOURCE   /   COINDESK','ORDER BOOK   /   ILLUSTRATION','ORDER BOOK   /   ILLUSTRATION','BTC / USD   •   CHECK THE TIMESTAMP'][i];
 return <Shell t={t} th={th} bar={!cover} hy={cover?92:0}>
 <Kick t={10} at={0} s={i===2&&u>=5.4?'CoinDesk':title} th={th} y={425}/>
 <Head t={10} at={0} s={h} th={th} y={590} max={154} still/>
 <ellipse cx={CX} cy={1290} rx={382} ry={81} fill="#000" opacity={.14}/>
 <Box c={a} w={690} d={330} h={46} pal={P.slate}/>
 {book?<>
 {[0,1,2].map(j=><Box key={j} c={a} x={165-(j===0?345*(i===4?shift:io((u-8)/1.1)):0)} y={75+92*j+(j===0?24*Math.sin(t*3):0)} w={240} d={150} h={64} pal={j===0?P.green:P.paper}/>)}
 <Box c={a} x={-180} y={52} w={230} d={155} h={40} pal={P.navy}/>
 <Coin x={330} y={845+15*Math.sin(t*3)} r={99} src="btc.svg" spin={.45*Math.sin(t*2)} edge="#AD5708"/>
 <Tag fill={th.ink} x={CX} y={1380} s={i===4&&u>4?'NEXT OFFER ↑':'BID     /     ASK'}/>
 </>:<>
 {Array.from({length:7},(_,j)=>{const height=55+([85,120,75,160,145,220,307][j])*(cover?1:.28+.72*ez((u+.42-j*.08)/.95)) + 12*Math.sin(t*4+j);return <Box key={j} c={a} x={84*(j-3)} y={41} w={65} d={154} h={height} pal={j===2||j===4?P.grey:P.green}/>})}
 <Coin x={CX-114+40*Math.sin(t*1.7)} y={866-42*Math.sin(t*2)} r={146} src="btc.svg" spin={cover?0:.48*Math.sin(t*2)} edge="#AD5708"/>
 <Tag fill={th.ink} x={CX} y={1380} s={i===5?'BTC / USD':i===0?'':'BTC   •   25 DEC'}/>
 </>}
 <Lab s={label} th={th}/></Shell>
}
export const Film=()=> <><Audio src={staticFile('audio.flac')}/><Frame t={useCurrentFrame()/30}/></>;
export const Cover=()=> <Frame t={0} cover/>;
