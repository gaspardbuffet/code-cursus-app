// Le modèle ne fait qu'écrire ; un bras et des outils lui permettent d'agir. Il prend le billet pour Nantes et le pose sur le plateau.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,lettre,barre,rondes,boule}=A,{floor,abs,hypot,PI,sin,cos}=Math;
const F=9,BX=choix(46,40),BY=choix(166,92),PILE=choix([86,212],[84,133]),PLAT=choix([86,120],[84,51]);
// positions de la main : au-dessus de la pile, prise, trajet, dépôt
const T=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),H=F+42,P0=[PILE[0]-0,PILE[1]],P1=PLAT;
const arcA=(u)=>{const a0=Math.atan2(P0[1]-BY,P0[0]-BX),a1=Math.atan2(P1[1]-BY,P1[0]-BX),a=a0+(a1-a0)*u,r0=hypot(P0[0]-BX,P0[1]-BY),r1=hypot(P1[0]-BX,P1[1]-BY),r=r0+(r1-r0)*u;return [BX+cos(a)*r,BY+sin(a)*r];};
const ETATS=[[0,20,0,0],[0,5,0,0],[0,5,1,0],[0,22,1,0],[.2,28,1,0],[.4,32,1,0],[.6,32,1,0],[.8,28,1,0],[1,20,1,0],[1,5,1,0],[1,5,0,1],[1,22,0,1],[.75,30,0,1],[.5,32,0,1],[.25,30,0,1]];
const billet=(M,x,y,z,g,h=1)=>M.solide(boite(x-9,y-17,z,x+9,y+17,z+h),({X,Y,n,lum})=>{const u=y+17-Y,v=X-x+9;if(n[2]<.5)return [Q.lin,lum*3];if(v<4)return [Q.rouge,3];if(abs(u-25)<.6&&mod(v,3)<2)return [Q.lin,1.4];return lettre('NANTES',u-1.4,v-6.6)?[Q.roc,0]:v>13&&v<15&&u>2&&u<18?[Q.bal,3]:[Q.lin,4];},{grp:g,mou:true});
export default A.atelier({etats:ETATS.length,suite:A.tenir_([0,4],[1,2],[2,2],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,2],[10,3],[11,6],[12,1],[13,1],[14,1]),debut:9,ms:170,
 batir(M,e){SOLS.signe(M,F,'agents');const [u,dz,tient,pose]=ETATS[e];
  // la pile de billets, le plateau
  M.solide(boite(PILE[0]-14,PILE[1]-22,F,PILE[0]+14,PILE[1]+22,F+2),mur('sauge',3.8),{grp:10});for(let i=0;i<4;i++)billet(M,PILE[0]+(i%2?.8:-.6),PILE[1]+(i%3?-.8:.8),F+2+i,11+i);
  M.extrude(rondes(PLAT[0]-17,PLAT[1]-25,PLAT[0]+17,PLAT[1]+25,5),F,F+2,({n,lum,X,Y})=>n[2]>.5?[Q.pull,abs(X-PLAT[0])>14||abs(Y-PLAT[1])>22?3:1.6]:[Q.pull,lum*2.6],{grp:20});if(pose)billet(M,PLAT[0],PLAT[1],F+2,21);
  // le bras : un socle, deux segments, une pince. Le coude se calcule pour atteindre la main
  const [hx,hy]=arcA(u),hz=F+5+dz+10,sz=F+30,dx=hx-BX,dy=hy-BY,R=hypot(dx,dy),D=hypot(R,hz-sz),L1=54,L2=choix(56,58),c=Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)),al=Math.atan2(hz-sz,R)+Math.acos(c),er=cos(al)*L1,ez=sz+sin(al)*L1,E_=[BX+dx/R*er,BY+dy/R*er,ez];
  M.solide(fut(BX,BY,20,18,F,F+6,28),mur('acier',3.6),{grp:30});M.solide(fut(BX,BY,13,11,F+6,F+24,22),({Z,lum,n})=>[Q.blanc,lum*4.6-(abs(Z-F-9)<1?1.6:0)],{grp:31});boule(M,BX,BY,sz,11,({lum})=>[Q.rouge,lum*3.8],{grp:32});
  barre(M,[BX,BY,sz],E_,5,mur('blanc',4.6),33);boule(M,...E_,8,({lum})=>[Q.rouge,lum*3.8],{grp:34});const W_=[hx,hy,hz+4];barre(M,E_,W_,3.8,mur('blanc',4.6),35);boule(M,...W_,5,({lum})=>[Q.rouge,lum*3.8],{grp:36});
  M.solide(boite(hx-4,hy-7,hz-3,hx+4,hy+7,hz),mur('acier',3.4),{grp:37});for(const s of [-1,1])M.solide(boite(hx-2,hy+s*(tient?4:6)-1.4,hz-10,hx+2,hy+s*(tient?4:6)+1.4,hz-3),mur('acier',4),{grp:37});if(tient)billet(M,hx,hy,hz-11,38);
},
 lampes:()=>[{p:[[140,A.MY+choix(20,-10),165]],f:5.2,r:125}]});
