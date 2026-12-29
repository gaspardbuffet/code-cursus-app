// La puce lit 512, ajoute 1, et range 513 dans la mémoire vive.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[126,100],d:[70,84],h:58,n:4,suite:tenir([0,7],[1,3],[2,5],[3,9]),debut:16,ms:150},(k,e)=>{const a=choix(28,22),b=choix(-34,-26),w=choix(62,50),x=choix(-6,-12);
 barrette(k,x,a,0,w,{h:18});k.b(x-2,a-w/2+4,18,x+1,a+w/2-4,42,['roc',1.4],{mou:true,face:vitre(w-8,24,(u,v,W,H)=>mot(k,e<3?'512':'513',u,v,W/2,H/2,max(3,floor(k.s*1.9)))?(e<3?['jaune',3,JAUNE]:['vert',3,VERT]):['roc',.2,0x0c1c1c],2)});
 const X=choix(6,18);puce(k,X,b,0,34,'+1',{vif:e===2?['rouge',3,ROUGE]:['blanc',5,0xffffff]});
 fleche(k,x+choix(14,16),a-w/2+(e===3?-8:14),e===3?a-w/2+14:a-w/2-8+choix(0,0),{l:2,t:5.4,z:0,mat:['rouge',3,ROUGE]});});
