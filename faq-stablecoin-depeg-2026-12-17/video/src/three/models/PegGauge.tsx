import React from 'react';
import { lerp } from '../../kit';

export function PegGauge({sell=0, drop=0}: {sell?:number;drop?:number}) {
  return <group rotation={[.02,-.25,0]}>
    <mesh position={[0,-.10,0]}>
      <boxGeometry args={[2.75,.2,1.04]} />
      <meshStandardMaterial color="#59636D" metalness={.36} roughness={.34} />
    </mesh>
    <mesh position={[.53,.55,-.17]}>
      <boxGeometry args={[.97,1.16,.12]} />
      <meshStandardMaterial color="#3C474F" metalness={.24} roughness={.39} />
    </mesh>
    <mesh position={[.53,.83,-.09]}>
      <boxGeometry args={[.76,.05,.024]} />
      <meshStandardMaterial color="#E5E9EC" roughness={.36} />
    </mesh>
    <mesh position={[.53,lerp(.83,.38,drop),-.02]}>
      <boxGeometry args={[.53,.13,.16]} />
      <meshStandardMaterial color="#A9EB6D" metalness={.20} roughness={.32} />
    </mesh>
    {[-1.03,-.70,-.37].map((x,i)=>
      <mesh key={x} position={[i===2 ? lerp(x,.20,sell) : x,.075+(i===2 ? .23*Math.sin(Math.PI*sell):0),.22]} rotation={[0,0,i===2?-.14*Math.sin(Math.PI*sell):0]}>
        <cylinderGeometry args={[.133,.133,.13,28]} />
        <meshStandardMaterial color={i===2?'#A9EB6D':'#E4E7E8'} metalness={.36} roughness={.38} />
      </mesh>
    )}
  </group>;
}
