// Un tableau de vingt-cinq carreaux, cinq par rangée. Un carreau bleu foncé porte un 0, un carreau rouge porte un 1.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
// Une planche de deux vues : tout éteint, puis tout allumé. La page découpe la seconde, carreau par carreau (moule « mosaique »).
// Si le dessin bouge, revoir la place de la grille dans js/moules.js.
export const planche=true;
export default scene({u:[214,120],d:60,h:[86,104],n:2,suite:[0,1],ms:100},(k,e)=>{const T=22,n=5,L=n*T,b=5,z=9;
 for(const s of [-1,1])k.r(-17,s*44-6,0,17,s*44+6,z,2,['noyer',2.2]);
 k.r(-7,-L/2-b,z,5,L/2+b,z+L+2*b,2,['noyer',3]);k.b(4,-L/2-1,z+b-1,5.6,L/2+1,z+b+L+1,['roc',1],{mou:true});
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){const y=L/2-c*T,h=z+b+L-r*T;k.b(5,y-T+1.4,h-T+1.4,8.4,y-1.4,h-1.4,e?['rouge',3,ROUGE]:['mer',1.5],{face:(u,v)=>mot(k,e?'1':'0',u,v,(T-2.8)/2,(T-2.8)/2,2)?(e?['blanc',5,0xffffff]:['acier',3.6]):null});}});
