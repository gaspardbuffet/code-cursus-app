// Le bouton « Acheter » vient d'être touché : la théière tombe dans le panier.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const Z=[44,44,30,15,9,9];
export default scene({u:[122,100],d:64,h:74,n:6,suite:tenir([0,9],[1,2],[2,1],[3,1],[4,12]),debut:16,ms:120},(k,e)=>{const y=choix(30,24);
 tel(k,-8,y,(u,v,w,h)=>{if(v<5)return ['corail',1,0xd0466a];if(v>h-15&&v<h-4&&u>3&&u<w-3)return mot(k,'ACHETER',u,v,w/2,h-9.5,1)||0?['blanc',5,0xffffff]:e===1?['rouge',2,0xff9a7a]:['rouge',3,ROUGE];if(v>9&&v<36&&u>3&&u<w-3)return ic(k,'theiere',u,v,w/2,22,22)?['mer',4,BLEU]:['lin',3.4,JOUR];return ['blanc',5,JOUR];},{w:40,h:62});
 // le doigt
 const q=e===1?0:5;k.l([-4+q,y-6,13],[9+q,y-6,13],2.2,['peauB',3]);k.r(7+q,y-11,7,17+q,y-1,16,3,['peauB',3]);k.r(16+q,y-11,7,28+q,y-1,16,2,['mer',3]);
 // le panier : une corbeille tressée ouverte
 const p=en(k,6,choix(-28,-24),0,1.1),b=(x0,y0,x1,y1,g)=>p.b(x0,y0,0,x1,y1,18,(E)=>{const u=(E.X+E.Y)/p.s,v=E.Z/p.s;return E.n[2]>.5?[Q.noyer,4]:[Q.noyer,(mod(floor(u/3)+floor(v/2.4),2)?3.2:2.2)*(E.n[0]>.5?1.1:.8)];},{g});
 const g=k.M.g++;if(e>=2)theiere(p,0,0,e===4?6:Z[e],1.15);else if(e<2&&0)0;b(-14,-19,-11.6,19,g);b(-14,16.6,14,19,g);b(-14,-19,14,-16.6,g);p.b(-13,-18,0,13,18,2,['noyer',2]);b(11.6,-19,14,19,g);
 let a=null;for(let i=0;i<=12;i++){const t=PI*i/12,c=[-13+0*t,17*cos(t),18+16*sin(t)];if(a)p.l(a,c,1.2,['noyer',3.6],{g});a=c;}});
