// Les tests sont verts, la barrière est levée : le colis part vers le site publié.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const OK=true;
export default scene({u:[140,102],d:46,h:62,n:4,suite:tenir([0,4],[1,4],[2,4],[3,8]),debut:OK?15:9,ms:170},(k,e)=>{const L=choix(68,49),b=choix(8,6),c=OK?[choix(52,37),choix(26,20),choix(-10,-8),choix(-36,-26)][e]:[choix(52,37),choix(40,29),choix(30,22),choix(30,22)][e];
 k.b(-12,-L+choix(34,24),0,12,L,8,['roc',2],{dessus:(u,v)=>mod(u+e*2,8)<1.4?['roc',1]:null});
 // le portique des tests
 k.b(-18,b-7,0,-12,b+7,46,['acier',3.4]);k.b(12,b-7,0,18,b+7,46,['acier',3.4]);k.b(-18,b-7,46,18,b+7,54,['acier',3.6]);const vu=e>0;k.b(18,b-14,28,20,b+14,56,vu?(OK?['vert',2,VERT]:['rouge',2.8,ROUGE]):['ardoise',2],{face:(u,v)=>vu&&ic(k,OK?'coche':'croix',u,v,14,14,17)?['blanc',5,0xffffff]:null});
 if(!OK||!vu)k.b(-12,b-1,14,12,b+1,20,['rouge',2.8],{cote:(u)=>mod(u,8)<4?['blanc',4.8]:null});
 colis(k,0,c,8,18,(u,v,a,h)=>ic(k,'page',u,v,a/2,h/2,7)?['noir',0]:null,{mat:['cable',2.4,0xffb050]});
 // le site
 const y=-L+choix(16,11),w=choix(34,24),on=OK&&e===3;k.b(-4,y-w/2,0,0,y+w/2,44,on?['vert',2,0x3fae7e]:['ardoise',2.4],{mou:true,face:(u,v)=>ic(k,'globe',u,v,w/2,20,w*.6)?(on?['blanc',5,0xffffff]:['ardoise',1.4]):null});});
