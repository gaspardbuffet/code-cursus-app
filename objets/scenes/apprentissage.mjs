// Deux cageots déjà triés servent d'exemples. La machine n'a reçu aucune règle : elle pèse un fruit nouveau et le compare à ce qu'elle a vu.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,boule,rondinX,barre}=A,{floor,abs,hypot,PI,sin,cos,atan2}=Math;
const F=9,YA=choix(222,120),YB=choix(98,42),YS=choix(160,82),XS=choix(82,56),XC=choix(76,102);
const citron=(M,x,y,z,g,r=6.4,t=0)=>{const l=[r*1.05,r*1.5,r];boule(M,x,y,z,l,({lum,X,Y,Z})=>[Q.jaune,abs(Y-y)>l[1]*.86?1.6:lum*3.2+.2],{grp:g});};
const pample=(M,x,y,z,g,r=10)=>boule(M,x,y,z,r,({lum})=>[Q.cable,.7+lum*1.5+.25],{grp:g});
const cageot=(M,x,y,l,w,g)=>{const h=17;M.solide(boite(x-l/2,y-w/2,F,x+l/2,y+w/2,F+2),mur('parquet',3.4),{grp:g});const p=({Z,n,lum})=>mod(Z-F,8)<1.4?[Q.noyer,.6]:[Q.parquet,lum*4.4];M.solide(boite(x-l/2,y-w/2,F,x-l/2+2,y+w/2,F+h),p,{grp:g+1});M.solide(boite(x-l/2,y-w/2,F,x+l/2,y-w/2+2,F+h),p,{grp:g+1});return ()=>{M.solide(boite(x+l/2-2,y-w/2,F,x+l/2,y+w/2,F+h),p,{grp:g+2});M.solide(boite(x-l/2,y+w/2-2,F,x+l/2,y+w/2,F+h),p,{grp:g+2});};};
export default A.atelier({etats:5,suite:A.tenir_([0,6],[1,1],[2,1],[3,1],[4,18],[3,1],[1,1]),debut:14,ms:150,
 batir(M,e){SOLS.signe(M,F,'apprentissage');const l=choix(76,52),w=choix(76,54);
  let f=cageot(M,XC,YA,l,w,20);{const nx=choix(4,3),ny=choix(3,2),px=(l-6)/nx,py=(w-6)/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)citron(M,XC-l/2+3+px*(i+.5),YA-w/2+3+py*(j+.5),F+10+hash(i,j)*2,100+i*9+j);if(A.PAVE)for(let i=0;i<3;i++)for(let j=0;j<2;j++)citron(M,XC-26+i*18+9,YA-12+j*24,F+20+hash(i,j,4)*2,140+i*9+j);else citron(M,XC,YA,F+21,140);}f();
  f=cageot(M,XC,YB,l,w,30);{const nx=choix(3,2),r=choix(11.4,11.6),p=(l-5)/nx;for(let i=0;i<nx;i++)for(let j=0;j<nx;j++)pample(M,XC-l/2+2.5+p*(i+.5),YB-w/2+2.5+(w-5)/nx*(j+.5),F+12+hash(i,j,2),200+i*9+j,r);pample(M,XC-choix(10,0),YB+choix(6,0),F+27,240,r);if(A.PAVE)pample(M,XC+13,YB-14,F+27,241,r);}f();
  // la balance : un plateau, un cadran, deux voyants
  const x=XS,y=YS,d=[0,2,3,2,2][e];M.solide(boite(x-20,y-22,F,x+18,y+22,F+7),mur('acier',3.8),{grp:50});M.solide(boite(x-16,y-17,F+7,x+8,y+17,F+44),({X,Y,Z,n,lum})=>{const u=y-Y,v=Z-F-26,h=hypot(u,v);if(n[0]<.5)return [Q.blanc,lum*4.4];if(h<13){const a=[.0,.9,1.5,1.0,1.15][e]-.9,q=u*sin(a)+v*cos(a),p=abs(u*cos(a)-v*sin(a));if(q>-2&&q<11&&p<.9)return [Q.rouge,3];if(h>12)return [Q.roc,1];if(h>9&&mod(atan2(v,u)/(PI/6)+.1,1)<.24)return [Q.roc,1];return [Q.blanc,5];}
    if(v<-13.4&&v>-18.4){if(hypot(u+9,v+16)<2.6)return e===4?[Q.jaune,3,0xffe890]:[Q.acier,1];if(hypot(u-9,v+16)<2.6)return [Q.acier,1];}return [Q.blanc,3.4];},{grp:51});
  const zp=F+50-(e?d:0);M.solide(fut(x-4,y,3,3,F+44,zp,10),mur('acier',3.4),{grp:52});M.solide(fut(x-4,y,17,20,zp,zp+4,30),({X,Y,n,lum})=>n[2]>.5?[Q.acier,hypot(X-x+4,Y-y)>17?3:2]:[Q.acier,lum*4],{grp:53});
  citron(M,x-4,y,zp+4+8+(e===0?10:0),60,8);},
 lampes:()=>[{p:[[XS+66,A.MY+choix(24,0),160]],f:5.6,r:130}]});
