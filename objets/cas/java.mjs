// Un magnétoscope ouvert : le nouveau processeur n'a pas les mêmes pattes que l'ancien, son programme est à réécrire.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const Z=[26,18,12,18];
export default scene({u:[122,96],d:78,h:66,n:4,suite:tenir([0,8],[1,1],[2,7],[3,1]),debut:3,ms:140},(k,e)=>{const w=choix(108,90),W=w/2;
 k.b(-34,-W,0,30,W,3,['roc',1.6]);k.b(-34,-W,3,-32,W,22,['roc',2.2]);k.b(-32,W-2,3,30,W,22,['roc',2.2]);k.b(-32,-W,3,30,-W+2,22,['roc',2.2]);
 k.b(-31,-W+3,3,26,W-3,4,['vert',1.2],{dessus:(u,v)=>mod(u,11)<1&&hash(floor(u/11),floor(v/9))>.35||mod(v,9)<1&&hash(floor(u/11),floor(v/9),4)>.4?['vert',2]:null});
 // la mécanique : deux bobines et le tambour
 for(const y of [W-20,W-44])k.f(-10,y,9,9,4,12,['blanc',4.4],{n:22,dessus:(a,b)=>hypot(a,b)<3?['roc',1]:hypot(a,b)<7.4?['terre',1.4]:null});k.f(14,W-32,7,7,4,16,['acier',4],{n:22,dessus:(a,b)=>hypot(a,b)<2?['roc',1]:null});
 for(const [x,y] of [[-24,-W+10],[-24,-W+18],[18,-W+12]]){k.f(x,y,3,3,4,13,['mer',3],{n:12});}
 // la façade
 k.b(28,-W,0,31,W,22,['roc',2],{face:(u,v)=>u>6&&u<w*.44&&v>4&&v<11?['roc',.4]:u>w*.6&&u<w*.6+23&&v>5&&v<13?(mot(k,'0:00',u,v,w*.6+11.5,9,1)&&e%2===0?['vert',3,VERT]:['roc',.2,0x0c1c1c]):v>15&&v<18&&mod(u,9)<5&&u>6&&u<w-6?['acier',2.6]:null});
 // l'emplacement, trop petit, et la puce neuve au-dessus
 const y=-W+choix(32,28);k.b(-13,y-11,4,9,y+11,5.4,['jaune',2],{dessus:(u,v)=>u>2.4&&u<19.6&&v>2.4&&v<19.6?['roc',.6]:null});
 puce(k,-2,y,Z[e]+8,30,'NEUF'.slice(0,0)||'croix',{mat:['roc',2.4],vif:['rouge',3,ROUGE]});});
