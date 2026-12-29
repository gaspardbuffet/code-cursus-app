// Un simulateur trop lent, à Cambridge dans les années 1970 : la réponse se fait attendre à côté du terminal.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const QT=[0,.15,.3,.45,.6,.75,.9,1];
export default scene({u:[122,98],d:58,h:84,n:8,suite:QT.flatMap((_,i)=>[i,i,i,i]),debut:12,ms:170},(k,e)=>{const y=choix(24,20),w=60;
 // le terminal sur son bureau
 for(const [a,b] of [[-20,w/2-4],[16,w/2-4],[16,-w/2],[-20,-w/2]])k.b(a,y+b,0,a+4,y+b+4,22,['acier',3]);k.b(-22,y-w/2-2,22,24,y+w/2+2,25,['noyer',4]);
 k.r(-18,y-22,25,6,y+22,60,4,['lin',3.4]);k.b(5.4,y-18,30,7,y+18,56,['roc',1],{mou:true,face:vitre(36,26,(u,v,W,H)=>{const c=['vert',3,VERT];if(mot(k,'SIMULA',u,v,W*.44,5,1))return c;if(v>10&&v<16&&u>2&&u<W-2)return u<3||u>W-3||v<11||v>15?['vert',2,0x3fae7e]:(u-3)/(W-6)<QT[e]*.12+.04?c:['roc',.2,0x0c1c1c];if(v>18&&v<20&&u<4+((e*3)%12)&&mod(u,3)<1.6)return c;return ['roc',.2,0x0c1c1c];},1.6)});
 k.b(8,y-20,25,22,y+20,29,['lin',3.8],{dessus:(u,v)=>u>2&&u<38&&v>2&&v<12&&mod(u-2,4)<3&&mod(v-2,3.4)<2.4?['noyer',1.6]:null});
 sablier(k,2,choix(-32,-28),0,76,QT[e]);});
