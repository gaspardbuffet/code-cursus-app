// Les objets des montages électriques : une pile, un interrupteur à levier et une ampoule. Les mêmes dans toutes les images de l'étape « circuit ».
import * as P from './pieces-objets.mjs';const {ic,mot}=P,{cos,sin,PI,abs,max,floor}=Math;
export const JAUNEF=0xffe07a;
/** une pile plate, debout : deux languettes de laiton sur le dessus */
export const pile=(k,x,y,z=0,q=1)=>{const w=24*q,h=26*q,p=11*q;k.b(x-p/2,y-w/2,z,x+p/2,y+w/2,z+h,['mer',2.8],{face:(u,v)=>v<h*.2?['jaune',2.8]:ic(k,'eclair',u,v,w/2,h*.6,w*.4)?['jaune',3,JAUNEF]:null});for(const s of [-1,1])k.b(x-2.4*q,y+s*w*.27-1,z+h,x+2.4*q,y+s*w*.27+1,z+h+5*q,['jaune',2.6]);};
/** un interrupteur à levier, couché le long de y. on : la lame touche les deux bornes. nom : ce qui s'écrit devant */
export const levier=(k,x,y,z,on,{l=30,nom=null}={})=>{k.r(x-8,y-l/2,z,x+8,y+l/2,z+5,2,['noyer',3.2]);if(nom!==null)k.b(x+7.6,y-l/2+3,z+.4,x+8.6,y+l/2-3,z+4.8,['noyer',3]);const a=l*.34,g=k.M.g++;for(const s of [-1,1])k.b(x-2.6,y+s*a-1.6,z+5,x+2.6,y+s*a+1.6,z+10,['jaune',2.6],{g});
  // la charnière est à gauche, la poignée à droite
  const t=on?0:PI*.27,L=2*a+4,e=[x,y+a-L*cos(t),z+9.4+L*sin(t)],f=[x,y+a-(L+8)*cos(t),z+9.4+(L+8)*sin(t)];k.l([x,y+a,z+9.4],e,1.3,['acier',4]);k.l(e,f,2.3,['rouge',3,on?P.ROUGE:0]);};
/** une ampoule sur son culot, avec son halo de verre */
export const lampe=(k,x,y,z,r,on)=>{k.r(x-r*.95,y-r*.95,z,x+r*.95,y+r*.95,z+4,2,['noyer',3.2]);k.f(x,y,r*.5,r*.5,z+4,z+4+r*.75,['acier',2.8],{n:12});k.f(x,y,r*.5,r*.8,z+4+r*.75,z+4+r*1.2,on?['jaune',3.2,JAUNEF]:['ardoise',3.4],{n:16});k.o(x,y,z+4+r*1.9,r,on?['jaune',3.6,JAUNEF]:['ardoise',3.8]);};
