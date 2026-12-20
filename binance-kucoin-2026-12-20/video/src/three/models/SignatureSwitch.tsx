import React from 'react';
import { lerp } from '../../kit';

export function SignatureSwitch({open=0, move=0, verified=0}: {open?:number;move?:number;verified?:number}) {
  return <group rotation={[0,-.20,0]}>
    <mesh position={[0,-.11,0]}>
      <boxGeometry args={[2.65,.19,1.42]}/>
      <meshStandardMaterial color="#535e68" metalness={.32} roughness={.38}/>
    </mesh>
    {[-.34,.34].map((z,i)=><mesh key={z} position={[0,.005,z]}>
      <boxGeometry args={[2.27,.048,.17]}/>
      <meshStandardMaterial color={i===1?'#A9EB6D':'#ADB8BE'} roughness={.46}/>
    </mesh>)}
    <mesh position={[.15,.20+.43*open,.34]}>
      <boxGeometry args={[.19,.37,.47]}/>
      <meshStandardMaterial color="#708390" metalness={.34} roughness={.34}/>
    </mesh>
    <mesh position={[lerp(-.93,.79,move), .09+.15*Math.sin(Math.PI*move),.34]}>
      <boxGeometry args={[.34,.12,.32]}/>
      <meshStandardMaterial color="#E3E9EA" metalness={.26} roughness={.38}/>
    </mesh>
    <mesh position={[.91,.14,.34]}>
      <sphereGeometry args={[.10,24,16]}/>
      <meshStandardMaterial color={verified>.5?'#A9EB6D':'#65737A'} emissive="#609f45" emissiveIntensity={.35*verified}/>
    </mesh>
  </group>;
}
