// 1969 : le code de guidage d'Apollo, imprimé, fait la taille d'une personne. À côté, la même demande en une feuille.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,geste,poserGens,corpsOmbre}=A,{floor,PI,round}=Math;
const F=7,PY=choix(222,104),PX=58,QUI=[96,choix(262,132),F],TY=choix(104,52),TX=choix(80,84);
const T=[11,8,10,7,9,8,11,6,9,10];
const POSE=(e)=>geste('lea','bras',e,[{},{tete:[.44,-.08]},{}][e],PI*.1,{ech:1.35,cligne:e===2});
export default A.atelier({etats:3,suite:A.tenir_([0,16],[2,1],[0,5],[1,16],[0,6],[2,1],[0,3]),ms:150,
 batir(M){SOLS.signe(M,F,'niveaux');let z=F;T.forEach((h,i)=>{const dx=round((hash(i,1)-.5)*5),dy=round((hash(i,2)-.5)*6),a=PX+dx,b=PY+dy;M.solide(boite(a-19,b-25,z,a+19,b+25,z+h),({X,Y,Z,n,lum})=>{if(n[2]>.5){const u=b+25-Y,v=X-a+19;return u<3||u>47?[Q.lin,mod(X,4)<1.4?1.6:3]:mod(v,8)<4?[Q.vert,v>5&&mod(v,4)<1&&u<40?1.6:3]:[Q.blanc,mod(v,4)<1&&u<34?2:4];}if(n[1]>.5)return [Q.lin,(mod(Z-z,2)<1?1.2:2)];return [Q.lin,(mod(Z-z,2)<1?2.6:3.6)];},{grp:20+i});z+=h;});
  // un socle, une seule feuille ; entre les deux, quelques pages reliées
  const socle=(x,y,a,b,h,g)=>M.solide(boite(x-a,y-b,F,x+a,y+b,F+h),({n,lum})=>[Q.pull,n[2]>.5?3:lum*2.6],{grp:g});
  socle(TX,TY,22,choix(27,20),choix(52,40),40);{const z=F+choix(52,40);M.solide(boite(TX-14,TY-10,z,TX+14,TY+10,z+1),({X,Y,n})=>{const u=TY+10-Y,v=X-TX+14;return n[2]<.5?[Q.blanc,2]:v>12&&v<15&&u>3&&u<16?[Q.rouge,2]:[Q.blanc,4.4];},{grp:44});}
  if(A.PAVE){const y=160;socle(80,y,22,27,26,45);[9,7,10].forEach((h,i)=>{const z=F+26+[0,9,16][i];M.solide(boite(62+i,y-20-i,z,98-i*2,y+20-i,z+h),({X,Y,Z,n,lum})=>n[2]>.5?[Q[['vert','jaune','mer'][i]],i===2&&Math.abs(Y-y+2)<11&&X>70&&X<78?6:[1.6,2.6,3][i]]:Z<z+1.4||Z>z+h-1.4?[Q[['vert','jaune','mer'][i]],lum*3]:[Q.lin,lum*3.8],{grp:46+i});});}
  corpsOmbre(M,QUI,88);},
 poser(M,e){poserGens(M,QUI,POSE(e),{avance:3});},
 lampes:()=>[{p:[[130,choix(150,70),170]],f:4.4,r:110}]});
