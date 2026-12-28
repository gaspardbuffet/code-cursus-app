// Quatre ampoules, allumées ou éteintes. Sous chacune, 1 ou 0 : on lit 1101, le nombre 13.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,boule,lettre,rondes,plan,rondin,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=8,PAS=choix(70,37),Y1=choix(300,154),X0=choix(48,54),X1=choix(112,106),H=choix(38,34),R=choix(22,15.5),Z=F+H,XC=(X0+X1)/2,V=[[1,1,0,1],[1,1,0,0],[1,1,1,0]];
export default A.atelier({etats:3,suite:A.tenir_([0,16],[1,8],[2,8]),ms:140,
 batir(M,e){SOLS.signe(M,F,'binaire');M.extrude(rondes(X0,Y1-4*PAS,X1,Y1,5),F,Z,({Y,Z:z,n,lum})=>{if(n[2]>.5)return [Q.mer,3.4];if(n[0]>.9){const u=Y1-Y,i=floor(u/PAS),c=choix(6,5),on=V[e][i],w=mod(u,PAS)-PAS/2,v=Z-z;if(abs(w)<choix(20,13)&&v>3&&v<H-2)return lettre(String(on),w+1.5*c,v-(H+1-5*c)/2-1,choix(6,5))?(on?[Q.jaune,3,0xffe08a]:[Q.bal,3,0x6d8bb8]):[Q.roc,.4];}return [Q.mer,lum*2.8];},{grp:1});
  M.solide(boite(X0+3,Y1-4*PAS+3,F,X1-3,Y1-3,Z),()=>[0,0],{invisible:true});
  V[e].forEach((on,i)=>{const y=Y1-PAS*(i+.5),g=10+i*4,k=R/22;M.solide(fut(XC,y,13*k,13*k,Z,Z+4,20),mur('roc',3),{grp:g});M.solide(fut(XC,y,9.5*k,9.5*k,Z+4,Z+4+13*k,18),({Z:z,lum})=>[Q.acier,lum*4.4-(mod(z,4)<1.4?1.4:0)],{grp:g+1});
   const verre=({X,Y,Z:z,lum})=>{if(!on)return [Q.ardoise,2+lum*2.6,0];const u=(y-Y)/R,v=(z-Z-44*k)/R,d=hypot(u,v);return hypot(u-.42,v-.34)<.2?[Q.blanc,5,0xffffff]:abs(v+.1-abs(mod(u*3+.5,1)-.5)*.5)<.055&&abs(u)<.36?[Q.cable,1.6,0xff9a40]:[Q.jaune,d>.86||lum<.45?2:3,d<.6?0xfff0b0:0xffd870];};
   M.solide(fut(XC,y,9.5*k,16*k,Z+4+13*k,Z+32*k,20),verre,{grp:g+2,arete:0});boule(M,XC,y,Z+44*k,R,verre,{grp:g+2});
   if(on)for(let j=0;j<5;j++){const a=-.25+j*(PI+.5)/4,c=[0,cos(a),sin(a)],p=(d)=>[XC,y+c[1]*d,Z+44*k+c[2]*d];if(PAVE||j===1||j===2||j===3)barre(M,p(R+5),p(R+choix(12,9)),1.3,()=>[Q.jaune,2,0xffd870],g+3);}});
 },lampes:(e)=>[{p:V[e].flatMap((on,i)=>on?[[XC+34,Y1-PAS*(i+.5),Z+50]]:[]),f:5,r:70}]});
