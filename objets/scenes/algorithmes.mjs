// Chercher en coupant en deux : à chaque question, la moitié des fiches se couche. Quelques coups suffisent.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,SOLS,LY,plan,lettre}=A,{floor,abs,sin,cos,PI,round}=Math;
const F=9,N=choix(16,8),PAS=choix(16.4,11),Y1=choix(292,124),X0=44,X1=108,H=choix(58,41),CIBLE=choix(10,5);
// les fiches encore possibles, question après question
const G=[[0,N-1]];while(G.at(-1)[0]<G.at(-1)[1]){const [a,b]=G.at(-1),m=(a+b+1)>>1;G.push(CIBLE<m?[a,m-1]:[m,b]);}
const Q_=G.length,VIT=3; // chaque question : trois inclinaisons
const angle=(e,i)=>{const q=floor(e/VIT),r=e%VIT,[a,b]=G[q],debout=i>=a&&i<=b;if(debout)return 0;const [c,d]=G[q-1];const vient=i>=c&&i<=d;return vient?[.35,.95,1][r]:1;};
const E=[];for(let i=0;i<14;i++)E.push(0);for(let q=1;q<Q_;q++){E.push(q*VIT,q*VIT+1);for(let i=0;i<8;i++)E.push(q*VIT+2);}for(let i=0;i<14;i++)E.push(E.at(-1));E.push((Q_-1)*VIT+3);
export default A.atelier({etats:Q_*VIT+1,suite:E,debut:34,ms:120,
 batir(M,e){SOLS.signe(M,F,'algorithmes');const fin=e>=(Q_-1)*VIT+2,retour=e===Q_*VIT;
  for(let i=0;i<N;i++){const y=Y1-6-i*PAS,sens=i<CIBLE?1:-1,t=retour?(i===CIBLE?0:.4):angle(e,i),a=t*1.24*sens,on=i===CIBLE&&fin,n=[0,cos(a),-sin(a)*1],ex=3.4;
   // une fiche pivote autour de son pied : épaisseur le long de n, hauteur le long de h
   const h=[0,sin(a),cos(a)],p=[0,y,F+.4+(t>.9?1.2:0)],d=(v)=>v[1]*p[1]+v[2]*p[2],g=20+i;
   M.solide([[1,0,0,X1],[-1,0,0,-X0],[...n,d(n)+ex/2],[...n.map(v=>-v),-d(n)+ex/2],[...h,d(h)+H],[...h.map(v=>-v),-d(h)]],({X,Y,Z,n:m,lum})=>{const v=H-((Y-p[1])*h[1]+(Z-p[2])*h[2]),u=X-X0,q=m[1]*n[1]+m[2]*n[2];const c=on?'jaune':'lin';if(q>.5||q<-.5){if(on&&v<H)return v>8&&v<12?[Q.rouge,2,0xff7a50]:v>18&&v<H-8&&mod(v,8)<2&&u>8&&u<48?[Q.jaune,1]:[Q.jaune,q>.5?2.7:3,0xffe090];return v>8&&v<12&&u>8&&u<40?[Q.rouge,2]:v>18&&v<H-8&&mod(v,8)<2&&u>8&&u<30+((i*37+floor(v/8)*13)%24)?[Q.lin,1]:[Q.lin,lum*4+.2];}return [Q[c],lum*(on?3:4.2),on?0xffe090:0];},{grp:g});}
  M.solide(boite(X0-4,Y1-6-(N-1)*PAS-8,F,X1+4,Y1+2,F+.8),mur('noyer',2.6),{grp:10,sol:1});},
 lampes:()=>[{p:[[150,LY-20,170]],f:4.6,r:choix(130,100)}]});
