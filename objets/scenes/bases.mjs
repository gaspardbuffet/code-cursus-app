// Deux clientes, un seul nom : un casier par numéro rend l'erreur impossible. Chaque colis, son numéro, sa case.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,lettre}=A,{floor,abs}=Math;
const F=7,NC=choix(5,3),NL=3,LC=choix(38,38),HC=29,X0=16,X1=50,Y0=choix(60,18),Y1=Y0+NC*LC+4,H=NL*HC+4,PLEIN=choix([1,0,1,1,0,1,0,1,0,1,1,1,0,1,1],[1,0,1,0,1,0,1,1,0]),BON=choix([12,4],[5,3]);
const num=(i)=>String(i+1).padStart(2,'0');
const colis=(M,x,y,z,l,h,n,g,r='parquet',b=2)=>{M.solide(boite(x,y,z,x+l,y+l,z+h),({X,Y,Z,n:m,lum})=>{const u=y+l-Y,v=z+h-Z;if(m[2]>.5)return abs(X-x-l/2)<1.6?[Q.jaune,2.6]:[Q[r],3.6];if(m[0]>.5&&n&&u>l/2-7&&u<l/2+7&&v>4&&v<13)return lettre(n,u-l/2+3.5,v-6)?[Q.roc,0]:[Q.blanc,4.4];if(abs((m[0]>.5?Y-y:X-x)-l/2)<1.6&&v<5)return [Q.jaune,lum*3];return [Q[r],lum*4.4];},{grp:g});};
export default A.atelier({etats:3,suite:A.tenir_([0,10],[1,14],[2,14]),debut:12,ms:140,
 batir(M,e){SOLS.signe(M,F,'bases');
  // le casier
  M.solide(boite(X0,Y0,F,X0+2,Y1,F+H),mur('noyer',2.4),{grp:10});for(let c=0;c<=NC;c++)M.solide(boite(X0,Y0+c*LC,F,X1,Y0+c*LC+4,F+H),({n,lum})=>[Q.noyer,n[2]>.5?4:lum*4],{grp:10});for(let l=0;l<=NL;l++)M.solide(boite(X0,Y0,F+l*HC,X1,Y1,F+l*HC+4),({X,Y,Z,n,lum})=>{if(n[0]>.5&&l<NL+1){const c=NC-1-floor((Y-Y0)/LC),u=mod(Y1-Y,LC);return [Q.noyer,lum*4.4];}return [Q.noyer,n[2]>.5?4:lum*4];},{grp:10});
  for(let l=0;l<NL;l++)for(let c=0;c<NC;c++){const i=l*NC+c,z=F+(NL-1-l)*HC+4,y1=Y1-4-c*LC,on=e&&i===BON[e-1];
   if(PLEIN[i]&&!BON.includes(i))colis(M,X0+7,y1-30+floor(hash(i,1)*5),z,20,12+floor(hash(i,2)*3)*2,'',30+i,i%3?'parquet':'cuivre');
   M.solide(boite(X1-1,y1-LC/2-7,z+HC-5,X1+1,y1-LC/2+11,z+HC+3),({Y,Z,n,lum})=>n[0]>.5?(lettre(num(i),y1-LC/2+11-Y-5,z+HC+3-Z-1.6)?[Q.roc,0]:on?[Q.cable,3,0xfff0b0]:[Q.blanc,3.6]):[Q.blanc,lum*4],{grp:60+i});
   if(on)M.solide(boite(X0+2,y1-LC+5,z,X0+3,y1-1,z+HC-5),()=>[Q.jaune,3,0xffd890],{grp:90});}
  // le comptoir bas, la théière et les deux colis
  const cy=choix([[196,num(BON[0])],[126,num(BON[1])]],[[92,num(BON[0])],[44,num(BON[1])]]);M.solide(boite(98,choix(92,16),F,142,choix(236,134),F+22),({X,Y,n,lum,Z})=>n[2]>.5?[Q.noyer,4]:n[0]>.5&&mod(Y,36)<1?[Q.noyer,1.6]:[Q.noyer,lum*3.6],{grp:20});
  cy.forEach(([y,n],i)=>{const h=e===i+1?4:0;colis(M,107,y,F+22+h,26,20,n,22+i,'parquet');});
  if(A.PAVE){const x=120,y=170,z=F+22;M.solide(fut(x,y,6,9.6,z,z+6,18),mur('mer',5),{grp:40});M.solide(fut(x,y,9.6,6,z+6,z+13,18),mur('mer',5.4),{grp:40});M.solide(fut(x,y,2,1.4,z+13,z+16,10),mur('mer',6),{grp:41});A.barre(M,[x+3,y-6,z+4],[x+5,y-14,z+11],1.5,mur('mer',5),42);}},
 lampes:(e)=>[{p:[[130,A.MY-30,170]],f:4.2,r:110}]});
