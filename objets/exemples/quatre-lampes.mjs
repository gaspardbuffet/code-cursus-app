// Un compteur au-dessus de quatre lampes, qui valent 8, 4, 2 et 1. Il affiche la somme des lampes allumées.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
// Une planche : les seize nombres, de 0 à 15, rangés de haut en bas dans un seul fichier. La page montre celui qui correspond aux lampes touchées.
// Si le dessin bouge, revoir les zones à toucher dans js/contenu/1-machine.js.
export const planche=true;
export default scene({u:[150,122],d:[46,40],h:[84,84],n:16,suite:Array.from({length:16},(_,i)=>i),ms:100},(k,e)=>{const w=choix(128,104),p=(w-8)/4,x=choix(8,7),t=e<10?' '+e:String(e),on=(i)=>e>>3-i&1;
 // le compteur, derrière et plus haut
 const c=choix(29,29);k.r(-23,-c-4,0,-3,c+4,78,3,['mer',2.6]);k.b(-4,-c,44,-2,c,75,['roc',1],{mou:true,face:(u,v)=>{const i=u<c?0:1,q=u-i*c;if(q<2||q>c-2||v<2||v>29)return null;return mot(k,t[i],q,v,c/2,15.5,max(2,floor(k.s*3)))?['noir',0]:abs(v-15.5)<.4?['lin',2]:['blanc',4.8,JOUR];}});
 // les lampes, et la valeur de chacune
 k.r(-4,-w/2,0,x+13,w/2,16,3,['mer',2.6]);k.b(x+12,-w/2+4,2,x+14,w/2-4,14,['roc',1],{mou:true,face:(u,v)=>{const i=floor(u/p);return mot(k,'8421'[i]??'',u-i*p,v,p/2,6,2)?(on(i)?['jaune',3,JAUNE]:['ardoise',3.4]):null;}});
 for(let i=0;i<4;i++)ampoule(k,x+3,w/2-4-(i+.5)*p,16,choix(9.5,8.6),!!on(i));});
