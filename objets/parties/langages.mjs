// Deux bulles de dialogue : une question en code, une réponse.
import * as A from '../atelier.mjs';const {Q,boite,SOLS,mur}=A,{hypot,abs,max}=Math;
const signe=(u,v,x)=>{const d=abs(v);return x==='<'?abs(u-d)<2.6&&d<11:x==='>'?abs(u-11+d)<2.6&&d<11:abs(u-5.5+v*.42)<2.4&&d<14;};
export default A.atelier({etats:4,suite:A.tenir_([0,10],[1,2],[2,2],[3,4]),ms:170,
 batir(M,e){const F=SOLS.signe(M,9,'partie-langages');
  const bulle=(x,y0,y1,z0,z1,r,m,g,q)=>{const c=(y1+y0)/2;for(const [a,b] of [[0,6],[3,3],[6,0]])M.solide(boite(x-14,y0+a,z0+b,x,y1-a,z1-b),(E)=>E.n[0]>.5?m(y1-E.Y,z1-E.Z):[Q[r],E.lum*4],{grp:g});for(let i=0;i<5;i++)M.solide(boite(x-14,q-(i<5?10-i*2:0),z0-3*(i+1),x,q,z0-3*i+.1),mur(r,3.8),{grp:g});};
  bulle(74,34,142,F+38,F+100,'vert',(u,v)=>{const a=u-54,b=v-31;return signe(a+33,b,'<')||signe(a+5.5,b,'/')||signe(a-22,b,'>')?[Q.blanc,5]:[Q.vert,3];},10,126);
  bulle(98,18,80,F+15,F+52,'jaune',(u,v)=>{for(let i=0;i<3;i++)if(hypot(u-15-i*16,v-18.5+(e===i+1?3:0))<4.6)return [Q.roc,1];return [Q.jaune,3];},20,38);},
 lampes:()=>[{p:[[165,64,140]],f:4.8,r:120}]});
