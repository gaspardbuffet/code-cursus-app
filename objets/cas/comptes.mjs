// La soupe de Karim se laisse regarder. La poubelle qui l'effacerait reste cadenassée.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[108,92],d:56,h:64,n:2,suite:tenir([0,16],[1,2],[0,2],[1,2]),ms:150},(k,e)=>{
 const y=choix(24,20),s=en(k,0,y,0,1.1);s.f(0,0,24,25,0,2.4,['blanc',4.6],{n:30});s.f(0,0,11,21,2.4,20,['mer',3.6],{n:30});s.f(0,0,21,22,20,23,['blanc',4.8],{n:30,dessus:(a,b)=>{const d=hypot(a,b);if(d>19)return null;const q=hypot(a+5,b-4)<3||hypot(a-6,b+6)<2.6||hypot(a-3,b-9)<2.2;return q?['vert',2.4]:hypot(a-9,b-2)<2||hypot(a+9,b+7)<2?['blanc',4.8]:['cable',2];}});
 s.l([4,-4,20],[-6,12,38],1.1,['acier',4]);s.o(-6.6,13,39,2,['acier',4]);
 s.b(20,-9,4,23,9,15,['blanc',4.8],{face:(u,v)=>mot(s,'KARIM',u,v,9,5.5,1)?['noir',0]:null});
 // la poubelle et son cadenas
 const t=en(k,2,choix(-28,-24),0,1.1);t.f(0,0,12.4,15,0,30,['ardoise',3.2],{n:22});const l=e*1.8;t.f(0,0,16.4,16.4,30+l,34+l,['ardoise',3.8],{n:26});t.b(-2,-5,34+l,2,5,37+l,['ardoise',3]);t.b(13,-3,24,17.6,3,33,['acier',4]);cadenas(t,18.6,0,9,18);});
