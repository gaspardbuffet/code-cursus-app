// Six cases, comme au jeu de l'oie : ticket, branche, demande, relecture, fusion, mise en ligne.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const I=['ticket','branche','lettre','oeil','fusion','globe'];
export default scene({u:[138,98],d:[78,90],h:[42,52],n:6,suite:tenir([0,3],[1,3],[2,3],[3,3],[4,3],[5,8]),debut:16,ms:180},(k,e)=>{const p=choix(45,31),q=choix(36,38),a=choix(36,27),pos=(i)=>i<3?[-q/2,p-i*p]:[q/2,-p+(i-3)*p];
 for(let i=0;i<5;i++){const [x,y]=pos(i),[X,Y]=pos(i+1);if(x===X)k.b(x-3,min(y,Y),0,x+3,max(y,Y),2,['ardoise',3]);else k.b(x,y-3,0,X,y+3,2,['ardoise',3]);}
 I.forEach((t,i)=>{const [x,y]=pos(i),on=i===e;k.r(x-13,y-a/2,0,x+13,y+a/2,5,3,on?(i===5?['vert',2,VERT]:['rouge',2.8,ROUGE]):i<e?['mer',3.4,0x2279b8]:['ardoise',2.6],{});k.b(x-8,y-a*.36,5,x-6,y+a*.36,5+a*.6,['blanc',4.8],{mou:true,face:(u,v)=>ic(k,t,u,v,a*.36,a*.3,a*.46)?['noir',0]:['blanc',5,JOUR]});});
 const [x,y]=pos(e);k.f(x+5,y,4.4,2.2,5,13,['jaune',2.6,JAUNE],{n:14});k.o(x+5,y,16,3.6,['jaune',2.8,JAUNE]);});
