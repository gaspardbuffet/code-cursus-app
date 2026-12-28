// Cambridge, 1951 : l'armoire d'acier où l'équipe de l'EDSAC garde ses calculs déjà vérifiés, sur bandes perforées. Un tiroir s'ouvre : une bande est prête à copier.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,lettre,rondinX}=A,{floor,abs,hypot,PI}=Math;
const F=7,NC=choix(4,3),NL=4,LC=choix(34,32),HC=21,X0=26,X1=70,Y0=choix(96,30),Y1=Y0+NC*LC+6,H=NL*HC+6,OUV=[1,2];
const SORT=[0,8,18,26,30,31];
const bobine=(M,x,y,z,r,g)=>M.solide(fut(x,y,r,r,z,z+7,18),({X,Y,Z,n,lum})=>{const d=hypot(X-x,Y-y);return n[2]>.5?(d<r*.3?[Q.noir,0]:[Q.jaune,floor(d/1.6)%2?3:2]):[Q.jaune,lum*2.8-(floor((X+Y)/3)%2&&Z>z+3&&Z<z+5?1.4:0)];},{grp:g});
export default A.atelier({etats:6,suite:A.tenir_([0,8],[1,1],[2,1],[3,1],[4,1],[5,16],[4,1],[3,1],[2,1],[1,1]),debut:14,ms:130,
 batir(M,e){SOLS.signe(M,F,'fonctions');const s=SORT[e];
  M.solide(boite(X0,Y0,F,X1,Y1,F+H),({X,Y,Z,n,lum})=>{if(n[2]>.5)return [Q.sauge,3.6];if(n[0]<.5)return [Q.sauge,lum*3.2];const u=Y1-3-Y,v=F+H-3-Z,c=floor(u/LC),l=floor(v/HC),a=mod(u,LC),b=mod(v,HC);if(u<0||v<0||c>=NC||l>=NL)return [Q.sauge,2.4];if(a<1||b<1)return [Q.sauge,.4];if(c===OUV[0]&&l===OUV[1]&&s)return [Q.noir,0];
    if(b>3&&b<10&&a>8&&a<LC-8)return a<9||a>LC-9||b<4||b>9?[Q.sauge,1.2]:[Q.lin,mod(b,3)<1&&a<LC-12-hash(c,l)*6&&a>10?1:3.6];if(b>12.4&&b<15.6&&a>12&&a<LC-12)return [Q.jaune,b<14?2.4:1];return [Q.sauge,a<2||b<2?3.6:2.9];},{grp:10});
  // le tiroir ouvert : fond, joues et façade
  const y1=Y1-3-OUV[0]*LC-1,y0=y1-LC+1,z1=F+H-3-OUV[1]*HC-1,z0=z1-HC+1;if(s){const g=20;M.solide(boite(X1-2,y0+1,z0+1,X1+s-2,y1-1,z0+3),mur('sauge',2.6),{grp:g});for(const y of [y0+1,y1-3])M.solide(boite(X1-2,y,z0+1,X1+s-2,y+2,z1-3),mur('sauge',3.8),{grp:g});M.solide(boite(X1+s-3,y0,z0,X1+s,y1,z1),({X,Y,Z,n,lum})=>{const a=y1-Y,b=z1-Z;if(n[0]<.5)return [Q.sauge,lum*4.4];if(b>3&&b<10&&a>7&&a<LC-9)return [Q.lin,mod(b,3)<1&&a<LC-14&&a>9?1:3.6];if(b>12&&b<15&&a>11&&a<LC-13)return [Q.jaune,2.4];return [Q.sauge,3];},{grp:21});
   for(const x of [X1+s-15,X1+s-28])if(x>X1+4)bobine(M,x,(y0+y1)/2,z0+4,5.6,22+x);}
  bobine(M,48,Y0+choix(26,22),F+H,choix(12,11),40);bobine(M,46,Y0+choix(56,48),F+H,9,41);},
 lampes:()=>[{p:[[150,choix(150,70),160]],f:4.4,r:115}]});
