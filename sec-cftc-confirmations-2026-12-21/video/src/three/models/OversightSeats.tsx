import React from 'react';
import { lerp } from '../../kit';

export function OversightSeats({travel=0,done=0,old=false}:{travel?:number;done?:number;old?:boolean}) {
 const desks=[-.75,.75];
 return <group rotation={[0,-.2,0]}>
  <mesh position={[0,-.17,0]}><boxGeometry args={[3.15,.14,1.72]}/><meshStandardMaterial color="#535e68" metalness={.3} roughness={.42}/></mesh>
  {desks.map((x,di)=><group key={x} position={[x,0,0]}>
   <mesh position={[0,.01,0]}><boxGeometry args={[1.24,.16,1.1]}/><meshStandardMaterial color={di?'#dae3e4':'#aebdc2'} metalness={.22} roughness={.38}/></mesh>
   {[-.28,.28].map((z,si)=><group key={z} position={[0,.14,z]}>
    <mesh position={[.28,0,0]}><boxGeometry args={[.34,.08,.28]}/><meshStandardMaterial color="#74838a" metalness={.32} roughness={.36}/></mesh>
    <mesh position={[.28,.15,-.08]}><boxGeometry args={[.34,.32,.08]}/><meshStandardMaterial color="#8b9ba0" metalness={.28} roughness={.38}/></mesh>
    <mesh position={[lerp(-.65,.28,travel),.29+.12*Math.sin(Math.PI*travel),0]} rotation={[0,0,.14*(1-travel)]}>
     <boxGeometry args={[.27,.035,.22]}/><meshStandardMaterial color={done>.7?'#a9eb6d':'#f0f2ed'} emissive={done>.7?'#4ed958':'#000000'} emissiveIntensity={done*.25}/>
    </mesh>
   </group>)}
  </group>)}
  <mesh position={[0,.015,0]}><boxGeometry args={[.08,.08,1.35]}/><meshStandardMaterial color="#a9eb6d" roughness={.43}/></mesh>
 </group>;
}
