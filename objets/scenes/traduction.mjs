// Le traducteur : une page lisible entre à gauche, une bande percée pour la machine sort à droite. Époque : début des années 1950.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,LY,rondin}=A,{floor,abs,hypot,PI,sin,cos}=Math;
const F=9,YA=choix(128,56),YB=choix(204,112),X0=44,X1=112,H=62,B0=66,B1=84,ZT=F+24;
const trous=(s,w)=>{const c=floor(s/4),l=floor((w-1.5)/3);if(mod(s,4)>2.2||mod(w-1.5,3)>2||l<0||l>4)return false;return l===2||hash(c%24,l,7)>.52;};
const bande=(Y,X,e,n,lum)=>n[2]>.3||n[1]<-.1||n[0]<.5?(trous(Y+e,X-B0)?[Q.noir,0]:[Q.jaune,3]):[Q.jaune,lum*3];
export default A.atelier({etats:12,suite:Array.from({length:24},(_,i)=>i%12),ms:140,
 batir(M,e){SOLS.signe(M,F,'traduction');const s=e*2; // la bande avance de deux pixels par temps, 24 pour refermer
  const y0=choix(26,8);
  // la bande, posée sur ses deux appuis, puis en boucles dans un panier
  M.solide(boite(B0,y0+choix(18,6),ZT,B1,YA+2,ZT+1),({X,Y,n,lum})=>n[2]>.5?(trous(mod(Y+s,96),X-B0)?[Q.noir,0]:[Q.jaune,3]):[Q.jaune,2],{grp:12});
  const ry=y0+choix(18,8);M.solide(rondin(0,0,1,0,1),()=>[0,0],{invisible:true,sansOmbre:true});
  M.solide(A.fut(75,ry,choix(24,17),choix(24,17),F,F+16,26),({X,Y,Z,n,lum})=>{if(n[2]>.5){const d=hypot(X-75,Y-ry);return d<5?[Q.noir,0]:[Q.jaune,floor(d/2)%2?2.8:1.8];}return [Q.jaune,lum*2.8-(mod(Z,18)>16?1:0)];},{grp:14});
  if(A.PAVE)M.solide(boite(62,YA-34,F,88,YA-30,ZT),mur('acier',3.6),{grp:15});
  // la machine
  M.solide(boite(X0,YA,F+4,X1,YB,F+H),({X,Y,Z,n,lum})=>{const u=YB-Y,v=F+H-Z,L=YB-YA;if(n[2]>.5)return [Q.ardoise,X>X0+8&&X<X1-26&&mod(X,6)<2.4&&Y>YA+10&&Y<YB-10?1.6:3.6];if(n[0]<.5)return [Q.ardoise,lum*3.4-(v>30&&mod(Z,5)<1.2&&X>X0+10&&X<X1-10?1:0)];
   if(u<3||u>L-3||v<3||v>H-8)return [Q.ardoise,3.4];if(v<24&&u>6&&u<L-6){const c=floor((u-6)/6),l=floor((v-5)/6);if(v<5)return [Q.ardoise,2.4];if(mod(u-6,6)<3&&mod(v-5,6)<3&&l<3){const on=hash(c,l,e%6)>.55;return on?[Q.cable,2.6,0xffc060]:[Q.acier,1];}return [Q.ardoise,1.4];}
   if(v>29&&v<48&&u>8&&u<L-8)return mod(u-8,10)<1||v<30?[Q.ardoise,1.6]:v>36&&v<40&&mod(u-8,10)>3&&mod(u-8,10)<8?[Q.plastique,2]:[Q.ardoise,3];return [Q.ardoise,2.6];},{grp:20});
  for(const [x,y] of [[X0+2,YA+2],[X1-7,YA+2],[X0+2,YB-7],[X1-7,YB-7]])M.solide(boite(x,y,F,x+5,y+5,F+4),mur('acier',2),{grp:21});
  M.solide(boite(B0-3,YA-3,ZT-3,B1+3,YA,ZT+6),mur('acier',3.4),{grp:22});
  // la page, sur son plateau incliné
  const pe=choix(42,30),pz=F+24;M.solide(boite(50,YB,pz-2,106,YB+pe,pz),mur('acier',3.6),{grp:23});M.solide(boite(56,YB-1,pz,100,YB+pe-4,pz+1),({X,Y,n})=>{const u=YB+pe-4-Y,v=X-56;return n[2]<.5?[Q.lin,2]:u>5&&v>5&&v<39&&mod(v-5,7)<2&&u<14+hash(floor((v-5)/7),3)*40?[floor((v-5)/7)===1?Q.rouge:Q.bal,2]:[Q.blanc,4.4];},{grp:24});
  if(A.PAVE)for(const x of [52,100])M.solide(boite(x,YB+pe-6,F,x+3,YB+pe-3,pz-2),mur('acier',3),{grp:25});},
 lampes:()=>[{p:[[140,(YA+YB)/2-20,160]],f:4.2,r:110}]});
