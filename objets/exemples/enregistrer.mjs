// Le rapport passe de la mémoire vive au disque. Quand le courant se coupe, il ne reste que sur le disque.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const rap=(k,x,y,z,on=true)=>feuille(k,x,y,z,22,27,(u,v)=>v>4&&v<7&&u>3&&u<13?['rouge',2.6,ROUGE]:null,{n:4});
export default scene({u:[136,100],d:56,h:62,n:5,suite:tenir([0,5],[1,2],[2,2],[3,10],[4,8]),debut:10,ms:150},(k,e)=>{const a=choix(36,26),b=choix(-34,-26),w=choix(58,42);
 barrette(k,0,a,0,w,{h:22,plein:e<4?4:0,mat:e<4?['vert',1.4]:['ardoise',1.6]});if(e<4)rap(k,-1,a,22);
 disque(k,2,b,0,choix(52,42),34,{h:12,f:(u,v)=>null});if(e>=3)rap(k,2,b,12);
 fleche(k,choix(20,22),a-4,b+14,{z:0,l:2.6,t:7});if(e===1||e===2)rap(k,8,e===1?a-choix(24,18):b+choix(26,20),e===1?26:22);});
