// ELIZA, en 1966 : une machine à écrire reliée à l'ordinateur répond à la personne, une ligne après l'autre.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const LG=choix(['MA MERE','M\'INQUIETE.','','> PARLEZ-MOI','DE VOTRE','FAMILLE.'],['MA MERE','M\'INQUIETE.','','> PARLEZ-MOI','DE VOTRE','FAMILLE.']);
export default scene({u:[104,92],d:64,h:100,n:5,suite:tenir([0,6],[1,3],[2,3],[3,16],[4,1]),debut:14,ms:150},(k,e)=>{const n=[2,4,5,6,6][e],w=choix(76,72);
 // la table métallique, d'après la photo de l'IBM 2741
 k.b(-24,-w/2+2,0,24,-w/2+6,28,['acier',2.6]);k.b(-24,w/2-6,0,24,w/2-2,28,['acier',2.6]);k.b(18,-w/2+6,10,22,w/2-6,28,['acier',2]);k.b(-28,-w/2,28,28,w/2,31,['lin',3.4]);
 k.r(-20,-34,31,20,34,41,5,['lin',4]);k.b(-16,-30,41,2,30,48,['lin',3.6]);k.b(4,-26,41,19,26,42,['roc',1.4],{dessus:(u,v)=>u>1&&u<51&&mod(u-1+floor(v/3.7)*1.6,5)<3.8&&mod(v,3.7)<2.7?(v>11?(u>12&&u<40?['blanc',4.6]:null):['blanc',4.8]):null});
 k.M.solide(A.rondin(k.cx-6*k.s,k.cy-34*k.s,k.cy+34*k.s,k.z+49*k.s,4*k.s,16),({n,lum})=>[Q.roc,abs(n[1])>.5?2.6:.4+lum*2.4],{grp:k.M.g++});
 // le papier qui sort, avec l'échange
 const H=50,W=58;k.b(-9,-W/2,50,-7.6,W/2,50+H,['blanc',5],{mou:true,face(u,v){const i=floor((v-3)/6.8),q=v-3-i*6.8,j=n-6+i;if(u<2.2||u>W-2.2)return mod(v,4)<1.6?['lin',2]:['blanc',5,JOUR];if(i<0||j<0||i>5)return ['blanc',5,JOUR];const t=LG[i<6?i:0];if(i>=n||!t)return ['blanc',5,JOUR];return mot(k,t,u,q,5+(4*t.length-1)/2/k.s,2.8,1)?(i>2?['rouge',2,0xe04030]:['noir',0]):['blanc',5,JOUR];}});
 k.b(-7,((e*9)%30)-16,46,-3,((e*9)%30)-10,53,['acier',3.4]);});
