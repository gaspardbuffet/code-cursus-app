// Deux transistors en coupe. Sans tension sur la grille, les électrons restent dans la source. Avec une tension, ils passent vers le drain.
import * as P from '../pieces-objets.mjs';import {pile,levier,lampe,JAUNEF} from '../pieces-circuit.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
export default scene({u:[164,122],d:46,h:62,n:6,suite:[0,1,2,3,4,5],ms:170},(k,e)=>{const w=choix(70,56),z=w*.34,H=34;
 [0,1].forEach((on)=>{const y=(on?-1:1)*choix(41,32),X=12;
  k.b(-14,y-w/2,0,X,y+w/2,H,['ardoise',2.6],{mou:true,face(u,v){const s=u<z,d=u>w-z,zone=(s||d)&&v<20,canal=on&&v<6;
    // les électrons : un petit rond clair ; dans le passage, ils avancent
    if(zone||canal){const p=5.4,a=on?mod(u-e*p/6*2,p*1)-p/2:mod(u,p)-p/2,r=v<6?3:v<12?9:15;if(v<(canal&&!zone?6:18)&&(on||s)&&hypot(a,v-r)<1.35&&!(zone&&v>12))return ['jaune',3.4,JAUNEF];
     if(zone&&v>11&&mot(k,s?'SOURCE':'DRAIN',u-(s?0:w-z),v,z/2,15.4,1))return ['blanc',5,0xffffff];return ['mer',canal&&!zone?3.4:2.4,0x2a6cb0];}
    return null;}});
  // l'isolant, la grille, et les deux contacts
  k.b(-14,y-w/2+z-2,H,X,y+w/2-z+2,H+2.4,['blanc',4.6]);k.b(-14,y-w/2+z-1,H+2.4,X,y+w/2-z+1,H+14,on?['rouge',2.8,ROUGE]:['acier',2.6],{face:(u,v)=>mot(k,'GRILLE',u,v,(w-2*z+2)/2,6,1)?['blanc',5,0xffffff]:null});
  if(on)k.b(-4,y-5,H+14,-2,y+5,H+27,['rouge',2.8,ROUGE],{face:(u,v)=>ic(k,'eclair',u,v,5,6.5,7)?['blanc',5,0xffffff]:null});
  for(const s of [-1,1])k.b(-9,y+s*(w/2-z/2)-4,H,7,y+s*(w/2-z/2)+4,H+4,['jaune',2.6]);});
 // le socle commun
 k.b(-16,-choix(80,62),-3,14,choix(80,62),0,['roc',1.6]);});
