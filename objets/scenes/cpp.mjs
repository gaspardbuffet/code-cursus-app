// Une servante d'atelier : chaque outil a son tiroir, et le tiroir se referme tout seul.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,roue,boule,lettre,rondes,plan,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=9,X0=30,X1=84,Y0=choix(52,26),Y1=choix(268,134),Z0=F+16,NC=choix(2,1),LG=(Y1-Y0-8)/NC,HS=[22,22,30],EXT=[0,8,20,34,44];
export default A.atelier({etats:5,suite:A.tenir_([4,9],[3,1],[2,1],[1,1],[0,8],[1,1],[2,1],[3,1]),ms:150,
 batir(M,e){SOLS.signe(M,F,'cpp');const H=HS.reduce((a,b)=>a+b)+8,ZT=Z0+H;
  for(const x of [X0+8,X1-10])for(const y of [Y0+12,Y1-12]){M.solide(boite(x-6,y-6,F+11,x+6,y+6,Z0),mur('acier',3),{grp:M.g++});M.solide(A.fut(x,y,6.4,6.4,F,F+11,18),mur('roc',2.4),{grp:M.g++});}
  M.solide(boite(X0,Y0,Z0,X1,Y1,ZT),({n,lum})=>n[0]>.5?[Q.rouge,1]:[Q.rouge,lum*3.6],{grp:2});
  let zz=ZT-4;HS.forEach((h,l)=>{const z=zz;for(let c=0;c<NC;c++){const y1=Y1-4-c*LG-1,y0=y1-LG+2,o=l===0&&c===0?EXT[e]:0,z0=z-h+2;
    if(o>2){M.solide(boite(X1-4,y0+2,z0+3,X1+o,y1-2,z-5),({X,Y,n,lum})=>{if(n[2]<.5)return [Q.acier,lum*3.6];const u=y1-Y,v=X1+o-X;if(u<5||u>LG-7||v<2)return [Q.acier,4];const k=mod(u-8,14),i=floor((u-8)/14);return k<4&&v>5&&v<34?(v<14?[Q[['jaune','vert','mer'][mod(i,3)]],3.4]:abs(k-2)<1.2?[Q.blanc,3.6]:[Q.roc,1.4]):[Q.roc,1.4];},{grp:20+l*4+c});}
    M.solide(boite(X1+o,y0,z0,X1+o+3,y1,z),({Y,Z,n,lum})=>{const u=y1-Y,v=z-Z;if(n[0]>.5&&v>3&&v<7&&u>6&&u<LG-8)return [Q.acier,v<4.4?5:3];return [Q.rouge,lum*(n[2]>.5?4.6:3.7)];},{grp:21+l*4+c+20});}zz-=h;});
  M.solide(boite(X0-1,Y0-1,ZT,X1+2,Y1+1,ZT+4),({n,lum})=>n[2]>.5?[Q.roc,2]:[Q.roc,lum*3],{grp:80});
  // la poignée, sur le côté
  barre(M,[X0+8,Y1+1,ZT-8],[X0+8,Y1+10,ZT-8],1.4,mur('acier',4),81);barre(M,[X1-8,Y1+1,ZT-8],[X1-8,Y1+10,ZT-8],1.4,mur('acier',4),81);barre(M,[X0+4,Y1+10,ZT-8],[X1-4,Y1+10,ZT-8],2,mur('acier',4.6),82);
  // un casque et une boîte sur le dessus
  const T=ZT+4,cy=choix(212,100),cx=58;M.solide(A.fut(cx,cy,23,23,T,T+3,28),mur('jaune',4),{grp:83});boule(M,cx,cy,T+2,[19,19,18],({n,lum,Y})=>[Q.jaune,abs(Y-cy)<2.6?lum*5:lum*4.2],{grp:84});
  if(PAVE){M.solide(boite(40,78,T,72,128,T+18),({Z,n,lum})=>Z>T+11&&Z<T+13?[Q.mer,1]:[Q.mer,lum*4.2],{grp:85});for(const y of [92,114])M.solide(boite(54,y-1.5,T+18,58,y+1.5,T+25),mur('acier',4),{grp:86});M.solide(boite(53,90,T+24,59,116,T+28),mur('roc',3),{grp:87});}
 },lampes:()=>[{p:[[150,A.MY-20,160]],f:4.6,r:130}]});
