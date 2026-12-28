// De tout près : le processeur demande, la mémoire vive répond. Le cache, tout contre lui, garde les réponses qui servent le plus. Le stockage est loin.
import * as A from '../atelier.mjs';import * as K from './pieces-machine.mjs';const {Q,boite,choix,mod,mur,cable,LY,rondes}=A,{floor,abs}=Math;
const F=9,Z=F+2,S=choix(1.7,1.15),CX=80,CY=choix(204,104),BY=choix(118,54),NB=choix(3,3),PB=choix(20,14),SB=choix(1.7,1.15),NT=32;
export default A.atelier({etats:4,suite:Array.from({length:NT},(_,i)=>floor(i/8)),ms:110,
 batir(M,e){K.plaque(M,F,24);K.puce(M,CX,CY,F,S,e,20);
  for(let i=0;i<NB;i++)K.barrette(M,22,138,BY-i*PB,F,SB,[3,5,2,4][(e+i)%4],40+i*2,7);
  // le cache : quatre petites cases collées au processeur
  const cx=CX+26*S+choix(10,7);for(let i=0;i<4;i++){const y=CY+choix(30,20)-i*choix(16,11),q=choix(12,8.6),on=(e+i)%4<2;M.solide(boite(cx-q/2,y-q,F,cx+q/2,y,F+choix(9,7)),({n,lum})=>on?[Q.cable,n[2]>.5?3:1+lum*1.4,n[2]>.5?0xffc070:0]:[Q.ardoise,n[2]>.5?3:lum*3],{grp:60+i});}
  // le stockage : une armoire basse de tiroirs, tout au bout
  if(A.PAVE)M.solide(boite(30,LY-44,F,130,LY-12,F+26),({X,Y,Z:z,n,lum})=>{const u=n[1]>.5?X-30:Y,v=F+26-z;if(n[2]>.5)return [Q.ardoise,mod(X-30,20)<1.2?1.4:3];if(n[1]>.5&&(mod(u,20)<1.4||mod(v,13)<1.2))return [Q.ardoise,.4];if(n[1]>.5&&mod(v,13)>5&&mod(v,13)<7&&abs(mod(u,20)-10)<4)return [Q.jaune,2];return [Q.ardoise,lum*3.4];},{grp:70});},
 poser:(M)=>[-1,0,1].map(k=>cable(M,[[CX+k*choix(18,12),CY-27*S,Z],[CX+k*choix(18,12),BY+choix(6,4),Z]],{epais:2})).concat(A.PAVE?[cable(M,[[CX,LY-44,Z],[CX,CY+27*S,Z]],{epais:2})]:[]),
 anime(mettre,t,C){const u=mod(t,8)/8;C.slice(0,3).forEach((c,i)=>{const v=mod(u+i*.33,1);K.courir(mettre,c,i%2?v*(c.long+10)-5:c.long+5-v*(c.long+10),5);});if(C[3])K.courir(mettre,C[3],t/NT*(C[3].long+10)-5,5);},
 lampes:()=>[{p:[[140,A.MY-10,170]],f:4.4,r:125}]});
