// Sept rangées, de 1 à 100. À chaque question, 50, 75, 62, 68, 71, 69 puis 70, la bande des nombres possibles raccourcit.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,bloc,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const I=[[1,100],[51,100],[51,74],[63,74],[69,74],[69,70],[70,70]],Q7=[50,75,62,68,71,69,70];
export default scene({u:[150,102],d:[66,66],h:[84,84],n:7,suite:tenir([0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,16]),debut:24,ms:170},(k,e)=>{const m=choix(28,26),W=choix(146,100),L=W-m,H=11,D=9;
 for(let i=0;i<7;i++){const x=(i-3)*D,z1=H*(7-i),[a,b]=I[i],u0=2+(a-1)/100*(L-3),u1=max(u0+choix(2.2,2.4),2+b/100*(L-3)),q=2+(Q7[i]-.5)/100*(L-3),fin=i===6;
  k.b(x-D/2,-W/2,0,x+D/2,W/2,z1,['mer',2.2],{face(u,v){if(v>H)return ['mer',2.2];if(v<1.2)return ['mer',3];
   if(u>=L)return i<=e&&mot(k,Q7[i]+(fin?'':'?'),u,v,L+m/2-1,H/2+.4,2)?(fin?['jaune',3.4,JAUNE]:['blanc',5,0xffffff]):['mer',1.6];
   if(u<2||u>L-1||v>H-1)return ['mer',2.2];if(i>e)return ['mer',1.2];
   return u>=u0&&u<=u1?(!fin&&abs(u-q)<.7?['rouge',2.6,ROUGE]:['jaune',3.2,JAUNE]):['mer',1.2];}});}});
