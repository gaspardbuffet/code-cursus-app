// Trois contrôles à la suite : passer la porte, montrer qui l'on est, puis n'ouvrir que ce qui est permis. Chaque feu passe au vert à son tour.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,LY,lettre,poserGens,enPied,GENS}=A,{floor,abs,hypot,max,min}=Math;
const F=8,YS=choix([246,160,74],[124,80,36]),XA=30,XB=128,XC=choix(80,80),H=56;
GENS.karim={...GENS.paul,peau:['peauB',3],teint:'hale',cheveux:['roc',1],haut:['jaune',2],raies:false,barbe:false};
const PAS_=[.1,.25,.5,.75,.1,.35,.6,.85,.1];
const POS=choix([288,266,226,204,182,140,118,96,44],[148,142,110,102,96,66,60,54,16]);
export default A.atelier({etats:9,suite:A.tenir_([0,8],[1,4],[2,3],[3,1],[4,4],[5,3],[6,1],[7,4],[8,10]),debut:choix(19,0),ms:170,
 batir(M,e){SOLS.signe(M,F,'comptes');const ouv=[e>=1&&e<3,e>=4&&e<6,e>=7];
  M.solide(boite(XC-16,8,F,XC+16,LY-8,F+.8),({X,Y,n})=>[Q.pull,abs(X-XC)>14?1.4:2.4],{grp:9,sol:1});
  A.corpsOmbre(M,[XC,POS[e],F+.8],50);
  YS.forEach((y,i)=>{const g=20+i*8,on=ouv[i],vu=e>=[1,4,7][i];const pil=(x0,x1)=>M.solide(boite(x0,y-7,F,x1,y+7,F+H),({X,Y,Z,n,lum})=>{const v=F+H-Z;if(n[2]>.5)return [Q.blanc,4.4];return [Q.blanc,lum*(v>H-6?3.4:4.6)];},{grp:g});pil(XA+14,XA+26);pil(XB-24,XB-12);
   M.solide(boite(XA+10,y-9,F+H,XB-8,y+9,F+H+14),({X,Y,Z,n,lum})=>{const u=X-XA-10,v=F+H+14-Z;if(n[1]>.5){const w=XB-XA-18,a=u-w/2;if(v>2&&v<12){if(i===0){if(abs(a)<8&&abs(v-7)<4)return mod(floor((v-3)/2),2)?(mod(a+20,6)<1?[Q.brique,1]:[Q.brique,3]):(mod(a+23,6)<1?[Q.brique,1]:[Q.brique,3]);}if(i===1){if(hypot(a,v-5)<2.4||(v>7&&v<11&&abs(a)<4.4))return [Q.blanc,5];}if(i===2){if(hypot(a+4,v-7)<2.6&&hypot(a+4,v-7)>1||(abs(v-7)<.8&&a>-2&&a<7)||(a>4&&a<6.6&&v>7&&v<10&&mod(a,2)<1))return [Q.jaune,3];}}return [Q.roc,1.6];}if(n[0]>.5){const a=hypot(Y-y,v-7);return a<4.4?(vu?[Q.vert,2.6,0x86f0b4]:[Q.rouge,2.6,0xff6a4a]):[Q.roc,2.4];}return [Q.roc,lum*3];},{grp:g+1});
   // les deux battants, vitrés
   const lg=(XB-24-XA-26)/2,o=on?lg-3:0;for(const s of [0,1]){const x0=s?XB-24-lg+o:XA+26,x1=s?XB-24:XA+26+lg-o;M.solide(boite(x0,y-1.4,F+1,x1,y+1.4,F+H-8),({X,Z,n,lum})=>n[1]>.5?(X<x0+1.6||X>x1-1.6||Z<F+3||Z>F+H-10?[Q.acier,2]:[Q.mer,mod(X+Z,17)<4?5:4]):[Q.acier,3.4],{grp:g+2+s});}});},
 poser(M,e){poserGens(M,[XC,POS[e],F+.8],enPied('karim',PAS_[e],A.CAP_HD,{ech:.8}),{avance:2});},
 lampes:()=>[{p:YS.map(y=>[XB+16,y-20,F+100]),f:choix(7,5),r:75,blanc:true}]});
