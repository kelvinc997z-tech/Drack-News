import React from 'react';
import { eio, lerp, seg } from '../../kit';

type LedgerStackProps = {
  count: number;
  time: number;
  color: string;
};

export const LedgerStack: React.FC<LedgerStackProps> = ({count,time,color}) => (
  <group>
    <mesh position={[0,-.13,0]}>
      <boxGeometry args={[.92,.14,.92]} />
      <meshStandardMaterial color="#566d66" roughness={.62} />
    </mesh>
    {Array.from({length:count},(_,i)=>{
      const settle=eio(seg(time,i*.05,.85+i*.075));
      return <mesh key={i} position={[0,lerp(.77,0,settle)+i*.075,0]}>
        <cylinderGeometry args={[.35,.35,.062,24]} />
        <meshStandardMaterial color={color} roughness={.42} metalness={.18} />
      </mesh>;
    })}
  </group>
);
