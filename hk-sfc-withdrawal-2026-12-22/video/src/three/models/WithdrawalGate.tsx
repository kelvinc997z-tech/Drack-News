import React from 'react';
import {lerp} from '../../kit';

/** An original DRACK isometric withdrawal checkpoint, with a request, scanner and stop gate. */
export function WithdrawalGate({travel = 0, scan = 0, halt = 0}: {
  travel?: number; scan?: number; halt?: number;
}) {
  const x = lerp(-1.12, .47, Math.min(travel, .72));
  return <group rotation={[0, -.24, 0]}>
    <mesh position={[0, -.18, 0]}><boxGeometry args={[3.35, .15, 1.55]}/><meshStandardMaterial color="#58656c" metalness={.3} roughness={.42}/></mesh>
    <mesh position={[0, -.055, 0]}><boxGeometry args={[3.08, .07, .78]}/><meshStandardMaterial color="#b3c1c5" metalness={.2} roughness={.48}/></mesh>
    <mesh position={[-.43, .34, -.36]}><boxGeometry args={[.13, .77, .17]}/><meshStandardMaterial color="#84979a" metalness={.45} roughness={.35}/></mesh>
    <mesh position={[-.43, .34, .36]}><boxGeometry args={[.13, .77, .17]}/><meshStandardMaterial color="#84979a" metalness={.45} roughness={.35}/></mesh>
    <mesh position={[-.43, .74, 0]}><boxGeometry args={[.15, .12, .9]}/><meshStandardMaterial color="#9fb2b4" metalness={.4} roughness={.35}/></mesh>
    <mesh position={[-.43, .4, 0]} scale={[1, Math.max(.02, scan), 1]}><boxGeometry args={[.025, .63, .58]}/><meshStandardMaterial color="#a9eb6d" transparent opacity={.32} emissive="#6ddd58" emissiveIntensity={.75}/></mesh>
    <mesh position={[.85, .22 - .28 * halt, 0]}><boxGeometry args={[.11, .13, .78]}/><meshStandardMaterial color={halt > .5 ? '#e58e64' : '#a9eb6d'} emissive={halt > .5 ? '#a74430' : '#4cbf50'} emissiveIntensity={.3}/></mesh>
    <mesh position={[.85, .4, -.37]}><boxGeometry args={[.14, .84, .13]}/><meshStandardMaterial color="#74868a" metalness={.35} roughness={.38}/></mesh>
    <mesh position={[.85, .4, .37]}><boxGeometry args={[.14, .84, .13]}/><meshStandardMaterial color="#74868a" metalness={.35} roughness={.38}/></mesh>
    <group position={[x, .12 + .1 * Math.sin(Math.PI * travel), 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.22, .22, .08, 32]}/><meshStandardMaterial color="#a9eb6d" metalness={.3} roughness={.34}/></mesh>
      <mesh position={[0, .052, 0]}><boxGeometry args={[.17, .025, .13]}/><meshStandardMaterial color="#f4f6ee"/></mesh>
    </group>
    {[0, 1, 2].map(i => <mesh key={i} position={[1.18, .04, (i - 1) * .25]}><boxGeometry args={[.2, .035, .14]}/><meshStandardMaterial color={i === 0 ? '#a9eb6d' : '#94a3a8'} roughness={.43}/></mesh>)}
  </group>;
}
