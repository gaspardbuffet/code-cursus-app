// À gauche, un panier garde des carnets et porte leur nombre. Des flèches partent de lui vers les trois endroits d'une même page : l'icône, le total et le bouton « Commander ».
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
// Une planche : neuf vues, de 1 à 9 carnets.
export const planche=true;
export default scene({u:[190,166],d:[70,62],h:[96,100],n:9,suite:Array.from({length:9},(_,i)=>i),ms:100},(k,e)=>{const N=e+1,w=choix(86,68),h=69,py=choix(-34,-30),K=['noir',0],W=['blanc',5,0xffffff],Y=['jaune',3,JAUNE],R=['rouge',2.8,ROUGE],g2=choix(2,1);
 // la page : trois rangées, séparées par un filet
 const H=h/3,rang=[(u,v)=>ic(k,'panier',u,v,w*.36,H/2,choix(19,17))?['mer',2.4]:mot(k,String(N),u,v,w*.68,H/2,max(2,round(k.s*2)))?K:null,
  (u,v)=>mot(k,'TOTAL '+N*4+'€',u,v,w/2,H/2,g2)?K:null,
  (u,v)=>u>4&&u<w-4&&v>5&&v<H-5?(mot(k,'COMMANDER '+N,u,v,w/2,H/2,g2)?W:R):null];
 panneau(k,-10,py,0,w,h,(u,v)=>{if(u<2||v<2||u>w-2||v>h-2)return null;const i=min(2,floor(v/H));return rang[i](u,v-i*H)??(i&&v-i*H<1&&u>6&&u<w-6?['blanc',3.4]:['blanc',5,JOUR]);},{mat:['ardoise',2.4],ep:5,pied:5});
 // le panier : sa caisse porte le nombre, et les carnets dépassent
 const cy=choix(62,58),cw=42,x0=-22,x1=4;
 k.b(x0,cy-cw/2,0,x1,cy+cw/2,26,Y,{face:(u,v)=>mot(k,String(N),u,v,cw/2,13,max(3,round(k.s*2.4)))?K:null});
 for(let i=0;i<N;i++){const y=cy+cw/2-4-i*4.5;k.b(x0+4,y-3.2,26,x1-4,y,42,[['corail',2.6],['mer',3],['vert',2.8,VERT]][i%3],{face:(u,v)=>v>3&&v<7?['blanc',4.6]:null});}
 // les flèches : un tronc sort du panier, trois branches vont vers la page
 const fin=py+w/2+1,ty=fin+choix(23,20),x=-6,z=(i)=>5+h-H*(i+.5),O=['jaune',2.6];
 fil(k,[[x,cy-cw/2+4,z(2)],[x,ty,z(2)],[x,ty,z(0)]],2,O);
 for(let i=0;i<3;i++){fil(k,[[x,ty,z(i)],[x,fin+7,z(i)]],2,O);const g=k.M.g++;for(let j=0;j<16;j++){const r=.5+j*.42;k.b(x-1.5,fin+j*.5,z(i)-r,x+2.5,fin+j*.5+.5,z(i)+r,O,{g});}}});
