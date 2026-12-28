// Une photo arrive en retard et pousse les boutons vers le bas.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,roue,boule,lettre,rondes,plan,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=9,X=70,W=choix(184,104),H=choix(120,122),CY=choix(160,82),Y1=CY+W/2,Y0=CY-W/2,Z0=F+4,ZT=Z0+H,HP=27,PH=[0,.12,.45,.85,1];
export default A.atelier({etats:5,suite:A.tenir_([0,9],[1,1],[2,1],[3,1],[4,12]),debut:14,ms:140,
 batir(M,e){SOLS.signe(M,F,'page-web');const h=PH[e]*HP,g=(r,n,f)=>[Q[r],n,f];
  M.solide(boite(X-22,CY-W*.32,F,X+14,CY+W*.32,Z0),mur('ardoise',4),{grp:1});
  M.solide(boite(X-9,Y0,Z0,X,Y1,ZT),({Y,Z,n,lum})=>{if(n[0]<.5)return [Q.acier,lum*3.8];const u=Y1-Y,v=ZT-Z;if(u<3||u>W-3||v>H-3)return [Q.roc,2];if(v<14){for(const [i,r] of [[0,'rouge'],[1,'jaune'],[2,'vert']])if(hypot(u-10-i*8,v-7)<2.6)return g(r,3);return u>38&&u<W-10&&v>4&&v<10?g('blanc',4.4):g('ecran',2);}
   if(v>19&&v<26&&u>10&&u<10+W*.5)return g('roc',1);return g('blanc',4.6,0xf4f0e6);},{grp:2,mou:true});
  const bloc=(u0,v0,w,hh,ep,m,k)=>M.solide(boite(X,Y1-u0-w,ZT-v0-hh,X+ep,Y1-u0,ZT-v0),(E)=>E.n[0]>.5?m(Y1-u0-E.Y,ZT-v0-E.Z,E):[Q.acier,E.lum*3.8],{grp:k});
  const L=W-20;if(h>3)bloc(10,31,L,h,5,(u,v)=>{const y=v+(HP-h);return hypot(u-L*.6,y-8)<4.6?g('jaune',4,0xffe08a):y>HP-5?g('mer',2,0x3a78b8):y>17-sin(u/13)*5?g('mousse',2.6,0x3f8a5a):g('mer',4,0x9ad0f0);},10);
  const t=31+(h>3?h+4:0),bh=23,ecrit=(T,u,v,w)=>lettre(T,u-(w-T.length*choix(8,4)*1)/2,v-(bh-choix(10,5))/2,choix(2,1));
  bloc(10,t,L,bh,3,(u,v)=>ecrit('ANNULER',u,v,L)?g('blanc',5,0xffffff):g('rouge',2.8,0xd8462e),11);if(t+2*bh+4<H-1)bloc(10,t+bh+4,L,bh,3,(u,v)=>ecrit('MODIFIER',u,v,L)?g('blanc',5,0xffffff):g('mer',2.8,0x3a68b8),12);
  // le pointeur ne bouge pas : il visait « Modifier », il est maintenant devant « Annuler »
  const vy=31+bh+4+bh*.5,uy=choix(146,72),px=X+9,S=[[0,0],[0,25],[6,19.5],[10.5,29],[15,27],[10.8,17.8],[18.5,17.8]],K=[];
  for(let j=0;j<30;j++)for(let i=0;i<20;i++){let c=false;for(let a=0,b=6;a<7;b=a++){const [xa,ya]=S[a],[xb,yb]=S[b];if((ya>j+.5)!==(yb>j+.5)&&i+.5<(xb-xa)*(j+.5-ya)/(yb-ya)+xa)c=!c;}if(c)K.push([i,j]);}
  const D=new Set(K.map(k=>k.join())),rang={};for(const [i,j] of K)(rang[j]??=[]).push(i);for(const [j,l] of Object.entries(rang)){let a=l[0],p=l[0];const pose=(a,b)=>M.solide(boite(px,Y1-uy-b-1,ZT-vy-j*1-1,px+5,Y1-uy-a,ZT-vy-j*1),({Y,n,lum})=>{if(n[0]<.5)return [Q.roc,1];const i=floor(Y1-uy-Y);return D.has((i-1)+','+j)&&D.has((i+1)+','+j)&&D.has(i+','+(+j+1))&&D.has(i+','+(+j-1))?[Q.blanc,5]:[Q.roc,0];},{grp:60});for(const i of l.slice(1)){if(i!==p+1){pose(a,p);a=i;}p=i;}pose(a,p);}
 },lampes:()=>[{p:[[150,A.MY-30,160]],f:3.8,r:120}]});
