// Deux vélos et leurs batteries. Celle du vélo 12 descend à 80 %, celle du vélo 47 reste à 100 %.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,bloc,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[112,96],d:[70,70],h:58,n:3,suite:tenir([0,8],[1,1],[2,14]),debut:14,ms:150},(k,e)=>{const W=choix(108,94);[['12',[100,90,80][e],-24,['rouge',2.8,ROUGE]],['47',100,24,['mer',3.6]]].forEach(([n,c,x,m])=>{
  k.b(x-10,-W/2,-2.4,x+10,W/2,0,['ardoise',3]);const v=en(k,x,W/2-32,0,1);velo(v,0,0,0,m);
  k.b(x+3.4,W/2-46,13,x+5,W/2-24,30,['blanc',4.8],{face:(u,t)=>mot(k,n,u,t,11,8.5,choix(3,2))?['noir',0]:null});
  const w=choix(36,28),y=-W/2+w/2+2,h=42,b=c<100?['jaune',2.6,JAUNE]:['vert',3,VERT];k.b(x-6,y-7,h,x+6,y+7,h+4,['acier',3.6]);
  k.b(x-8,y-w/2,0,x+8,y+w/2,h,['roc',1.6],{face(u,t){if(t<15)return mot(k,c+'%',u,t,w/2,8,2)?['blanc',5,0xffffff]:null;const s=floor((t-15)/5.4),q=t-15-s*5.4;return s<0||s>4||q>4.2||u<3||u>w-3?null:(5-s)*20<=c||(c===90&&!s&&q>2.1)?b:['ardoise',1.2];}});});});
