// Une carte mère : le processeur au centre, la mémoire vive debout tout près, le stockage couché plus loin. Des lumières vont et viennent entre les deux premiers.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,LY,cable,eclat}=A,{floor,abs}=Math;
const F=9,Y0=choix(40,12),Y1=choix(280,148),X0=16,X1=144,Z=F+4,CY=choix(176,92),CX=66;
const PISTES=[-9,-5,-1,3,7].map(d=>[[CX+d,CY-18,Z],[CX+d,CY-26-abs(d)*.3,Z],[CX+d*1.5,choix(CY-40,CY-32),Z]]);
const RAM=[0,1,2,3].map(i=>choix(CY-46,CY-36)-i*choix(11,9));
export default A.atelier({nt:24,ms:110,
 batir(M){SOLS.signe(M,F,'processeur');
  M.solide(boite(X0,Y0,F+1,X1,Y1,Z),({X,Y,Z:z,n,lum,o})=>{if(n[2]<.5)return [Q.vert,n[0]>.5?1:0];if(X-X0<2.4||X1-X<2.4||Y-Y0<2.4||Y1-Y<2.4)return [Q.vert,1.4];const a=floor(X/5),b=floor(Y/5),g=hash(floor(X/26),floor(Y/30));const trait=g>.5?mod(X+(mod(Y,60)>30?2:0),5)<1:mod(Y,5)<1;return [Q.vert,(trait&&hash(a,floor(Y/30),2)>.35?1.6:1)-(o?1:0)];},{grp:10});
  for(const [x,y] of [[X0+6,Y0+6],[X1-6,Y0+6],[X0+6,Y1-6],[X1-6,Y1-6]])M.solide(fut(x,y,3,3,Z,Z+1,10),mur('jaune',3),{sansOmbre:true});
  // le processeur dans son support
  M.solide(boite(CX-21,CY-21,Z,CX+21,CY+21,Z+4),mur('acier',3.4),{grp:20});M.solide(boite(CX-15,CY-15,Z+4,CX+15,CY+15,Z+8),({X,Y,n,lum})=>{const u=abs(X-CX),v=abs(Y-CY);return n[2]>.5?[Q.plastique,u>12.6||v>12.6?1.4:u<6&&v<5&&mod(Y,3)<1?1.6:2.7]:[Q.plastique,lum*2.6];},{grp:21});
  barreLevier(M);
  // les barrettes : la mémoire vive
  RAM.forEach((y,i)=>{M.solide(boite(22,y-2.6,Z,112,y+2.6,Z+5),mur('roc',4),{grp:30+i});M.solide(boite(26,y-1.2,Z+5,108,y+1.2,Z+27),({X,Z:z,n,lum})=>{const u=mod(X-29,13);if(n[2]>.5)return [Q.vert,3];if(n[0]>.5)return [Q.vert,1.6];if(z<Z+8)return mod(X,2)<1?[Q.jaune,2]:[Q.vert,1];return u<10&&z>Z+11&&z<Z+23?[Q.roc,1+(z>Z+21?1:0)]:[Q.vert,1.5];},{grp:40+i});});
  // le stockage : une carte longue et plate
  const sy=choix(CY+38,CY+30),l=74;M.solide(boite(34,sy,Z+1.6,34+l,sy+17,Z+4),({X,Y,n,lum})=>n[2]>.5?(X>37&&X<34+l-12?[Q.mer,(Y>sy+3&&Y<sy+9&&X<62)||(X>68&&Y>sy+4&&mod(X,3)<1.4&&Y<sy+13)?6:3]:[Q.jaune,mod(Y,2)<1?2:1]):[Q.mer,lum*3],{grp:50});M.solide(boite(34+l-4,sy-2,Z,34+l+5,sy+19,Z+7),mur('roc',4),{grp:51});
  // autour : des condensateurs, un radiateur, la pile
  const cd=(x,y,h=9,r=3.4)=>M.solide(fut(x,y,r,r,Z,Z+h,12),({X,n,lum,Z:z})=>n[2]>.5?[Q.plastique,2.6]:[Q.roc,z>Z+h-1.6?3:lum*3.4],{});for(let i=0;i<4;i++)cd(CX-34+i*0,CY-15+i*10);for(let i=0;i<3;i++)cd(CX-12+i*11,CY+28,8,3);
  M.solide(fut(128,choix(CY+58,CY+20),8,8,Z,Z+3,18),({n,lum})=>[Q.plastique,n[2]>.5?2.6:lum*2],{});
  if(A.PAVE){for(let i=0;i<8;i++)M.solide(boite(112+i*3,CY-8,Z,113.6+i*3,CY+26,Z+15),mur('acier',4),{grp:60});M.solide(boite(110,CY-9,Z,136,CY+27,Z+4),mur('acier',3),{grp:60});
   for(let i=0;i<2;i++)M.solide(boite(30,CY+66+i*17,Z,120,CY+72+i*17,Z+8),({X,n,lum})=>n[2]>.5?(X>32&&X<118?[Q.roc,.6]:[Q.plastique,2.4]):[Q.plastique,lum*2.8],{grp:70+i});}
 },
 poser:(M)=>PISTES.map(p=>cable(M,p,{contour:false,marge:1.2})),
 anime(mettre,t,C){C.forEach((c,n)=>{for(const [j,o] of c.pixels){const u=mod(t/24*2+n*.21,1),aller=n%2?1-u:u,g=1-abs(o.l-aller*(c.long+10)+5)/5;mettre(j,Q.cable,g>.5?3:g>0?2:1,g>.5?0xffeeb0:g>0?0xffa050:0x9a4426);}});},
 lampes:()=>[{p:[[120,CY-10,150]],f:4,r:105}]});
function barreLevier(M){M.solide(boite(CX+22.4,CY-19,Z+1,CX+24,CY+21,Z+3),mur('plastique',3),{grp:22});}
