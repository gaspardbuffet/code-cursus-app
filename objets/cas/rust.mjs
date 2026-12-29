// L'ascenseur est en panne, au fond du palier. L'escalier est dégagé : vingt et une marches, une par étage, mènent à la porte du 21e.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const N=21,L=choix(5.2,3.7),HM=choix(3,3),Y0=N*L/2+choix(12,9);
A.GENS.tony={peau:['peauA',3],teint:'clair',oeil:['noir',0],cheveux:['acier',2],coiffe:'court',haut:['mer',3],bas:['roc',2],pieds:['roc',1],l:0};
const M_=[1,3,6,9,12,15,18,20];
export default scene({u:[146,104],d:[62,66],h:[98,98],x:choix(6,8),n:9,suite:tenir([0,3],[1,2],[2,2],[3,2],[4,3],[5,2],[6,2],[7,2],[8,4]),debut:10,ms:220,gens:(M,k,e)=>{if(e<8){const i=M_[e];personne(M,en(k,0,0,(i+1)*HM),0,Y0-24-(i+.5)*L,'tony','poches',0,{},PI*1.5,30);}}},(k,e)=>{
 // l'ascenseur, porte fermée, hors service
 k.b(-14,Y0-24,-3,14,Y0,0,['lin',3.6]);k.b(-38,Y0-24,-3,-14,Y0,42,['acier',3],{mou:true,face:(u,v)=>v<8?(mot(k,'0',u,v,12,4.4,1)?['jaune',3,JAUNE]:['roc',1]):u<2||u>22?null:v>16&&v<30&&u>4&&u<20?(ic(k,'croix',u,v,12,23,9)?['blanc',5,0xffffff]:['rouge',2.6,0xe04030]):abs(u-12)<.5?['roc',1]:['acier',3.8]});
 // les marches : une par étage
 for(let i=0;i<N;i++){const y=Y0-24-i*L;k.b(-14,y-L,0,14,y,(i+1)*HM,['brique',1.7],{g:900,mou:true,dessus:()=>['lin',4.2]});}
 // le palier et la porte du 21e
 const y=Y0-24-N*L,h=N*HM;k.b(-14,y-22,0,14,y,h,['brique',1.7],{g:900,mou:true,dessus:()=>['lin',4.2]});k.b(-20,y-22,0,-14,y,h,['brique',1.7],{g:900,mou:true});k.b(-20,y-22,h,-14,y,h+30,['brique',2.4],{mou:true,face:(u,v)=>u>5&&u<18&&v>9?(e>=7?['jaune',3,JAUNE]:hypot(u-15.6,v-20)<.9?['jaune',2.6]:['mer',3.4]):mot(k,'21',u,v,11.4,4.8,1)?['blanc',5,0xffffff]:null});});
