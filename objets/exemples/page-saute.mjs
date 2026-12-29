// Un téléphone. Le doigt vise Modifier, puis la photo arrive, pousse les boutons, et Annuler se retrouve sous le doigt.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,bloc,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
// Un seul téléphone. Le doigt ne bouge pas, la photo arrive.
export default scene({u:[88,84],d:48,h:80,n:2,suite:tenir([0,9],[1,13]),debut:9,ms:170},(k,e)=>{const w=56,h=74,photo=e===1,Z=photo?22:0,b0=['blanc',5,0xffffff];
 const b=(t,v0,c,u,v,W)=>v>v0&&v<v0+13&&u>2&&u<W-2?(mot(k,t,u,v,W/2,v0+6.8,taille(k,W-8,8,2))?b0:c):null;
 tel(k,-4,4,(u,v,W)=>{if(v<5)return ['ardoise',2,0x596083];if(Z&&v>7&&v<29){if(!photo)return u>2&&u<W-2&&(u<3.4||u>W-3.4||v<8.4||v>27.6)&&mod(u+v,4)<2?['ardoise',3]:['blanc',5,JOUR];if(u>2&&u<W-2)return hypot(u-W*.72,v-13)<3?['jaune',3,JAUNE]:v>20+2*sin(u*.4)?['mer',3,0x2279b8]:['mer',5,0x8cd8e0];}
  return b('ANNULER',9+Z,['rouge',2.8,ROUGE],u,v,W)??b('MODIFIER',24+Z,['mer',3.4,0x2279b8],u,v,W)??['blanc',5,JOUR];},{w,h});
 const z=1.6+h-1.6-31;k.l([-3,-16,z],[10,-16,z-4],2.6,['peauB',3]);k.r(9,-21.5,z-11,20,-10.5,z-1,3,['peauB',3]);});
