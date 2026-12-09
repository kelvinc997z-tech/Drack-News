import React from 'react';

export type FedModelName = 'prism' | 'banks' | 'bridge' | 'coin';

const green = '#4ed958';
const silver = '#c1ced6';

export function FedModel({ kind, progress = 1, cover = false }: { kind: FedModelName; progress?: number; cover?: boolean }) {
  if (kind === 'prism') {
    return <group rotation={[.12, -.1, 0]}>
      <mesh rotation={[0, 0, .18]}><torusGeometry args={[1.03, .12, 14, 54, Math.PI]} />
        <meshStandardMaterial color={cover ? "#456756" : silver} metalness={cover ? .26 : .63} roughness={.23} />
      </mesh>
      {[.47, .77, 1.07, 1.37, 1.67, 1.97, 2.27, 2.57].map(theta =>
        <mesh key={theta} position={[Math.cos(theta) * .88, Math.sin(theta) * .88, .11]} rotation={[0, 0, theta]}>
          <boxGeometry args={[.13, .031, .04]} /><meshStandardMaterial color="#dae8e3" />
        </mesh>)}
      <group rotation={[0, 0, -.73 * progress]}>
        <mesh position={[-.21, .5, .16]} rotation={[0, 0, .35]}>
          <boxGeometry args={[.075, .93, .07]} /><meshStandardMaterial color={green} emissive="#1d8b28" emissiveIntensity={.65} />
        </mesh>
      </group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[.23, .26, .26, 32]} />
        <meshStandardMaterial color="#24462c" metalness={.4} />
      </mesh>
    </group>;
  }

  if (kind === 'banks') return <group>
    {[-.61, .61].map((x, index) => <group key={x} position={[x, 0, index * .18]}>
      <mesh position={[0, -.42, 0]}><boxGeometry args={[.99, .17, .63]} /><meshStandardMaterial color="#27333a" /></mesh>
      {[-.32, 0, .32].map(offset => <mesh key={offset} position={[offset, -.09, 0]}>
        <boxGeometry args={[.16, .63, .35]} /><meshStandardMaterial color={silver} metalness={.52} roughness={.25} />
      </mesh>)}
      <mesh position={[0, .32, 0]}><boxGeometry args={[.9, .16, .62]} /><meshStandardMaterial color={green} /></mesh>
    </group>)}
    <mesh position={[-.57 + 1.14 * progress, .57, .05]} rotation={[.3, .2, progress * 2]}>
      <boxGeometry args={[.28, .11, .34]} /><meshStandardMaterial color={silver} metalness={.76} roughness={.2} />
    </mesh>
  </group>;

  if (kind === 'bridge') return <group>
    {[-.76, -.34, .08, .5, .92].map((x, i) => <mesh key={x} position={[x, -.39 + i * .13, 0]}>
      <boxGeometry args={[.35, .13, 1.03]} /><meshPhysicalMaterial color={i === 4 ? green : silver} metalness={.52} roughness={.23} clearcoat={.79} />
    </mesh>)}
    <mesh position={[-.75 + progress * 1.67, -.11 + .53 * progress, .05]}>
      <octahedronGeometry args={[.21, 0]} /><meshStandardMaterial color={green} emissive="#24712a" emissiveIntensity={.5} />
    </mesh>
  </group>;

  return <group rotation={[.1, .24, 0]}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[.81, .81, .23, 48]} /><meshPhysicalMaterial color="#dfa944" metalness={.72} roughness={.23} clearcoat={.64} />
    </mesh>
    <mesh position={[0, 0, .14]}><torusGeometry args={[.63, .03, 10, 48]} /><meshStandardMaterial color="#795522" /></mesh>
    <mesh position={[0, 0, .17]} rotation={[0, 0, .4 + progress * .5]}><octahedronGeometry args={[.44, 0]} /><meshStandardMaterial color="#704d24" metalness={.52} /></mesh>
  </group>;
}
