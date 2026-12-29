// Une ligne marque le lancement. Le code en C est traduit avant cette ligne, le code en Python après.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,arbre,enveloppe,socle,tenir,taille,mots,bloc,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const code=(k,x,y,t)=>feuille(k,x,y,0,24,32,(u,v)=>v<12?(mot(k,t,u,v,12,6.4,taille(k,22,t.length,2))?['blanc',5,0xffffff]:['mer',2.6]):lignes(k,u,v,3.5,15,17,4,4,1,1.7)?['ardoise',2]:['blanc',5,JOUR],{n:0});
export default scene({u:[150,104],d:[84,86],h:[56,58],n:2,suite:tenir([0,10],[1,4]),ms:150},(k,e)=>{const y=(a,b)=>choix(a,b),o=e?['jaune',3,JAUNE]:['vert',3,VERT],X=[-25,25];
 for(const x of X)k.b(x-14,-y(74,51),-2.4,x+14,y(74,51),0,['ardoise',3]);
 code(k,X[0],y(60,38),'C');code(k,X[1],y(60,38),'PYTHON');
 // la ligne de départ
 const l=y(-6,-5);k.b(-41,l-4,-1,41,l+4,.6,['blanc',4.6],{dessus:(u,v)=>mod(floor(u/4)+floor(v/5),2)<1?['noir',.4]:null});k.l([-40,l,0],[-40,l,34],1.1,['acier',3]);k.b(-41,l-y(24,18),34,-39,l+y(24,18),48,['rouge',2.8,ROUGE],{face:mots(k,['LANCEMENT'],y(48,36),14,['blanc',5,0xffffff],2)});
 const r=(x,q)=>robot(en(k,x,q,0,y(1,.9)),0,0,0,{oeil:o});r(X[0],y(24,10));r(X[1],y(-27,-19));
 puce(k,X[0],y(-56,-38),0,y(24,20),'eclair',{});puce(k,X[1],y(-59,-41),0,y(20,16),'eclair',{});});
