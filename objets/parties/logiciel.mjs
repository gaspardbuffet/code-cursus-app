// La fenêtre d'une application : une barre de titre, un menu, une image, un bouton. Le bouton s'enfonce, la jauge avance.
import * as A from '../atelier.mjs';const {Q,boite,mod,SOLS,mur}=A,{floor,abs,hypot,min}=Math;
const Y0=26,Y1=136,X=78,H=88;
export default A.atelier({etats:6,suite:A.tenir_([4,8],[0,3],[5,1],[1,2],[2,2],[3,2]),ms:240,
 batir(M,e){const F=SOLS.signe(M,9,'partie-logiciel'),z0=F+(6),z1=z0+H;for(const y of [Y0+16,Y1-28])M.solide(boite(X-22,y,F,X+10,y+12,F+7),mur('ardoise',4),{grp:5});
  M.solide(boite(X-8,Y0,z0,X,Y1,z1),({Y,Z,n,lum})=>{const u=Y1-Y,v=z1-Z,W=Y1-Y0;if(n[0]<.5)return [Q.acier,lum*3.8];if(v<13){for(const [i,r,k] of [[0,'rouge',3],[1,'jaune',2.6],[2,'vert',2.4]])if(hypot(u-8-i*8,v-6.5)<2.7)return [Q[r],k];return v>5&&v<8&&u>40&&u<74?[Q.bal,4]:[Q.bal,2];}if(u<26)return u>24.6?[Q.ecran,1]:mod(v-18,10)<4&&v>18&&v<66&&u>5&&u<[21,17,19,14,18][floor((v-18)/10)]?[Q.bal,floor((v-18)/10)===1?2:4]:[Q.lin,4];return [Q.blanc,4.6];},{grp:10});
  const pl=(u0,v0,u1,v1,ep,f,g)=>M.solide(boite(X,Y1-u1,z1-v1,X+ep,Y1-u0,z1-v0),(q)=>q.n[0]>.5?f(Y1-u0-q.Y,z1-v0-q.Z,q):[Q.acier,q.lum*3.6],{grp:g});
  pl(33,19,103,54,3,(u,v)=>hypot(u-54,v-10)<5?[Q.jaune,3]:v>23-Math.sin(u/8+.6)*5?[Q.mousse,v>30?2.4:3.4]:v>19-Math.sin(u/13+2)*8?[Q.mousse,1.6]:[Q.ecran,2],20);
  const av=[0,18,30,42,42,0][e];pl(33,60,103,65,2,(u)=>u<av/42*70?[Q.vert,3]:[Q.ecran,1],21);
  const bas=e===5;pl(69,71,103,82,bas?1.4:6,(u,v)=>{const a=u-11,b=v-5.5;return e===4&&(abs(b-2-a*1)<1.1&&a<2&&a>-3||abs(b+a-6)<1.1&&a>=2&&a<9)?[Q.blanc,5]:e!==4&&abs(b)<1.2&&u>8&&u<26?[Q.blanc,5]:[Q.rouge,bas?2.2:3];},22);
  pl(33,72,58,75,1.4,()=>[Q.ardoise,3.4],23);pl(33,78,50,81,1.4,()=>[Q.ecran,1],24);},
 lampes:()=>[{p:[[165,64,140]],f:4.8,r:120}]});
