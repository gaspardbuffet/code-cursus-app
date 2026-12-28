// Le robot : une grosse tête claire, deux yeux qui clignent, une antenne qui s'allume.
import * as A from '../atelier.mjs';const {Q,boite,fut,boule,barre,rondes,mod,SOLS,mur}=A,{floor,abs,hypot,PI}=Math;
export default A.atelier({etats:4,suite:A.tenir_([0,8],[1,1],[0,6],[2,6],[1,1],[3,6]),ms:180,
 batir(M,e){const F=SOLS.signe(M,9,'partie-ia'),X=76,Y=80,b=({n,lum})=>[Q.blanc,lum*4.7],feu=e===2||e===3;
  for(const s of [-1,1]){M.solide(boite(X-12,Y+s*13-8,F,X+14,Y+s*13+8,F+7),mur('roc',3),{grp:10+s});M.solide(fut(X,Y+s*13,5,5,F+7,F+13,12),mur('acier',3),{grp:13+s});}
  M.extrude(rondes(X-16,Y-24,X+16,Y+24,8,6),F+12,F+46,({X:x,Y:y,Z,n,lum})=>{const u=Y+24-y,v=F+46-Z;if(n[0]>.9&&u>13&&u<35&&v>8&&v<24){const c=floor((u-15)/6),l=v-11;return u>15&&u<33&&mod(u-15,6)<4&&l>0&&l<10?(l>9-[5,8,3][(c+(e===3?1:0))%3]?[Q.cable,2.6,0xffc070]:[Q.roc,.8]):[Q.roc,.6];}return [Q.blanc,n[2]>.5?4.6:lum*4.6-(v>30?1:0)];},{grp:20});
  for(const s of [-1,1]){const h=e===2&&s<0?16:0;boule(M,X,Y+s*29,F+38,6.4,({lum})=>[Q.rouge,lum*3.8],{grp:22+s});barre(M,[X+1,Y+s*31,F+38],[X+7,Y+s*(34+(h?3:0)),F+20+h*1.5],3.2,mur('acier',4),25+s);boule(M,X+8,Y+s*(34+(h?4:0)),F+17+h*1.9,5.4,({lum})=>[Q.blanc,lum*4.7],{grp:28+s});}
  M.solide(fut(X,Y,8,8,F+46,F+51,16),mur('acier',3),{grp:31});
  M.extrude(rondes(X-23,Y-36,X+23,Y+36,11,7),F+50,F+94,({X:x,Y:y,Z,n,lum})=>{const u=Y+36-y,v=F+94-Z;if(n[0]>.9){const a=u-36,q=v-21;if(abs(a)<25&&abs(q)<13&&!(abs(a)>23&&abs(q)>11)){const o=abs(abs(a)-11);if(e===1?o<4.6&&abs(q)<1:hypot(o,q*.9)<5)return hypot(o-0,q)<1.7&&e!==1&&0?[Q.blanc,5]:[Q.vert,3,0xb4ffd4];if(q>8&&q<9.6&&abs(a)<3.4)return [Q.vert,2,0x86e0b0];return [Q.noir,0,0x101c2c];}}return [Q.blanc,n[2]>.5?4.6:lum*4.7-(v>41?.8:0)];},{grp:32});
  M.solide(boite(X-13,Y-21,F+12,X+13,Y+21,F+44),()=>[0,0],{invisible:true});M.solide(boite(X-19,Y-32,F+53,X+19,Y+32,F+91),()=>[0,0],{invisible:true});
  for(const s of [-1,1])M.solide(boite(X-7,Y+s*36-(s<0?5:0),F+64,X+7,Y+s*36+(s<0?0:5),F+80),mur('rouge',3.8),{grp:34+s});
  M.solide(fut(X,Y,1.6,1.6,F+94,F+106,8),mur('acier',4),{grp:36});boule(M,X,Y,F+110,5,({lum})=>feu?[Q.jaune,1.6+lum*2,0xffe890]:[Q.rouge,lum*3.6],{grp:37});},
 lampes:()=>[{p:[[165,50,160]],f:4.8,r:120}]});
