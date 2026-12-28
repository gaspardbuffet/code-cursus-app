// Un bon coffre, et le code écrit sur un papier collé dessus : la porte la plus solide ne sert à rien sans de bonnes habitudes.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,lettre,rondinX,barre}=A,{floor,abs,hypot,atan2,PI,sin,cos}=Math;
const F=7,Y0=choix(110,36),Y1=choix(200,126),X0=30,X1=96,Z0=F+6,Z1=F+100,YC=(Y0+Y1)/2-4,ZC=(Z0+Z1)/2,NE=6;
export default A.atelier({etats:NE,suite:A.tenir_([0,8],[1,2],[2,2],[3,8],[4,2],[5,2],[4,2],[3,4],[2,2],[1,2]),ms:160,
 batir(M,e){SOLS.signe(M,F,'securite');for(const x of [X0+3,X1-13])for(const y of [Y0+4,Y1-14])M.solide(fut(x+5,y+5,5,4,F,Z0,12),mur('roc',3),{grp:10});
  M.solide(boite(X0,Y0,Z0,X1,Y1,Z1),({X,Y,Z,n,lum})=>{if(n[0]>.5){const u=Y1-Y,v=Z1-Z,W=Y1-Y0,H=Z1-Z0;if(u<5||v<5||u>W-5||v>H-5)return [Q.vert,1.4];return u<7||v<7||u>W-7||v>H-7?[Q.noir,0]:[Q.vert,1];}if(n[2]>.5)return [Q.vert,1.6];return [Q.vert,X>X0+4&&X<X0+6?1:.6];},{grp:11});
  const a=Y0+9,b=Y1-9,z0=Z0+9,z1=Z1-9;M.solide(boite(X1-2,a,z0,X1+4,b,z1),({Y,Z,n,lum})=>{const u=b-Y,v=z1-Z,W=b-a,H=z1-z0;if(n[0]<.5)return [Q.vert,n[2]>.5?2:.8];return (u>4&&u<5||u>W-5&&u<W-4||v>4&&v<5||v>H-5&&v<H-4)&&u>3&&v>3&&u<W-3&&v<H-3?[Q.jaune,2]:[Q.vert,1.3];},{grp:12});
  for(const z of [z0+10,z1-18])M.solide(fut(X1+2,Y1-6,3,3,z,z+10,12),mur('jaune',3.2),{grp:13});
  // le cadran, puis la poignée à trois bras
  const dy=YC-3,dz=ZC-19,th=[0,.35,.7,1.05,.7,.35][e]*1.4;M.solide(rondinX(dy,X1+4,X1+7,dz,14,24),({Y,Z,n,lum})=>{const u=dy-Y,v=Z-dz,d=hypot(u,v),a2=atan2(v,u)-th;if(n[0]<.5)return [Q.acier,lum*3.4];return d>11.6?[Q.acier,3]:d>8?(mod(a2/(2*PI)*20,1)<.4?[Q.blanc,5]:[Q.roc,.5]):d<4.6?[Q.acier,abs(sin(a2))<.24?1:3]:[Q.roc,.5];},{grp:14});
  const py=YC-4,pz=ZC+17;for(let k=0;k<3;k++){const t=k*2*PI/3+PI/2;barre(M,[X1+9,py,pz],[X1+9,py-cos(t)*13,pz+sin(t)*13],1.5,mur('jaune',3.6),16);A.boule(M,X1+9,py-cos(t)*13,pz+sin(t)*13,3,({lum})=>[Q.jaune,lum*3.8],{grp:17+k});}M.solide(rondinX(py,X1+4,X1+12,pz,4.4,14),mur('jaune',3.6),{grp:15});
  // le papier collé
  const ny=Y1-13,nz=ZC+34;M.solide(boite(X1+4,ny-26,nz-22,X1+5,ny,nz),({Y,Z,n})=>{const u=ny-Y,v=nz-Z;return n[0]>.5&&lettre('1234',u-5,v-10)?[Q.rouge,1]:v<4?[Q.jaune,2.4]:[Q.jaune,3];},{grp:30});
},
 lampes:()=>[{p:[[X1+60,A.MY-70,140]],f:4.6,r:105}]});
