// Deux octets collés se lisent « é ». Les mêmes, séparés, se lisent « Ã » et « © ».
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const O=['mer',3,BLEU],R=['rouge',2.8,ROUGE],B=['blanc',5,0xffffff];
export default scene({u:[150,102],d:[40,84],h:62,n:2,suite:tenir([0,12],[1,6]),ms:160},(k,e)=>{const a=choix([0,44],[-24,16]),b=choix([0,-30],[20,-8]),t=choix(28,24),l=e*2,c=choix(1,1);
 const pose=(x,y,g,z=24)=>k.b(x-2,y-t*.5,z,x+2,y+t*.5,z+30,g==='É'?['vert',2,0x3fae7e]:['blanc',4.8],{mou:true,face:(u,v)=>ic(k,{'É':'eaigu','Ã':'atilde','©':'copie'}[g],u,v,t/2,15,g==='É'?14:18)?(g==='É'?B:['rouge',2.6,0xe04030]):null});
 cube(k,a[0],a[1]+12,0,24,'1',O,{encre:B,K:3});cube(k,a[0],a[1]-12,0,24,'2',O,{encre:B,K:3});k.b(a[0]-13,a[1]-26,1.6,a[0]+13.4,a[1]+26,6,(E)=>[Q.vert,E.n[2]>.5?2.6:E.lum*2.4]);pose(a[0],a[1],'É',24+l);
 const s=choix(20,17);for(const [d,n,g] of [[s,'1','Ã'],[-s,'2','©']]){cube(k,b[0],b[1]+d,0,24,n,O,{encre:B,K:3});pose(b[0],b[1]+d,g,24+l);}});
