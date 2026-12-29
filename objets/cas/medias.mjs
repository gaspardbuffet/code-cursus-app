// Un café-crème illisible : le portable du gérant montre le bon menu, l'ardoise du site montre des signes à la place des accents.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const S='CAFÉ CRÈME',B='CAFÃ© CRÃ¨ME';
export default scene({u:[178,104],d:70,h:78,n:1,nt:1,suite:[0]},(k)=>{const y1=choix(46,25),y2=choix(-40,-24);
 portable(k,PAVE?6:22,y1,(u,v,w,h)=>v<6?['mer',4,BLEU]:mot(k,PAVE?S:'CAFÉ',u,v,w/2,h*(PAVE?.44:.42),2)||!PAVE&&mot(k,'CRÈME',u,v,w/2,h*.7,2)?['noir',0]:PAVE&&lignes(k,u,v,w*.24,h*.66,w*.5,2,5)?['ardoise',3]:['blanc',5,JOUR],{w:choix(76,48),h:choix(46,38)});
 const x=choix(4,-14),w=choix(78,56),h=70;k.l([x-2,y2+w*.38,0],[x-2,y2+w*.38,12],1.6,['noyer',3]);k.l([x-2,y2-w*.38,0],[x-2,y2-w*.38,12],1.6,['noyer',3]);
 k.b(x-4,y2-w/2,8,x,y2+w/2,h,['noyer',3.4],{mou:true,face(u,v){if(u<3||v<3||u>w-3||v>h-11)return null;v-=2;const C=w/2;if(mot(k,'MENU',u,v,C,9,k.K))return ['jaune',3,JAUNE];
   if(PAVE?mot(k,B,u,v,C,26,2):mot(k,'CAFÃ©',u,v,C,23,2)||mot(k,'CRÃ¨ME',u,v,C,34,2))return ['cable',1.4,ROUGE];if(lignes(k,u,v,w*.16,choix(37,44),w*.66,choix(3,2),6,4))return ['acier',3.4,0xa0a8c0];return ['roc',.7,0x20223c];}});
 A.tasse(k.M,k.cx+(x+15)*k.s,k.cy+(y2-choix(10,6))*k.s,k.z,'blanc',1.1*k.s);});
