// Un circuit : une pile, un interrupteur et une ampoule sur un même fil. L'interrupteur se ferme, l'ampoule s'allume.
import * as P from '../pieces-objets.mjs';import {pile,levier,lampe,JAUNEF} from '../pieces-circuit.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
export default scene({u:[146,104],d:[74,72],h:64,n:2,suite:tenir([0,9],[1,14]),debut:12,ms:140},(k,e)=>{const a=choix(54,42),b=choix(-50,-34),f=choix(20,22),on=e===1,w=on?['rouge',3,ROUGE]:['rouge',2];
 fil(k,[[-12,a+6,30],[-20,a+6,30],[-20,a+6,1.6],[-20,b,1.6],[-6,b,1.6]],1.5,w);fil(k,[[-12,a-6,30],[-12,a-17,30],[-12,a-17,1.6],[f,a-17,1.6],[f,12,1.6]],1.5,w);fil(k,[[f,-8,1.6],[f,b,1.6],[6,b,1.6]],1.5,w);
 pile(k,-12,a,0,1);levier(k,f,choix(2,0),0,on,{l:choix(30,26)});lampe(k,0,b,0,choix(13,12),on);});
