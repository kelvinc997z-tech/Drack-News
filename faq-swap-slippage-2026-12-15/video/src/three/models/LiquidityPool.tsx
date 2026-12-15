import React from 'react';
import { eio, lerp, seg } from '../../kit';

type PoolProps = {
  elapsed: number;
  depleted?: boolean;
  exchanging?: boolean;
};

export const LiquidityPool: React.FC<PoolProps> = ({elapsed, depleted = false, exchanging = false}) => {
  const flow = eio(seg(elapsed, 0, 1.55));
  const shift = depleted ? 1 : exchanging ? flow : 0;
  return <group>
    <mesh rotation={[0,0,Math.PI / 2]} position={[0,.03,.02]}>
      <cylinderGeometry args={[.075,.075,1.64,24]} />
      <meshStandardMaterial color="#72867c" roughness={.48} metalness={.22} />
    </mesh>
    {[-.82,.82].map((x,index)=>{
      const level = index === 0 ? lerp(.52,.82,shift) : lerp(.82,.51,shift);
      const color = index === 0 ? '#87c9a1' : '#83a9dc';
      return <group key={x} position={[x,0,0]}>
        <mesh position={[0,-.07,0]}>
          <cylinderGeometry args={[.43,.43,.13,32]} />
          <meshStandardMaterial color="#566d65" roughness={.57} />
        </mesh>
        <mesh position={[0,level/2,0]}>
          <cylinderGeometry args={[.33,.33,level,32]} />
          <meshStandardMaterial color={color} roughness={.42} />
        </mesh>
        <mesh position={[0,.50,0]}>
          <cylinderGeometry args={[.38,.38,1.00,32,1,true]} />
          <meshStandardMaterial color="#d8efe5" transparent opacity={.31} depthWrite={false} />
        </mesh>
        <mesh rotation={[Math.PI/2,0,0]} position={[0,1,0]}>
          <torusGeometry args={[.38,.029,12,32]} />
          <meshStandardMaterial color="#b1c9bd" roughness={.42} />
        </mesh>
      </group>;
    })}
    {exchanging && <mesh position={[lerp(-.72,.72,flow),.96 + Math.sin(flow*Math.PI)*.29,.12]}>
      <cylinderGeometry args={[.17,.17,.065,24]} />
      <meshStandardMaterial color="#f1d38b" roughness={.35} metalness={.25} />
    </mesh>}
  </group>;
};
