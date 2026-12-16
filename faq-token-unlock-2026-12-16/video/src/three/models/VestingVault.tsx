import React from 'react';
import { lerp } from '../../kit';

export function VestingVault({open, transfer = 0}: {open: number; transfer?: number}) {
  return <group rotation={[-.07, -.23, 0]}>
    <mesh position={[-.45, -.17, 0]}>
      <boxGeometry args={[1.52, .23, .95]} />
      <meshStandardMaterial color="#454E58" metalness={.28} roughness={.38} />
    </mesh>
    <mesh position={[-.45, .38, -.44]}>
      <boxGeometry args={[1.52, 1, .12]} />
      <meshStandardMaterial color="#454E58" metalness={.28} roughness={.38} />
    </mesh>
    <group position={[-1.2, .38, .40]} rotation={[0, -1.8 * open, 0]}>
      <mesh position={[.73, 0, 0]}>
        <boxGeometry args={[1.46, .98, .11]} />
        <meshStandardMaterial color="#B5BEC3" metalness={.44} roughness={.31} />
      </mesh>
      <mesh position={[1.06, 0, .085]}>
        <cylinderGeometry args={[.12, .12, .08, 24]} />
        <meshStandardMaterial color="#A9EB6D" roughness={.38} />
      </mesh>
    </group>
    <mesh position={[.91, -.14, 0]}>
      <boxGeometry args={[.69, .22, .73]} />
      <meshStandardMaterial color="#687582" metalness={.28} roughness={.38} />
    </mesh>
    {Array.from({length:10}, (_, i) => {
      const moving = i >= 8;
      const x = -.95 + .25 * (i % 5);
      const z = i < 5 ? -.15 : .14;
      const p = moving ? transfer : 0;
      return <mesh key={i} position={[lerp(x, i === 8 ? .78 : 1.04, p),
        .015 + .44 * Math.sin(Math.PI * p), lerp(z, 0, p)]}>
        <cylinderGeometry args={[.105, .105, .14, 24]} />
        <meshStandardMaterial color={moving ? '#A9EB6D' : '#EDF0F2'} roughness={.32} metalness={.38} />
      </mesh>;
    })}
  </group>;
}
