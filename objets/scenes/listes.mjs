// Un immeuble en coupe : la cage d'ascenseur et ses étages numérotés à partir de zéro, comme les places d'une liste.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,lettre,sprite}=A,{floor,abs,min,max}=Math;
const F=14,HE=choix(23,23),N=4,X0=62,X1=95,Y0=choix(82,22),Y1=choix(238,142),CA=choix(38,34),YC=choix(148,70),EP=2.4,ZT=F+N*HE;
const TEINT=[[Q.mur,3.6],[Q.sauge,3.6],[Q.brique,2.7],[Q.mur,4.4]];
// des étapes : 0 → 1 → 2 → 3 → 0
const ZS=[0,.5,1,1.5,2,2.5,3];
export default A.atelier({etats:7,suite:A.tenir_([0,8],[1,1],[2,7],[3,1],[4,7],[5,1],[6,8],[5,1],[4,1],[3,1],[2,1],[1,1]),ms:160,lune:true,
 batir(M,e){SOLS.signe(M,F,'listes');const et=ZS[e],ici=et===floor(et)?et:-1,OR=0xffd890;
  // le mur du fond, le mur de gauche, les planchers
  M.solide(boite(X0,Y0,F,X0+3,Y1,ZT),({Y,Z,n,lum})=>{const l=min(N-1,floor((Z-F)/HE)),cage=Y>YC-CA/2&&Y<YC+CA/2;if(n[0]<.5)return [Q.brique,lum*3.6];if(cage)return [Q.ardoise,mod(Z,6)<1?.6:1.2];const g=l===ici;const T=TEINT[l],z=mod(Z-F,HE);if(l>0&&z>8&&z<19&&[Y0+22,Y1-20,Y0+44].slice(0,choix(3,2)).some(c=>abs(Y-c)<6))return [Q.mer,abs(mod(Y-Y0,22))<1?3:6];return [T[0],T[1]-(z<3?1:0),g?0xe8b070:0];},{grp:10});
  M.solide(boite(X0,Y0,F,X1,Y0+3,ZT),({X,Z,n,lum})=>n[1]>.5?[TEINT[min(N-1,floor((Z-F)/HE))][0],2.4]:[Q.brique,lum*3.6],{grp:10});
  for(let i=0;i<=N;i++){const z=F+i*HE;for(const [a,b] of [[Y0,YC-CA/2],[YC+CA/2,Y1]])M.solide(boite(X0,a,z-(i?EP:0),X1,b,z+(i?0:.8)),({X,Y,n,lum})=>n[2]>.5?(i===N?[Q.ardoise,mod(X,12)<1||mod(Y,12)<1?2:3]:[Q.parquet,mod(X,5)<1?2.4:3.4]):[Q.blanc,lum*4],{grp:12+i*2,sansOmbre:i===N});}
  M.solide(boite(X0,YC-CA/2,ZT-EP,X1,YC+CA/2,ZT+7),mur('ardoise',3.6),{grp:22});
  // la cage : deux montants, le numéro de chaque étage sur la tranche
  for(const y of [YC-CA/2-3,YC+CA/2])M.solide(boite(X1-4,y,F,X1,y+3,ZT),mur('acier',3.6),{grp:24});
  for(let i=0;i<N;i++){const z=F+i*HE,on=i===ici,y=YC-CA/2-5;M.solide(boite(X1-1,y-14,z+3,X1+1,y,z+18),({Y,Z,n,lum})=>n[0]>.5?(lettre(String(i),y-Y-4,z+18-Z-2.5,2)?(on?[Q.cable,3,0xfff0b0]:[Q.blanc,4]):[Q.roc,.6]):[Q.roc,lum*2],{grp:30+i});}
  // la cabine
  const z=F+et*HE+1;M.solide(boite(X0+4,YC-CA/2+3,z,X1-3,YC+CA/2-3,z+1.6),mur('acier',3),{grp:40});M.solide(boite(X0+4,YC-CA/2+3,z,X0+6,YC+CA/2-3,z+19),()=>[Q.jaune,3,0xffe2a0],{grp:40});M.solide(boite(X0+4,YC-CA/2+3,z,X1-3,YC-CA/2+5,z+19),({n})=>[Q.jaune,2,0xe8b868],{grp:40});M.solide(boite(X0+4,YC-CA/2+3,z+19,X1-3,YC+CA/2-3,z+20.4),mur('rouge',4),{grp:41});
  M.cabine=z;A.corpsOmbre(M,[(X0+X1)/2+4,YC+1,z+1.6],15);
  // les locataires d'un étage : un meuble chacun
  const m=(x,y,l,L,z0,h,r,k=4)=>M.solide(boite(x,y,z0,x+l,y+L,z0+h),mur(r,k),{});const G=Y1-choix(44,30),z1=F+HE,z2=F+2*HE,z3=F+3*HE;
  m(X0+8,G,13,choix(30,22),F+.8,8,'noyer');m(X0+10,G+4,8,8,F+8.8,5,'vert',3.4);m(X0+6,G,12,choix(32,22),z1,6,'pull');m(X0+3,G,5,choix(32,22),z1,11,'pull');m(X0+7,G+4,12,choix(24,16),z2,7,'jaune',3.4);m(X0+5,G+2,15,choix(28,20),z3,5,'mer',5);m(X0+4,G+2,6,choix(28,20),z3,8,'blanc');
  if(A.PAVE){m(X0+6,Y0+10,12,22,z1,12,'noyer');m(X0+14,Y0+12,14,16,z2,8,'sauge');m(X0+6,Y0+8,10,26,z3,10,'cuivre',3);m(X0+8,Y0+10,13,24,F+.8,7,'cuivre',3);}
 },
 poser(M,e){A.equipier(M,[(X0+X1)/2+4,YC+1,M.cabine+1.6],{cheveux:['chatain',2],peau:'peauA'});},
 lampes:(e)=>{const z=F+ZS[e]*HE;return [{p:[[X1-6,YC,z+15]],f:1.5,r:40},{p:[[X1-8,choix(Y0+26,Y0+12),F+Math.round(ZS[e])*HE+18]],f:1,r:38}];}});
