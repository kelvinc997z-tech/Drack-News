import React from 'react';
const Box=({x=0,y=0,z=0,w,h,c,r=0}:{x?:number,y?:number,z?:number,w:number,h:number,c:string,r?:number})=>
 <mesh position={[x,y,z]} rotation={[0,0,r]}><boxGeometry args={[w,h,.105]}/><meshStandardMaterial color={c}/></mesh>;
export function Calendar({progress,warning=false}:{progress:number,warning?:boolean}){
 return <group>
 <Box w={2.74} h={2.04} c="#162e43"/>
 <Box z={.11} w={2.64} h={1.94} c="#fff6df"/>
 <Box z={.22} y={.74} w={2.66} h={.48} c="#cd2234"/>
 {[-.87,.87].map(x=><mesh key={x} position={[x,.97,.16]} rotation={[0,Math.PI/2,0]}><torusGeometry args={[.24,.054,12,36]}/><meshStandardMaterial color="#ffbc40" metalness={.45}/></mesh>)}
 {Array.from({length:6},(_,i)=>{
 const p=Math.min(1,Math.max(0,progress*6-i)),k=p*p*(3-2*p);
 return <group key={i} position={[(i%3-1)*.81,.105-.65*Math.floor(i/3),.22]}>
 <Box w={.71} h={.54} c="#c6d0d7"/>
 <group position={[0,0,.12+.17*Math.sin(k*Math.PI)]} rotation={[(1-k)*1.56,0,0]} scale={Math.max(.001,k)}>
 <Box w={.71} h={.54} c={warning?'#af232f':'#008268'}/>
 <Box x={-.106} y={-.055} z={.11} w={.175} h={.06} r={-.78} c="white"/>
 <Box x={.067} y={.007} z={.11} w={.35} h={.06} r={.82} c="white"/>
 </group></group>})}</group>
}
