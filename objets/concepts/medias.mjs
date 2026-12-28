// De tout près, le bord de l'écran : à gauche les points se fondent en image, à droite chacun s'ouvre en trois lumières, rouge, verte et bleue. Devant, un point sorti du rang.
import * as A from '../atelier.mjs';import * as K from './pieces-machine.mjs';const {Q,boite,choix,mod,mur,LY,lettre}=A,{floor,abs,hypot,sin,PI}=Math;
const F=9,P=25,NL=4,NC=choix(11,5),OUV=choix(5,2),X=choix(46,40),Y1=choix(298,143),Z1=F+6+NL*P;
const C={soleil:[[9,8,3],['jaune',3,0xffe07a]],halo:[[9,5,2],['cable',2,0xffb04a]],ciel:[[7,2,3],['pull',2,0xb84266]],soir:[[4,1,4],['pull',1,0x8c2c55]],reflet:[[9,6,2],['jaune',2,0xf6b631]],mer:[[1,5,8],['mer',4,0x2279b8]]};
const point=(i,j)=>{const ci=choix(5,2),d=hypot(i-ci,(j-1.6)*1.1);return C[j===3?(abs(i-ci)<1.2?'reflet':'mer'):d<1.3?'soleil':d<2.5?'halo':d<3.9?'ciel':'soir'];};
const RVB=[['rouge',3.4,0xff5a3a],['vert',2.8,0x4fc890],['mer',4.6,0x3f9ad8]],CH=[choix(5,2),1];
export default A.atelier({etats:8,suite:A.tenir_([0,6],[1,1],[2,1],[3,1],[4,6],[5,1],[6,1],[7,1]),ms:140,
 batir(M,e){K.plaque(M,F,24);const pousse=(1-Math.cos(e/8*2*PI))/2;
  M.solide(boite(X-10,Y1-NC*P-3,F,X,Y1+3,Z1+3),({n,lum})=>[Q.roc,n[0]>.5?1:lum*3],{grp:10});
  for(let i=0;i<NC;i++)for(let j=0;j<NL;j++){const [c,t]=point(i,j),y=Y1-i*P,z=Z1-j*P,g=20+(i*NL+j)*4;
   if(i<OUV){M.solide(boite(X,y-P+.6,z-P+.6,X+4,y-.6,z-.6),({n,lum})=>[Q[t[0]],n[0]>.5?t[1]:t[1]-(n[2]>.5?-.4:1),n[0]>.5?t[2]:0],{grp:g});continue;}
   const w=(P-1.2)/3;RVB.forEach(([r,k,f],q)=>{const b=y-.6-q*w,h=2+c[q]*2.1;M.solide(boite(X,b-w+.5,z-P+.6,X+h,b,z-.6),({Y,Z,n,lum})=>n[0]>.5?(lettre(String(c[q]),b-Y-2.3,z-Z-10)?[Q.blanc,5,0xffffff]:[Q[r],k*(.35+c[q]*.075),f]):[Q[r],lum*k*.8],{grp:g+q});});}
  // le point sorti : sa couleur, et les trois hauteurs qui la font
  const [c,t]=point(...CH),px=choix(126,122),py=choix(176,96),a=choix(15,11);M.solide(boite(px-a,py-a,F,px+a,py+a,F+a*1.2),({n,lum})=>[Q[t[0]],n[2]>.5?t[1]:lum*3,n[2]>.5?t[2]:0],{grp:400});
  RVB.forEach(([r,k,f],q)=>{const y=py-a-choix(22,15)-q*choix(26,17),b=choix(9,6),h=4+c[q]*choix(4,2.7)*(.45+.55*pousse);M.solide(boite(px-b,y-b,F,px+b,y+b,F+h),({n,lum})=>[Q[r],n[2]>.5?k:lum*k,n[2]>.5?f:0],{grp:410+q});});},
 lampes:()=>[{p:[[140,A.MY-20,170]],f:4,r:125}]});
