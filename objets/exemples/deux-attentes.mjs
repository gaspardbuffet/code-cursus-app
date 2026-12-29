// Derrière, les attentes de quatre sites se suivent et durent 4 secondes. Devant, elles se superposent et durent 1 seconde.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,bloc,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[150,102],d:[56,60],h:[60,70],n:6,suite:tenir([0,3],[1,3],[2,3],[3,3],[4,14]),debut:12,ms:170},(k,e)=>{const p=choix(28,18),y0=choix(72,49),C=[['mer',3.6],['vert',2,0x3fae7e],['cable',2.4,0xffb050],['rouge',2.8,ROUGE]],h=11;
 const barre=(x,i,y,z)=>k.b(x-8,y-p,z,x+8,y,z+h,C[i],{face:(u,v)=>u<.8?['roc',1]:mot(k,String(i+1),u,v,p/2,h/2,choix(2,2))?['blanc',5,0xffffff]:null});
 const prix=(x,y,t)=>k.b(x-1.5,y-choix(24,20),0,x+1.5,y,choix(22,20),['roc',1.4],{face:mots(k,[t],choix(24,20),choix(22,20),['jaune',3.2,JAUNE])});
 for(const x of [-18,18])k.b(x-10,-choix(74,51),-2.4,x+10,y0+1,0,['ardoise',2.6]);
 for(let i=0;i<4;i++)if(e>=i)barre(18,i,y0-i*p,0);if(e>3)prix(18,y0-4*p-choix(4,3),'4 S');
 for(let i=0;i<4;i++)barre(-18,i,y0,i*h);prix(-12,y0-p-choix(4,3),'1 S');});
