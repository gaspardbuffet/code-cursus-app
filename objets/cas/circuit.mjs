// 1937 : l'additionneur de Stibitz sur la table de la cuisine. Deux relais, deux piles, deux ampoules et deux languettes, sur une planche.
import * as P from '../pieces-objets.mjs';import {pile,levier,lampe,JAUNEF} from '../pieces-circuit.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
export default scene({u:[134,104],d:[84,80],h:78,n:3,suite:tenir([0,9],[1,9],[2,9]),debut:20,ms:150},(k,e)=>{const w=choix(120,94),T=30,B=[[0,0],[0,1],[1,0]][e],pw=choix(92,76);
 for(const [x,y] of [[-30,-w/2+6],[-30,w/2-6],[30,-w/2+6],[30,w/2-6]])k.b(x-2.6,y-2.6,0,x+2.6,y+2.6,T,['noyer',2.8]);
 k.r(-36,-w/2,T,36,w/2,T+4,2,['noyer',3.4],{dessus:(u,v)=>{const a=mod(floor(u/6),2),b=mod(floor(v/6),2);return a&&b?['rouge',2.6]:a||b?['corail',3.4]:['blanc',4.6];}});
 const z=T+4,b=z+3;k.b(-24,-pw/2,z,22,pw/2,b,['sable',3.2]);
 // les piles rondes
 for(const i of [0,1]){const y=pw/2-9-i*15;k.f(-15,y,6.4,6.4,b,b+20,['roc',1.4],{n:16});k.f(-15,y,6.5,6.5,b+20,b+23,['jaune',2.6],{n:16});k.f(-15,y,1.8,1.8,b+23,b+25.4,['acier',4],{n:10});}
 // les relais : une bobine de cuivre et sa lame
 const R=[choix(4,2),choix(-20,-17)];R.forEach((y,i)=>{k.b(-20,y-9,b,-6,y+9,b+2,['acier',3]);k.b(-20,y+7,b+2,-6,y+9,b+15,['acier',3.4]);k.l([-13,y+7,b+8],[-13,y-6,b+8],4.4,['cable',2.4]);k.b(-18,y-9,b+13+(B[0]||B[1]?-1:1),-8,y+9,b+15,['acier',4]);});
 // les languettes et les ampoules
 const on1=e!==0,on2=e===2,L=[choix(26,22),choix(8,6)];L.forEach((y,i)=>{const p=i?on2:on1;k.b(9,y-6,b,13,y-3,b+4,['jaune',2.6]);k.l([11,y+6,b+1],[11,y-6,b+(p?4.6:10)],1.3,['acier',4]);});
 const M=[choix(-18,-14),choix(-35,-29)];M.forEach((y,i)=>P.ampoule(k,11,y,b,4.6,!!B[i]));
 fil(k,[[-15,pw/2-24,b+25],[-15,R[0]+12,b+25],[-15,R[0]+9,b+12]],.8,['rouge',3]);fil(k,[[-6,R[0],b+1.4],[4,R[0],b+1.4],[4,L[1]+4,b+1.4],[11,L[1]+6,b+1.4]],.8,['rouge',3]);fil(k,[[-6,R[1],b+1.4],[2,R[1],b+1.4],[2,M[0],b+1.4],[8,M[0],b+1.4]],.8,['rouge',3]);fil(k,[[11,L[1]-6,b+1],[11,M[1],b+1]],.8,['rouge',3]);
 // la tasse de la cuisine
 const ty=-w/2+7,tx=26;k.f(tx,ty,4.6,5.2,z,z+10,['blanc',4.8],{n:16,dessus:(a,c)=>hypot(a,c)<4?['terre',1.6]:null});});
