import React from 'react';

export type ObjectName = 'prism' | 'signature' | 'key' | 'shield';

export function QuantumObject({ kind, progress = 1 }: { kind: ObjectName; progress?: number }) {
  const lime = '#a9f456';
  const glass = '#a1caf2';
  if (kind === 'prism') return <group>
    <mesh rotation={[.15, .72, .35]}>
      <octahedronGeometry args={[.88, 0]} />
      <meshPhysicalMaterial color={glass} metalness={.52} roughness={.18} clearcoat={.85} />
    </mesh>
    {[0, 1, 2].map((index) => <mesh key={index} rotation={[index * 1.03, progress * .7, index * .6]}>
      <torusGeometry args={[1.14 + index * .1, .021, 10, 52]} />
      <meshStandardMaterial color={lime} emissive={lime} emissiveIntensity={.45} />
    </mesh>)}
  </group>;

  if (kind === 'signature') return <group rotation={[.12, -.2, -.1]}>
    <mesh>
      <boxGeometry args={[1.53, 1.82, .13]} />
      <meshPhysicalMaterial color={glass} roughness={.22} metalness={.51} clearcoat={.8} />
    </mesh>
    {[.68, .48, .22, -.53].map((y, index) => <mesh key={y} position={[-.07, y, .08]}>
      <boxGeometry args={[1 - index * .12, .06, .04]} />
      <meshStandardMaterial color="#142532" />
    </mesh>)}
    <mesh position={[.25, -.45, .15]} rotation={[0, 0, -.52]}>
      <torusGeometry args={[.3, .052, 12, 42, Math.PI * 1.7]} />
      <meshStandardMaterial color={lime} emissive={lime} emissiveIntensity={.35} />
    </mesh>
  </group>;

  if (kind === 'key') return <group rotation={[.13, .1, -.52]}>
    <mesh position={[-.68, 0, 0]}>
      <torusGeometry args={[.44, .1, 14, 6]} />
      <meshPhysicalMaterial color={glass} roughness={.19} metalness={.65} clearcoat={.9} />
    </mesh>
    <mesh position={[.33, 0, 0]}>
      <boxGeometry args={[1.36, .19, .17]} /><meshStandardMaterial color={glass} metalness={.61} />
    </mesh>
    {[.56, .89].map((x) => <mesh key={x} position={[x, -.155, 0]}>
      <boxGeometry args={[.15, .26, .17]} /><meshStandardMaterial color={lime} metalness={.36} />
    </mesh>)}
  </group>;

  return <group rotation={[.18, -.34, .06]}>
    <mesh scale={[.91, 1.03, .27]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial color="#243b50" metalness={.52} roughness={.25} clearcoat={.85} />
    </mesh>
    <mesh position={[0, .05, .31]} rotation={[0, 0, Math.PI / 6]}>
      <torusGeometry args={[.5, .038, 10, 6]} />
      <meshStandardMaterial color={lime} emissive={lime} emissiveIntensity={.5} />
    </mesh>
  </group>;
}
