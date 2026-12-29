// Un distributeur de billets : 49,99 euros sur le compte, 50 demandés. Refusé.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[100,92],d:60,h:100,n:3,suite:tenir([0,8],[1,7],[2,14]),debut:16,ms:140},(k,e)=>{const w=68;
 k.b(-24,-w/2,0,4,w/2,96,['mer',3.6],{mou:true,face(u,v){if(v<16)return mot(k,'BANQUE',u,v,w/2,8.4,min(2,k.K))?['blanc',5,0xffffff]:['mer',2,0x2279b8];return u<3||u>w-3?['mer',2.4]:v>58?['acier',2.6]:['acier',3.4];}});
 // l'écran
 k.b(4,-w/2+7,46,6,w/2-7,78,['roc',1.4],{mou:true,face:vitre(w-14,32,(u,v,W,H)=>{const f=['bal',.8,0x24366b],b=['blanc',5,0xffffff];if(mot(k,'SOLDE',u,v,k.s>1?12:13,6,1))return ['bal',4,0xa9c6d8];if(mot(k,'49.99',u,v,W-15,6,k.s>1.2?1:1))return b;if(e>0){if(mot(k,'RETRAIT',u,v,k.s>1?15:16,13.4,1))return ['bal',4,0xa9c6d8];if(mot(k,'50',u,v,W-15+6/k.s,13.4,1))return b;}if(e>1&&v>17.4)return mot(k,'REFUSE',u,v,W/2,22.6,k.s>1.1?2:1)?['blanc',5,0xffffff]:['rouge',2.6,0xe04030];return f;},2)});
 // le clavier, la fente de la carte, la trappe des billets restée fermée
 k.b(4,-w/2+4,34,18,w/2-4,37,['acier',3.6],{dessus:(u,v)=>{const a=u-9,b=v-2;if(a>0&&a<24&&b>0&&b<11)return mod(a,6)<4.4&&mod(b,3.7)<2.6?(a>18?[['rouge',3],['jaune',2.6],['vert',2]][floor(b/3.7)]:['blanc',4.6]):['acier',2.4];return null;}});
 k.b(4,-w/2+10,40,6.4,-w/2+26,43.4,['roc',1],{face:(u,v)=>e<2&&v>1.2&&v<2.4?['vert',3,VERT]:v>1&&v<2.4?['rouge',3,ROUGE]:null});k.b(4.2,-w/2+13,41.2,14,-w/2+23,42.4,['jaune',2.6]);
 k.b(4,-w/2+12,17,6.4,w/2-12,25,['roc',1.4],{face:(u,v)=>v>3&&v<5?['noir',0]:null});});
