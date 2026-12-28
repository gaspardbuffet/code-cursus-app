// De tout près : le plateau du système. Chaque application a sa zone, et une seule est levée à la fois. Pour toucher au matériel, elle passe par le guichet.
import * as A from '../atelier.mjs';import * as K from './pieces-machine.mjs';const {Q,boite,choix,mod,mur,cable,LY,rondes}=A,{floor,abs,PI}=Math;
const F=9,Z=F+2,X=choix(80,72),Y=choix(206,88),R=choix(72,62),NT=36;
export default A.atelier({etats:3,suite:Array.from({length:NT},(_,i)=>floor(i/12)),ms:120,
 batir(M,e){K.plaque(M,F,24);K.manege(M,X,Y,F,R,e,PI*.25,20);
  // le guichet, et derrière lui trois matériels : le micro, l'appareil photo, le disque
  if(A.PAVE){const y=100,t=K.TUILES[e];for(const a of [28,120])M.solide(boite(a,y-6,F,a+12,y+6,F+54),mur('acier',4),{grp:50});M.solide(boite(24,y-7,F+54,136,y+7,F+66),({X:x,Z:z,n,lum})=>n[0]>.5||n[1]>.5&&abs(x-80)<20&&abs(z-F-60)<3?[Q[t[0]],t[1],t[2]]:[Q.acier,lum*4],{grp:51});
   [[30,'rouge'],[80,'jaune'],[130,'acier']].forEach(([x,r],i)=>{const on=i===e,y2=42;M.extrude(rondes(x-19,y2-19,x+19,y2+19,6),F,F+(on?16:8),({n,lum})=>[Q.ardoise,n[2]>.5?(on?4:2.4):lum*3],{grp:60+i});M.solide(boite(x-18,y2-18,F,x+18,y2+18,F+(on?16:8)),()=>[0,0],{invisible:true});const z=F+(on?16:8);
    if(i===0){M.solide(A.fut(x,y2,3,3,z,z+12,12),mur('acier',4),{grp:70});A.boule(M,x,y2,z+20,[8,8,10],({lum,Z:q})=>[Q.rouge,lum*3.6-(mod(q,3)<1?.8:0)],{grp:71});}
    if(i===1){M.solide(boite(x-9,y2-13,z,x+9,y2+13,z+18),mur('roc',3.4),{grp:72});M.solide(A.rondinX(y2,x+9,x+16,z+9,7.4,20),({Y:a,Z:b,n,lum})=>{const d=Math.hypot(a-y2,b-z-9);return n[0]>.5?(d<4?[Q.mer,d<2?5:3]:[Q.acier,3]):[Q.acier,lum*3];},{grp:73});}
    if(i===2)for(let k=0;k<3;k++)M.solide(A.fut(x,y2,14,14,z+k*7,z+k*7+5.4,28),mur('mer',5),{grp:74+k});});}},
 poser:(M)=>A.PAVE?[30,80,130].map(x=>cable(M,[[80,Y-R-4,Z],[80,76,Z],[x,76,Z],[x,62,Z]].filter((p,i)=>x!==80||i!==2),{epais:2})):[],
 anime(mettre,t,C){const e=floor(t/12),u=mod(t,12)/12;C.forEach((c,i)=>{if(i!==e)K.courir(mettre,c,-20);});if(C[e])K.courir(mettre,C[e],u*(C[e].long+10)-5);},
 lampes:()=>[{p:[[140,A.MY-10,175]],f:4.6,r:130}]});
