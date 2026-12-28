// Un bouton « Acheter », quatre langages : quatre couches qu'on écarte pour les voir. Un appui en haut traverse les quatre.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,rondes,lettre,sprite}=A,{floor,abs,hypot,cos,sin,PI,atan2}=Math;
const F=9,PL=choix(78,72),PH=choix(84,64),X0=80-PH/2,YS=[0,1,2,3].map(i=>choix(238-i*62,104-i*25)),ZS=[0,1,2,3].map(i=>F+choix(4,3)+i*choix(17,20));
const FEU=[0x6fc4ee,0xffd470,0xff8a6a,0xfff0d0];
const face=[ // u de gauche à droite, v de haut en bas
 (u,v)=>{const c=u>PL-26&&0;if(u<8||v<8||u>PL-8||v>PH-8)return ['mer',3];const l=floor((v-8)/9),q=mod(v-8,9);if(q<1||mod(u-8,choix(20,16))<1)return ['mer',2];if(l===0)return ['mer',5];return q>3&&q<6&&mod(u-8,choix(20,16))>4&&mod(u-8,choix(20,16))<9+hash(l,floor((u-8)/20))*8?['mer',6]:['mer',1];},
 (u,v)=>{const x=u-PL/2,y=v-PH/2,d=hypot(x,y),a=mod(atan2(y,x)/(2*PI)*8,1),R=choix(24,19);return d<R*.34?['jaune',2]:d<R*.78||(d<R&&a<.52)?['jaune',0]:['jaune',2];},
 (u,v)=>{const c=[['rouge',3],['jaune',2],['vert',2],['mer',4],['pull',2],['blanc',4]],i=floor(u/(PL/3)),j=floor(v/(PH/2)),x=mod(u,PL/3)-PL/6,y=mod(v,PH/2)-PH/4;return hypot(x,y)<choix(9.5,7.6)?c[j*3+i]:['corail',1];},
 (u,v)=>{if(v>6&&v<choix(34,24)&&u>7&&u<PL-7)return ['lin',v>choix(24,17)&&abs(u-PL*.35)<v-choix(24,17)+4?1.6:2.4];return ['blanc',4.6];}];
export default A.atelier({etats:6,suite:A.tenir_([0,12],[1,3],[2,3],[3,3],[4,3],[5,3],[0,3]),ms:150,
 batir(M,e){SOLS.signe(M,F,'usages');YS.forEach((y,i)=>{const z=ZS[i],on=e>=1&&e<5&&4-e===i,bas=['mer','jaune','corail','blanc'][i];
   if(i)for(const [a,b] of [[X0+8,y-PL/2+8],[X0+PH-8,y-PL/2+8],[X0+8,y+PL/2-8],[X0+PH-8,y+PL/2-8]])M.solide(fut(a,b,1.4,1.4,F,z,8),mur('acier',4),{grp:200+i});
   M.extrude(rondes(X0,y-PL/2,X0+PH,y+PL/2,8),z,z+5,({X,Y,n,lum})=>{if(n[2]>.5){const c=face[i](y+PL/2-Y,X-X0);return [Q[c[0]],c[1]+(on?.8:0),on&&c[1]>1.5?FEU[i]:0];}return [Q[bas],i===3?lum*4.6:lum*2.6];},{grp:20+i});
   M.solide(boite(X0+3,y-PL/2+3,z,X0+PH-3,y+PL/2-3,z+5),()=>[0,0],{invisible:true});});
  const y=YS[3],z=ZS[3]+5,h=e===1?2:6,bl=62,bh=choix(22,18),x0=X0+PH-bh-choix(9,7);
  M.extrude(rondes(x0,y-bl/2,x0+bh,y+bl/2,6),z,z+h,({X,Y,n,lum})=>n[2]>.5&&lettre('ACHETER',y+27-Y-.5+(0),(X-x0-bh/2+5)/2+0,1)&&0?[Q.blanc,5]:n[2]>.5?(lettre('ACHETER',floor((y+27-Y)/1),floor((X-x0-bh/2+5)),2)?[Q.blanc,5,0xffffff]:[Q.rouge,3,e===1?0xff7a4a:0]):[Q.rouge,lum*3],{grp:40});},
 lampes:()=>[{p:[[130,A.MY-10,190]],f:4.2,r:130}]});
