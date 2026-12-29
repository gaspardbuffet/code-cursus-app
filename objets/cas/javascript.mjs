// Une pile de quarante-deux crêpes, bien trop haute, à côté de la caisse qui affiche 42.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
const NB=[4,14,28,42];
export default scene({u:[108,92],d:58,h:84,n:4,suite:tenir([0,8],[1,1],[2,1],[3,16]),debut:12,ms:130},(k,e)=>{
 // la pile
 const y=choix(28,24);k.f(0,y,20,22,0,2.4,['blanc',4.8],{n:28});for(let i=0;i<NB[e];i++){const a=hash(i,2)-.5,b=hash(i,7)-.5,q=i/42*2;k.f(a*(1.6+q),y+b*(1.6+q),17+hash(i)*1.2,17.4,2.4+i*1.72,2.4+i*1.72+1.72,['cuivre',i%2?3.5:2.7],{n:24,dessus:(x,Y)=>hypot(x,Y)>15?['cuivre',2.6]:hash(floor(x/3),floor(Y/3),i)>.72?['cuivre',2.4]:['cuivre',3.6]});}
 k.b(-3,y-3,2.4+NB[e]*1.72,4,y+4,5.4+NB[e]*1.72,['jaune',3]);
 // la caisse
 const t=en(k,0,choix(-26,-22),0,1);t.b(-20,-22,0,18,22,12,['corail',1.4],{face:(u,v)=>abs(v-6)<1&&abs(u-22)<7?['acier',4]:v<1.4?['corail',.6]:null});t.b(-18,-20,12,14,20,18,['lin',3.4],{dessus:(u,v)=>v>14&&v<30&&u>4&&u<36?(mod(u-4,6.4)<5&&mod(v-14,5.4)<4?(u>29?['rouge',3]:['blanc',5]):['lin',2.2]):null});
 t.b(-14,-3,18,-10,3,28,['acier',3]);t.b(-16,-21,26,-10,21,48,['roc',2],{mou:true,face:vitre(42,22,(u,v,W,H)=>mot(t,['4','4','42','42'][e],u,v,W/2,H/2,max(2,floor(t.s*2.6)))?(e>1?['rouge',3,ROUGE]:['vert',3,VERT]):['roc',.2,0x0c1c1c],1.8)});});
