// Une machine reçoit deux étiquettes, 80 € et 25 %, et rend une étiquette à 60 €.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const etq=(k,x,y,z,t,mat=['blanc',4.8],enc=['noir',0],w=26)=>{k.b(x-1,y-w/2,z,x+.6,y+w/2,z+15,mat,{mou:true,face:(u,v)=>hypot(u-3.4,v-7.5)<1.5?['roc',1]:mot(k,t,u,v,w/2+2,7.5,max(1,floor((w-7)*k.s/4/t.length)))?enc:null});};
export default scene({u:[146,104],d:56,h:70,n:4,suite:tenir([0,7],[1,2],[2,2],[3,11]),debut:14,ms:140},(k,e)=>{const w=choix(56,42),a=e===1?8:0;
 k.b(-20,-w/2,0,14,w/2,40,['corail',1.4],{face:(u,v)=>v>8&&v<24&&u>7&&u<w-7?(mot(k,'SOLDES',u,v,w/2,16,choix(3,1))?['blanc',5,0xffffff]:['roc',1]):v>30&&v<34&&mod(u,6)<3?['corail',.6]:null});
 k.f(-3,0,8,20,40,56,['acier',3.6],{n:28,dessus:(x,y)=>hypot(x,y)<17?['roc',.6]:null});k.o(-3+0,w/2-5,43,3.4,e===2?['vert',3,VERT]:['jaune',3,JAUNE]);
 // le tapis
 k.b(-10,-choix(72,51),0,12,-w/2,10,['roc',2],{dessus:(u,v)=>mod(u+e*2,8)<1.4?['roc',1]:null});k.b(-10,w/2,0,12,choix(72,51),10,['roc',2],{dessus:(u,v)=>mod(u+e*2,8)<1.4?['roc',1]:null});
 const q=choix(28,24);etq(k,4,choix(56,39)-(e===1?choix(12,8):0),10,'80€',undefined,undefined,q);etq(k,-3,0,54-(e===1?6:0),'25%',['jaune',2.6,JAUNE],undefined,q);if(e===3)etq(k,4,-choix(54,38),10,'60€',['rouge',2.8,ROUGE],['blanc',5,0xffffff],q);});
