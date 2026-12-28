// L'anneau du trou noir, posé sur les disques durs qui ont transporté les mesures.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,roue,boule,lettre,rondes,plan,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=9,X=72,CY=choix(160,80),NP=choix(3,1),LD=choix(76,96),EP=11,HP=2*EP+3,R=choix(44,42),CZ=F+HP+R+9;
export default A.atelier({etats:6,ms:190,suite:[0,1,2,3,4,5],
 batir(M,e){SOLS.signe(M,F,'python');const g0=M.g;M.g=40;
  for(let p=0;p<NP;p++)for(let l=0;l<2;l++){const y0=CY-NP*LD/2+p*LD+2+(l?hash(p,3)*4-2:0),z=F+l*EP,dx=hash(p,l)*6;M.solide(boite(X-34+dx,y0,z,X+30+dx,y0+LD-4,z+EP-1),({X:x,Y,Z,n,lum})=>{if(n[2]>.5){const a=x-X-dx+2,b=Y-y0-LD/2+2;return hypot(a+4,b)<20?[Q.acier,hypot(a+4,b)<5?2:4.6]:[Q.acier,3.6];}if(n[0]>.5){const u=y0+LD-4-Y;if(u>8&&u<34&&Z>z+2.5&&Z<z+7)return [Q.blanc,4.6];if(hypot(u-LD+14,Z-z-5)<1.8)return mod(p*2+l+e,3)===0?[Q.vert,4,0x7af0b0]:[Q.vert,1];}return [Q.ardoise,lum*3.6];},{grp:10+p*2+l});}
  // un socle qui tient l'anneau
  M.solide(boite(X-12,CY-22,F+2*EP-1,X+12,CY+22,F+HP+4),mur('roc',3),{grp:30});
  boule(M,X,CY,CZ,[24,24,24],()=>[Q.noir??Q.roc,0,0x0d0a12],{grp:31});
  // l'anneau : plus clair en bas, comme sur l'image de 2019, et une lueur qui tourne
  const n=64;for(let i=0;i<n;i++){const p=(a)=>[X,CY+R*cos(a),CZ+R*sin(a)],a=i/n*2*PI,teint=(E)=>{const w=Math.atan2(E.Z-CZ,E.Y-CY),k=.5-.5*sin(w+.5),t=.5+.5*cos(w+e/6*2*PI),v=max(0,min(3,floor(k*2.5+t*.9+(hash(E.x>>1,E.y>>1)-.5)*.5-(abs(hypot(E.Y-CY,E.Z-CZ)-R)>5.4?.5:-.2)))),c=[['cuivre',1.6,0x9a3a1c],['cuivre',3,0xd8602a],['jaune',2,0xf59a3a],['jaune',4,0xffd27a]][v];return [Q[c[0]],c[1],c[2]];};barre(M,p(a-.02),p(a+2*PI/n+.02),8.4,teint,32);}
  M.g=max(g0,M.g);},
 lampes:()=>[{p:[[X+40,CY-14,CZ],[X+40,CY+14,CZ-30]],f:3.4,r:90}]});
