// Du plus proche au plus loin de la puce : le cache, tout petit, la mémoire vive, plus grande, et le stockage, un grand meuble.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,bloc,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[146,102],d:[66,68],h:74,n:6,suite:Array.from({length:6},(_,i)=>[i,i,i]).flat(),ms:150},(k,e)=>{const a=choix(52,36),b=choix(6,4),c=choix(-48,-33),b0=['blanc',5,0xffffff];
 puce(k,-4,a,0,30,null);k.b(-9,a-6,4,1,a+6,12,['rouge',2.8,ROUGE],{dessus:(u,v)=>ic(k,'eclair',u,v,6,5,6)?b0:null});
 barrette(k,-4,b,0,choix(42,28),{h:26});
 const w=choix(42,34),h=70;k.b(-22,c-w/2,0,12,c+w/2,h,['noyer',3],{face:(u,v)=>{const q=(h-3)/5,i=floor((v-1.5)/q),r=v-1.5-i*q;if(u<2||u>w-2||r<1||r>q-1||i<0||i>4)return ['noyer',2];return abs(r-q/2)<1&&abs(u-w/2)<4?['jaune',2.6]:['noyer',3.8];}});
 fil(k,[[14,a-14,1.4],[14,c+w/2,1.4]],1.2,['ardoise',2]);k.o(14,a-14-mod(e,6)/5*(a-14-c-w/2),2.4,2.6,['rouge',3,ROUGE]);
 for(const [y,L,W] of [[a,['CACHE'],choix(34,26)],[b,choix(['MÉMOIRE','VIVE'],['MÉMOIRE','VIVE']),choix(40,28)],[c,['STOCKAGE'],choix(44,34)]]){const H=choix(18,16);k.b(26,y-W/2,0,28,y+W/2,L.length>1?H:choix(11,10),['blanc',4.8],{face:mots(k,L,W,L.length>1?H:choix(11,10),['noir',0],2)});}});
