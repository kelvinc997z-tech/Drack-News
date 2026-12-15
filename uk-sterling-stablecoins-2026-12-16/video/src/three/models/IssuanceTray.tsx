import React from 'react';

const slots = [-.88, -.29, .29, .88];

export function IssuanceTray({fill = 1, flight = 0, receiver = false}: {fill?: number; flight?: number; receiver?: boolean}) {
  return <group rotation={[-.05, -.23, 0]}>
    <mesh>
      <boxGeometry args={[2.66, .18, 1.12]} />
      <meshStandardMaterial color="#697176" metalness={.35} roughness={.32} />
    </mesh>
    {receiver && <mesh position={[1.62, 0, 0]}>
      <boxGeometry args={[.49, .21, .79]} />
      <meshStandardMaterial color="#48515C" metalness={.32} roughness={.48} />
    </mesh>}
    {slots.map((x, index) => {
      const progress = Math.max(0, Math.min(1, 4 * fill - index));
      const last = index === slots.length - 1;
      return <group key={x} position={[x, .10, 0]}>
        <mesh>
          <boxGeometry args={[.49, .045, .82]} />
          <meshStandardMaterial color="#353D44" roughness={.55} />
        </mesh>
        {progress > 0 && <mesh position={[last ? .7 * flight : 0, .085 + (1 - progress) * .54 + (last ? .38 * Math.sin(Math.PI * flight) : 0), 0]}>
          <cylinderGeometry args={[.22, .22, .12, 40]} />
          <meshStandardMaterial color={last ? '#A9EB6D' : '#DDE5E5'} metalness={.4} roughness={.35} />
        </mesh>}
      </group>;
    })}
  </group>;
}
