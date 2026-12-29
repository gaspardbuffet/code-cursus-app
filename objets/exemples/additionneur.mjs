// Deux interrupteurs, une boîte qui additionne, et deux lampes qui valent 2 et 1.
import * as P from '../pieces-objets.mjs';import {pile,levier,lampe,JAUNEF} from '../pieces-circuit.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
// Une planche de quatre vues : 0+0, 0+1, 1+0, 1+1. Si le dessin bouge, revoir les zones à toucher dans js/contenu/1-machine.js.
export const planche=true;
export default scene({u:[172,124],d:[76,76],h:66,n:4,suite:[0,1,2,3],ms:100},(k,e)=>{const V=[e>>1,e&1],y0=choix(56,40),c=choix(6,3),w=(v)=>v?['rouge',3,ROUGE]:['ardoise',2.4],S=[V[0]&V[1],V[0]^V[1]],l=choix(34,28),r=choix(12,10),L=choix([-37,-70],[-28,-54]);
 V.forEach((v,i)=>{const x=i?22:-20;fil(k,[[x,y0,1.6],[x,c+14,1.6]],1.5,w(v));levier(k,x,y0,0,!!v,{l});k.b(x+10,y0-6,0,x+12,y0+6,12,['blanc',4.8],{face:(u,q)=>mot(k,String(v),u,q,6,6,2)?(v?['rouge',2.6]:['noir',0]):null});});
 fil(k,[[10,c-10,1.6],[10,L[0],1.6]],1.5,w(S[0]));fil(k,[[-18,c-10,1.6],[-18,L[1],1.6],[10,L[1],1.6]],1.5,w(S[1]));
 const p=choix(18,14);k.r(-28,c-p,0,28,c+p,22,3,['mer',2.6]);k.b(27.6,c-p+4,3,29,c+p-4,19,['roc',1],{face:(u,v)=>abs(u-p+4)<1.6&&abs(v-8)<7||abs(v-8)<1.6&&abs(u-p+4)<7?['blanc',5,0xffffff]:null});
 S.forEach((v,i)=>{const x=10;lampe(k,x,L[i],0,r,!!v);k.b(x+r+1,L[i]-6,0,x+r+3,L[i]+6,12,['blanc',4.8],{face:(u,q)=>mot(k,'21'[i],u,q,6,6,2)?['noir',0]:null});});});
