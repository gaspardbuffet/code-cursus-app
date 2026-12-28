// Une platine : le disque revient toujours au même point, et le bras dit quand s'arrêter. Le tour est la boucle.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,SOLS,rondes,barre,livre}=A,{floor,abs,hypot,atan2,PI,sin,cos}=Math;
const F=9,CY=choix(160,82),Y0=CY-choix(72,62),Y1=CY+choix(72,62),X0=choix(18,18),X1=choix(142,142),PX=78,PY=CY+choix(14,9),R=choix(50,48),Z=F+16,ZD=Z+7,NE=12;
export default A.atelier({etats:NE,suite:Array.from({length:NE},(_,i)=>i),ms:150,
 batir(M,e){SOLS.signe(M,F,'boucles');const t=e/NE;
  M.solide(boite(X0,Y0,F+3,X1,Y1,Z),({X,Y,n,lum,Z:z})=>n[2]>.5?[Q.lin,3]:z>Z-3?[Q.lin,lum*4]:[Q.cuivre,lum*2.6+(mod(z+(n[0]>.5?Y:X)*.02,4)<1?-.6:0)],{grp:10});for(const [x,y] of [[X0+10,Y0+10],[X1-10,Y0+10],[X0+10,Y1-10],[X1-10,Y1-10]])M.solide(fut(x,y,6,6,F,F+3,12),mur('roc',2),{grp:11});
  M.solide(fut(PX,PY,R+3,R+3,Z,Z+5,40),({n,lum,X,Y})=>n[2]>.5?[Q.acier,2.6]:[Q.acier,mod(floor(atan2(Y-PY,X-PX)*30),3)<1?1.4:lum*3.6],{grp:12});
  M.solide(fut(PX,PY,R,R,Z+5,ZD,40),({X,Y,n})=>{if(n[2]<.5)return [Q.roc,0];const d=hypot(X-PX,Y-PY),a=mod(atan2(Y-PY,X-PX)/(2*PI)-t,1),fixe=mod(atan2(Y-PY,X-PX)/(2*PI)+.03,.5);if(d<2)return [Q.acier,3];if(d<R*.36)return d>R*.33?[Q.rouge,1]:a<.5?[Q.rouge,3]:(d<R*.2||a<.55||a>.95?[Q.rouge,2]:[Q.lin,3.4]);if(d>R*.4&&a<.012+1.2/d)return [Q.lin,3.6];return [Q.roc,(fixe<.05+.02*sin(d)?1.9:mod(d,6)<1?1.1:.4)];},{grp:13,mou:true});
  M.solide(fut(PX,PY,1.2,1.2,ZD,ZD+4,8),mur('acier',4),{grp:14});
  // le bras, posé sur le sillon
  const bx=X1-choix(16,15),by=Y0+choix(22,17);M.solide(fut(bx,by,9,9,Z,Z+4,20),mur('acier',3.2),{grp:20});M.solide(fut(bx,by,4.4,4.4,Z+4,Z+13,14),mur('acier',4),{grp:21});
  const a=[PX+R*.72*.55,PY-R*.52,ZD+2.4],b=[bx,by,Z+11];barre(M,b,a,1.3,mur('blanc',4),22);barre(M,b,b.map((v,i)=>v+(v-a[i])*(i<2?.16:0)),3.2,mur('acier',3),23);const u=[a[0]-b[0],a[1]-b[1]],l=hypot(...u);M.solide(A.poutre(a,[u[0]/l,u[1]/l,0],-6,4,2.4),mur('roc',4),{grp:24});
  // deux boutons
  M.solide(fut(X1-13,Y1-16,6,6,Z,Z+3,16),({n,lum,X,Y})=>n[2]>.5&&abs(X-X1+13)<1&&Y<Y1-16?[Q.rouge,3]:[Q.acier,lum*4],{grp:30});M.solide(boite(X1-17,Y1-choix(40,36),Z,X1-9,Y1-choix(30,27),Z+2),()=>[Q.vert,2,0x7af0b0],{grp:31});
  if(A.PAVE){livre(M,34,16,F,62,62,2,'pull');M.solide(boite(38,20,F+2,92,74,F+4),({X,Y,n,lum})=>{const d=hypot(X-65,Y-47);return n[2]>.5?(d<19?[Q.jaune,d>15?1:2.4]:d<24?[Q.vert,1]:[Q.vert,.4]):[Q.vert,lum*1.6];},{grp:41});}
 },
 lampes:()=>[{p:[[130,CY-30,150]],f:4.2,r:105}]});
