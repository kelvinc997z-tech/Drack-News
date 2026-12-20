import React from 'react';
import { Img, staticFile } from 'remotion';

export const PartnerMarks: React.FC<{top:number}> = ({top}) => (
  <div style={{position:'absolute', top, left:0, right:0, display:'flex', justifyContent:'center', gap:24}}>
    <div style={{width:132,height:98,background:'#121212',borderRadius:14,display:'grid',placeItems:'center'}}>
      <Img src={staticFile('brand/episode/bullish.svg')} style={{width:91,height:'auto'}} />
    </div>
    <div style={{width:132,height:98,background:'#fff',borderRadius:14,display:'grid',placeItems:'center'}}>
      <Img src={staticFile('brand/episode/equiniti.png')} style={{width:83,height:83,objectFit:'contain'}} />
    </div>
  </div>
);

const Tray: React.FC<{x:number;color:string}> = ({x,color}) => (
  <group position={[x,0,0]}>
    <mesh receiveShadow><boxGeometry args={[1.17,.17,1.08]}/><meshStandardMaterial color={color} metalness={.35} roughness={.36}/></mesh>
    <mesh position={[0,.14,0]}><boxGeometry args={[.83,.08,.76]}/><meshStandardMaterial color="#21373a" roughness={.45}/></mesh>
  </group>
);

export const ShareConversion: React.FC<{progress:number}> = ({progress}) => (
  <group>
    <Tray x={-1.12} color="#889aab"/>
    <Tray x={1.12} color="#23a47b"/>
    <mesh position={[0,-.04,0]}><boxGeometry args={[1.25,.12,.28]}/><meshStandardMaterial color="#668588" metalness={.38} roughness={.42}/></mesh>
    <group position={[-1.12+2.24*progress,.31+Math.sin(Math.PI*progress)*.39,0]} rotation={[0,Math.PI*progress,0]}>
      <mesh castShadow><boxGeometry args={[.66,.11,.54]}/><meshStandardMaterial color={progress<.5?'#eef1f5':'#b3f0cb'} metalness={.25} roughness={.32}/></mesh>
      {[0,1,2].map(i=><mesh key={i} position={[0,.064,(i-1)*.10]}><boxGeometry args={[.33,.014,.025]}/><meshStandardMaterial color="#305350"/></mesh>)}
    </group>
  </group>
);
