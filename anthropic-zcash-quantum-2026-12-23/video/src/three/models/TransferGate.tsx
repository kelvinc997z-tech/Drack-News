import React from 'react';
import { lerp } from '../../kit';

export function TransferGate({travel=0,done=0,old=false}:{travel?:number;done?:number;old?:boolean}) {
 const cardX=lerp(-1.05,-.05,travel);
 return <group rotation={[0,-.22,0]}>
  <mesh position={[0,-.16,0]}><boxGeometry args={[2.8,.16,1.18]}/><meshStandardMaterial color="#4c5963" metalness={.34} roughness={.4}/></mesh>
  <mesh position={[0,-.045,0]}><boxGeometry args={[2.45,.03,.28]}/><meshStandardMaterial color="#a9eb6d" roughness={.42}/></mesh>
  {[-.15,.18].map(z=><mesh key={z} position={[.25,.26,z]}><boxGeometry args={[.16,.68,.13]}/><meshStandardMaterial color="#d9e0e3" metalness={.5} roughness={.29}/></mesh>)}
  <mesh position={[.25,.48,0]} rotation={[0,0,old?0:-.32*done]}><boxGeometry args={[.13,.06,.73]}/><meshStandardMaterial color={done>.6?'#e3a37b':'#a9eb6d'} emissive={done>.6?'#ab5a2e':'#4ed958'} emissiveIntensity={.3}/></mesh>
  <mesh position={[cardX,.075+.08*Math.sin(Math.PI*travel),0]}><boxGeometry args={[.41,.11,.32]}/><meshStandardMaterial color="#eef1ef" metalness={.23} roughness={.36}/></mesh>
  <mesh position={[.79,.04,0]}><boxGeometry args={[.55,.18,.56]}/><meshStandardMaterial color="#697982" metalness={.32} roughness={.38}/></mesh>
  <mesh position={[.79,.14,0]}><boxGeometry args={[.4,.04,.4]}/><meshStandardMaterial color={done>.5?'#e3a37b':'#65737a'} emissive={done>.5?'#ab5a2e':'#000000'} emissiveIntensity={done*.4}/></mesh>
 </group>;
}
