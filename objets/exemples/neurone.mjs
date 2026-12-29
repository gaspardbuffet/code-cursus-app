// Une règle graduée, le citron à gauche, le pamplemousse à droite. « Gros » avance de 3 vers le pamplemousse, « jaune » recule de 4 vers le citron. L'arrivée, −1, est du côté du citron.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,bloc,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[146,120],d:[40,40],h:[62,76],n:3,suite:tenir([2,14],[0,4],[1,7]),ms:180},(k,e)=>{const U=choix(13.4,11),B=5*U,Z=choix(12,15),H=choix(17,26),p=[0,3,-1][e],W=['blanc',5,0xffffff],N=['noir',0];
 // deux marches : la moitié gauche va au citron, la droite au pamplemousse
 for(const [a,b,m] of [[0,B,['blanc',4.8]],[-B,0,['blanc',4.8]]]){k.b(-17,a,0,0,b,Z+H,m);
  k.b(0,a,0,15,b,Z,m,{face:(u,v)=>{const y=b-u,q=-y/U,n=round(q);return abs(n)<5&&abs(q-n)*U<.55&&v<(n?3:5)?N:null;}});}
 // un pas : un bloc et sa pointe
 const pas=(x,z,a,b,L,m,i)=>{const s=b>a?1:-1,c=b-s*.6,g=k.M.g++,y0=-max(a,c)*U,y1=-min(a,c)*U;k.b(x-5,y0,z,x+5,y1,z+H-2,m,{g,face:mots(k,L,y1-y0+3,H-2,i,2)});for(let j=0;j<8;j++){const f=(j+1)/9*(H-2)/2,A0=-(c+s*.6*j/8)*U,A1=-(c+s*.6*(j+1)/8)*U;k.b(x-5,min(A0,A1),z+f,x+5,max(A0,A1),z+H-2-f,m,{g});}};
 if(e>0)pas(-7,Z+H,0,3,['GROS','+3'],['ardoise',2.6],W);
 if(e>1)pas(6,Z,3,-1,['JAUNE','-4'],['jaune',2.8,JAUNE],N);
 // le repère : où on en est
 k.b(15,-p*U-choix(6,7.5),1,17,-p*U+choix(6,7.5),Z-1,['rouge',2.8,ROUGE],{face:mots(k,[p>0?'+3':String(p)],choix(12,15),Z-2,W,2)});
 const c=en(k,-8,4.2*U,Z+H,1);c.o(0,0,6.4,[6.4,8.6,6.4],['jaune',2.8,JAUNE]);c.o(0,8.4,6.4,[2,2.8,2],['jaune',2.6]);c.o(0,-8.4,6.4,[2,2.8,2],['jaune',2.6]);
 const q=en(k,-8,-4.15*U,Z+H,1);q.o(0,0,choix(11,9.6),choix(11.5,10),['cable',2.4]);});
