// Deux portiques avant les billets : le code, puis le solde. Chacun peut arrêter la carte.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const Y5=(e)=>choix([62,34,6,-20,-20],[42,24,4,-14,-14])[e];
export default scene({u:[150,104],d:52,h:58,n:5,suite:tenir([0,4],[1,3],[2,3],[3,3],[4,7]),debut:14,ms:170},(k,e)=>{const p=choix([48,-6],[33,-5]),w=8;
 k.b(-14,choix(-74,-50),0,14,choix(72,50),4,['ardoise',2.6]);p.forEach((y,i)=>{const ok=e>i;k.b(-14,y-4,4,-9,y+4,42,['mer',4]);k.b(9,y-4,4,14,y+4,42,['mer',4]);k.b(-14,y-4,42,14,y+4,52,['mer',4]);
  k.b(14,y-13,28,16,y+13,52,['roc',1.4],{face:(u,v)=>(i?ic(k,'euro',u,v,13,12,16):ic(k,'cadenas',u,v,13,12,16))?(ok?['vert',3,VERT]:['blanc',5,0xffffff]):null});
  k.b(14,y-6,10,18,y+6,22,ok?['ardoise',2]:['rouge',2.8,ROUGE],{face:(u,v)=>ic(k,'croix',u,v,6,6,8)?(ok?['ardoise',3]:['blanc',5,0xffffff]):null});});
 billets(k,0,choix(-56,-38),4,e===4?5:3,choix(28,20),18);k.b(-6,Y5(e)-8,5,6,Y5(e)+8,6.4,['jaune',2.6,JAUNE],{dessus:(u,v)=>v>3&&v<5?['noir',0]:null});});
