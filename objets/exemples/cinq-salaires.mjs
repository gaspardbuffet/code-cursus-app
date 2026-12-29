// Cinq piles de billets, une par salaire. Quatre sont basses, la cinquième est très haute. Une barre rouge marque la moyenne, et la pile du milieu, en jaune, la médiane.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
// Une planche : vingt et une vues, le cinquième salaire va de 2 600 à 102 600 euros, par pas de 5 000. Les hauteurs sont à l'échelle.
export const planche=true;
export default scene({u:[172,132],d:[46,42],h:[112,120],n:21,suite:Array.from({length:21},(_,i)=>i),ms:100},(k,e)=>{const s=2600+5000*e,L=[1800,2000,2200,2400,s],m=L.reduce((a,b)=>a+b)/5,H=(v)=>v/1140,p=choix(27,22),w=choix(23,19),t=12,x=14;
 L.forEach((v,i)=>{const y=(2-i)*p,h=H(v),c=i===2?['jaune',2.8,JAUNE]:['vert',2.6,0x5fd8a0];k.b(-t/2,y-w/2,0,t/2,y+w/2,h,c,{face:(u,q)=>h>4&&mod(h-q,4)<.7?['vert',1.4]:null,dessus:(u,q)=>hypot(u-w/2,q-t/2)<t*.27?[c[0],1.2]:u<1.6||q<1.6||u>w-1.6||q>t-1.6?null:null});if(h>4)k.b(t/2,y-3.4,0,t/2+.5,y+3.4,h,['blanc',4.4]);});
 // la médiane : une pancarte posée devant la pile du milieu
 // la moyenne : une barre entre deux montants, à sa hauteur
 const B=2.5*p+2,z=H(m)+1;for(const q of [-1,1])k.l([x,q*B,0],[x,q*B,26],1.2,['acier',3]);k.l([x,B,z],[x,-B,z],1.3,['rouge',3,ROUGE]);
 k.b(x+6,-choix(17,16),0,x+8,choix(17,16),choix(10,11),['jaune',2.8,JAUNE],{face:mots(k,['MEDIANE'],choix(34,32),choix(10,11),['noir',0],2)});
 k.b(x+1.5,B-3,z-1+1,x+3.5,B+choix(31,29),z+choix(10,11),['rouge',2.8,ROUGE],{face:mots(k,['MOYENNE'],choix(34,32),choix(10,11),['blanc',5,0xffffff],2)});});
