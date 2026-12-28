// Un badge de travail : une photo, un nom, un cordon. Son voyant s'allume quand il est accepté.
import * as A from '../atelier.mjs';const {Q,boite,barre,mod,SOLS,mur}=A,{abs,hypot}=Math;
const Y0=42,Y1=118,X=78,H=92;
export default A.atelier({etats:2,suite:A.tenir_([1,8],[0,5]),ms:240,
 batir(M,e){const F=SOLS.signe(M,9,'partie-metiers'),z0=F+4,z1=z0+H,my=(Y0+Y1)/2;
  M.solide(boite(X-18,Y0+12,F,X+12,Y1-12,F+6),mur('ardoise',3.6),{grp:5});
  M.solide(boite(X-7,Y0,z0,X,Y1,z1),({Y,Z,n,lum})=>{const u=Y1-Y,v=z1-Z,W=Y1-Y0;if(n[0]<.5)return [Q.blanc,lum*4.4];if(v<20){if(v>5&&v<9&&abs(u-W/2)<10)return [Q.noir,0];return [Q.jaune,3];}if(v<21.4)return [Q.cuivre,2];
    const a=u-W/2,b=v-44;if(abs(a)<18&&b>-18&&b<20){if(hypot(a,b+5)<7.4&&!(b<-7))return [Q.peauB,3.4];if(hypot(a,b+6)<8.8&&b<0)return [Q.terre,1.6];if(b>5&&hypot(a*.8,b-20)<13)return [Q.mer,3];return [Q.ecran,3.8];}
    if(v>70&&v<74&&abs(a)<24)return [Q.roc,1];if(v>78&&v<80&&abs(a)<15)return [Q.ardoise,3.4];if(hypot(u-W+9,v-83)<3.6)return e?[Q.vert,3.2,0xa0ffc0]:[Q.ardoise,2.4];return [Q.blanc,4.7];},{grp:10});
  // le cordon, en boucle, retombe derrière la carte
  for(const s of [-1,1]){const L=[[0,0],[9,12],[17,26],[19,38],[12,46],[0,49]];for(let i=1;i<L.length;i++)barre(M,[X-4-i,my+s*L[i-1][0],z1+L[i-1][1]],[X-5-i,my+s*L[i][0],z1+L[i][1]],2.1,mur('rouge',4),20+s);}
  M.solide(boite(X-6,my-7,z1-3,X+1.6,my+7,z1+5),mur('acier',4),{grp:24});},
 lampes:()=>[{p:[[165,64,140]],f:4.8,r:120}]});
