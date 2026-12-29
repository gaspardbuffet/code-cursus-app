// Une pile, deux interrupteurs qui se suivent et une lampe. La lampe s'allume seulement si les deux sont fermés.
import * as P from '../pieces-objets.mjs';import {pile,levier,lampe,JAUNEF} from '../pieces-circuit.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
// Une planche de quatre vues : 00, 01, 10, 11. Si le dessin bouge, revoir les zones à toucher dans js/contenu/1-machine.js.
export const planche=true;
export default scene({u:[172,128],d:60,h:66,n:4,suite:[0,1,2,3],ms:100},(k,e)=>{const A1=e>>1,B1=e&1,on=e===3,a=choix(70,50),b=choix(-68,-50),y1=choix(28,19),y2=choix(-18,-15),l=choix(34,28),w=(v)=>v?['rouge',3,ROUGE]:['ardoise',2.4];
 fil(k,[[-8,a+6,30],[-18,a+6,30],[-18,a+6,1.6],[-18,b,1.6],[-6,b,1.6]],1.5,w(on));fil(k,[[-8,a-6,30],[-8,a-16,30],[-8,a-16,1.6],[8,a-16,1.6],[8,y1,1.6]],1.5,w(1));fil(k,[[8,y1,1.6],[8,y2,1.6]],1.5,w(A1));fil(k,[[8,y2,1.6],[8,b,1.6]],1.5,w(on));
 pile(k,-8,a,0,choix(1,.9));levier(k,8,y1,0,!!A1,{l});levier(k,8,y2,0,!!B1,{l});lampe(k,2,b,0,choix(12,10),on);
 [[y1,A1],[y2,B1],[b,+on]].forEach(([y,v])=>k.b(18,y-6,0,20,y+6,12,['blanc',4.8],{face:(u,q)=>mot(k,String(v),u,q,6,6,2)?(v?['rouge',2.6]:['noir',0]):null}));});
