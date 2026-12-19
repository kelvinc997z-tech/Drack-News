import React from 'react';
import { lerp } from '../../kit';

export function NodePatch({travel=0,done=0,old=false}:{travel?:number;done?:number;old?:boolean}) {
 return <group rotation={[0,-.2,0]}>
  <mesh position={[0,-.12,0]}><boxGeometry args={[2.9,.18,1.5]}/><meshStandardMaterial color="#515d65" metalness={.35} roughness={.4}/></mesh>
  {[-.83,.83].map((x,i)=><group key={x} position={[x,.16,0]}>
   <mesh><boxGeometry args={[.78,.46,.77]}/><meshStandardMaterial color={i===0?'#9ca8af':done>.5?'#a9eb6d':'#d4dadd'} metalness={.24} roughness={.38}/></mesh>
   <mesh position={[0,.24,0]}><boxGeometry args={[.53,.04,.53]}/><meshStandardMaterial color={i===0||old?'#646f76':'#2f7237'} emissive={i===1&&!old?'#4ed958':'#000000'} emissiveIntensity={i===1?done*.8:0}/></mesh>
   {[-.24,0,.24].map(z=><mesh key={z} position={[0,-.03,z]}><boxGeometry args={[.91,.04,.045]}/><meshStandardMaterial color="#e6e9eb" metalness={.7} roughness={.22}/></mesh>)}
  </group>)}
  <mesh position={[lerp(-.83,.83,travel),.62+.2*Math.sin(Math.PI*travel),0]} rotation={[.1,travel*Math.PI*.5,0]}><boxGeometry args={[.37,.12,.37]}/><meshStandardMaterial color="#a9eb6d" emissive="#4ed958" emissiveIntensity={.5}/></mesh>
  <mesh position={[0,.015,0]}><boxGeometry args={[1.25,.045,.13]}/><meshStandardMaterial color="#a9eb6d" roughness={.45}/></mesh>
 </group>;
}
