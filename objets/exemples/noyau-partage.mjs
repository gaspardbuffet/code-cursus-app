// Une machine porte un seul noyau : trois piles sont posées dessus, chacune avec ses outils et son site.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,ic,mot,lignes,fil,pend,vitre,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
const M3=choix([42,0,-42],[42,0,-42]),W=36,PL=(k,y,z,h,mat,t,on)=>k.b(-14,y-W/2,z,14,y+W/2,z+h,mat,{face:(u,v)=>t&&mot(k,t,u,v,W/2,h/2,choix(2,1))?t==='OUTILS'?['noir',0]:['blanc',5,0xffffff]:null});
const machine=(k)=>k.b(-18,-64,0,18,64,13,["roc",2.2],{face:(u,v)=>u>112&&u<118&&v>4&&v<8?["vert",3.4,VERT]:u>8&&u<104&&(v>3&&v<5||v>8&&v<10)?["ardoise",2.2]:null});
export default scene({u:[150,140],d:50,h:[84,84],n:1,suite:[0]},(k)=>{machine(k);k.b(-16,-62,13,16,62,26,['rouge',2.6],{face:(u,v)=>mot(k,'NOYAU',u,v,62,6.5,choix(2,1))?['blanc',5,0xffffff]:null});for(const y of M3){PL(k,y,26,16,['jaune',2.8,JAUNE],'OUTILS');PL(k,y,42,16,['mer',4.4,BLEU],'SITE');}});
