import React from 'react';
import { lerp } from '../../kit';

export function RedemptionGate({motion = 0, exchange = false}: {motion?:number; exchange?:boolean}) {
  const cards = [-.68, -.24, .18];
  return <group rotation={[.01, -.25, 0]}>
    <mesh position={[0,-.13,0]}>
      <boxGeometry args={[2.71,.19,.99]} />
      <meshStandardMaterial color="#535E68" metalness={.36} roughness={.39} />
    </mesh>
    <group position={[.49,.03,0]}>
      {[-.41,.41].map(z=><mesh key={z} position={[0,.34,z]}>
        <boxGeometry args={[.13,.68,.12]} />
        <meshStandardMaterial color="#A3ADB5" metalness={.35} roughness={.34} />
      </mesh>)}
      <mesh position={[0,.68,0]}>
        <boxGeometry args={[.16,.12,.95]} />
        <meshStandardMaterial color="#84919A" metalness={.35} roughness={.34} />
      </mesh>
    </group>
    {cards.map((x,i)=><group key={x} position={[
      i===2 ? lerp(x,1.04,motion) : x,
      .03 + (i===2 ? .32*Math.sin(motion*Math.PI) : 0),
      i===2 && exchange ? -.32 * Math.sin(motion*Math.PI) : 0
    ]} rotation={[0,0,i===2 ? -.16*Math.sin(motion*Math.PI) : 0]}>
      <mesh>
        <boxGeometry args={[.34,.12,.65]} />
        <meshStandardMaterial color={i===2 ? '#A9EB6D' : '#E6EAEC'} metalness={.23} roughness={.38} />
      </mesh>
      <mesh position={[0,.063,0]}>
        <boxGeometry args={[.17,.008,.035]} />
        <meshStandardMaterial color="#59646C" roughness={.58} />
      </mesh>
    </group>)}
  </group>;
}
