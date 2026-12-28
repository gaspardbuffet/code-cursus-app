// L'histoire d'un projet, comme un plan de tramway : une ligne principale, une branche qui part, avance de son côté et revient. Chaque arrêt est une version gardée.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,SOLS,rondes,lettre}=A,{floor,abs,hypot,min,max,round}=Math;
const F=9,Z=F+4,XP=choix(100,106),XB=choix(56,56),YD=choix(290,146),YF=choix(30,14),DEP=choix(224,116),RET=choix(92,44),C=choix(24,20);
const P=choix([268,240,190,140,76,48],[134,112,80,30]),B=choix([188,158,128],[92,68]);
const ORDRE=choix([['p',0],['p',1],['b',0],['p',2],['b',1],['b',2],['p',3],['p',4],['p',5]],[['p',0],['p',1],['b',0],['p',2],['b',1],['p',3]]),NA=ORDRE.length;
// une bande droite ou en biais, en relief
const bande=(M,a,b,r,mat,g,h=3)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy),nx=-dy/l*r,ny=dx/l*r;M.extrude([[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]],Z,Z+h,mat,{grp:g});};
export default A.atelier({etats:NA+1,suite:[...Array.from({length:NA},(_,i)=>[i,i,i]).flat(),...Array(8).fill(NA-1)],debut:NA*3,ms:170,
 batir(M,e){SOLS.signe(M,F,'git');M.extrude(rondes(14,choix(10,6),146,A.LY-choix(10,6),10),F,Z,({X,Y,n,lum,o})=>n[2]>.5?[Q.lin,(mod(X-14,22)<1||mod(Y,22)<1?2.7:3.5)-(o?.9:0)]:[Q.lin,lum*3],{grp:9,sol:1});
  const m=(r,k)=>({n,lum})=>[Q[r],n[2]>.5?k:lum*k-.3];
  bande(M,[XB,DEP-C],[XB,RET+C],4.6,m('rouge',3),20);bande(M,[XP-1,DEP+3],[XB+.6,DEP-C-1.8],4.6,m('rouge',3),20);bande(M,[XB+.6,RET+C+1.8],[XP-1,RET-3],4.6,m('rouge',3),20);
  bande(M,[XP,YD],[XP,YF],4.6,m('mer',4),21,3.4);
  const arret=(x,y,i,r,f)=>{const k=ORDRE.findIndex(([a,b])=>a===(r==='mer'?'p':'b')&&b===i),pose=k<=e,ici=k===e;if(!pose&&k>=0)return M.solide(fut(x,y,5,5,Z,Z+4.4,20),mur('lin',2.6),{grp:30+x+i});M.solide(fut(x,y,10,10,Z,Z+7,26),({X,Y,n,lum})=>{const d=hypot(X-x,Y-y);return n[2]>.5?(d>7?[Q[r],r==='mer'?3:2]:ici?[Q.jaune,3,0xffe8a0]:[Q.blanc,4.6]):[Q[r],lum*(r==='mer'?4:3)];},{grp:30+x+i});};
  P.forEach((y,i)=>arret(XP,y,i,'mer'));B.forEach((y,i)=>arret(XB,y,i,'rouge'));},
 lampes:()=>[{p:[[130,A.MY-20,150]],f:3.8,r:110}]});
