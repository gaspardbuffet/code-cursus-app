// Mai 2017, à l'hôpital : l'écran du chariot de soins est verrouillé, le dossier de la patiente ne s'ouvre plus.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[108,94],d:58,h:86,n:4,suite:tenir([0,4],[1,2],[2,9],[3,2],[2,9]),debut:8,ms:150},(k,e)=>{const y=choix(8,6),R=e>=2;
 // le chariot
 for(const [a,b] of [[-16,-26],[16,-26],[16,26],[-16,26]]){k.f(a,y+b,2.6,2.6,0,4,['roc',1],{n:12});k.l([a,y+b,4],[a,y+b,30],1.1,['acier',4]);}k.b(-19,y-30,8,19,y+30,11,['blanc',4.6]);k.b(-19,y-30,28,19,y+30,32,['blanc',4.8]);
 k.b(-10,y-22,11,14,y+2,19,['mer',4],{face:(u,v)=>ic(k,'croix',u,v,12,4,0)?null:abs(u-12)<1&&v>1.4&&v<6.6||abs(v-4)<1&&abs(u-12)<2.6?['blanc',5]:null});
 // l'écran
 moniteurC(k,y,(u,v,W,H)=>{if(R){if(cad(u-W/2,v-H*.4))return ['blanc',5,0xffffff];if(v>H-9&&v<H-3&&u>5&&u<W-5)return u<5+(W-10)*(e===3?.3:.5)?['jaune',3,JAUNE]:['rouge',1,0x851a28];return e===3?['rouge',2,0xc42f2a]:['rouge',2.6,0xe04030];}if(e===1)return ['noir',0,0x0a0a14];if(v<6)return ['vert',2,0x3fae7e];if(u<16)return hypot(u-9,v-12)<3||hypot((u-9)*.8,v-20)<4.4?['mer',3,0x2279b8]:['blanc',5,JOUR];if(v>9&&v<24){const q=17+(abs(u-30)<1.5?-6:abs(u-32.5)<1.5?5:0);return abs(v-q)<.9?['rouge',2.6,ROUGE]:['blanc',5,JOUR];}return lignes(k,u,v,18,26,W-24,2,3)?['ardoise',3]:['blanc',5,JOUR];});
 k.b(8,y-14,32,17,y+14,34,['blanc',4.4],{dessus:(u,v)=>mod(u,4)<2.8&&mod(v,3)<2?['acier',3]:null});
 // la perfusion
 const Y=y-choix(40,36);for(const a of [0,2.1,4.2])k.l([-4,Y,2],[-4+10*cos(a),Y+10*sin(a),1],1,['acier',3.4]);k.l([-4,Y,1],[-4,Y,78],1,['acier',4]);k.l([-4,Y-7,78],[-4,Y+7,78],.9,['acier',4]);k.b(-6,Y-6,60,-2,Y+6,76,['ecran',2,0x8cc0e0],{face:(u,v)=>v>6?['mer',5.4,BLEU]:null});fil(k,[[-3,Y,60],[-2,Y+2,48],[2,Y+5,40],[2,y-30,31]],.6,['blanc',4]);});
function moniteurC(k,y,f){k.b(-10,y-4,32,-4,y+4,38,['roc',1.6]);k.b(-9,y-28,36,-5,y+28,74,['roc',2.2],{mou:true,face:vitre(56,38,f,2.2)});}
const cad=(a,b)=>(abs(a)<7&&b>-1&&b<9&&!(hypot(a,b-3)<1.6||abs(a)<.8&&b>3&&b<6.4))||(hypot(a,b+1)<5.4&&hypot(a,b+1)>3&&b<0);
