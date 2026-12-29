// Avril 1956 : une grue pose un conteneur sur le pont de l'Ideal-X, à côté des autres.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,ic,mot,lignes,fil,pend,vitre,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
const ALU=['blanc',4],B=['cable',1.8];
const boite=(k,x,y,z,mat,c,l=24)=>k.b(x-6.5,y-l/2,z,x+6.5,y+l/2,z+14,mat,{face:(u,v)=>v<1.2||v>12.8||u<1.2||u>l-1.2?[mat[0],mat[1]+.7]:mod(u,3.2)<1?[mat[0],mat[1]-.8]:null,cote:(u,v)=>mod(u,3.2)<1?[mat[0],mat[1]-1.1]:null});
const HAUT=[26,16,7,0,0,0];
export default scene({u:[172,104],d:[56,56],h:[104,92],n:6,suite:tenir([0,4],[1,3],[2,3],[3,9],[2,1],[1,1],[0,2]),debut:0,ms:150,y:choix(2,2)},(k,e)=>{
 const A0=choix(78,48),P1=choix(-52,-26),PR=choix(-82,-50),L2=22,forme=(d,a=0)=>[[-L2+d,A0-d],[L2-d,A0-d],[L2-d,P1],[L2*.62-d*.6,P1-(P1-PR)*.62],[a,PR+d*1.5],[-L2*.62+d*.6,P1-(P1-PR)*.62],[-L2+d,P1]];
 P.plat(k,forme(2),0,7,['rouge',1.8],{g:100});P.plat(k,forme(0),7,21,['roc',2.2],{g:101});P.plat(k,forme(0),21,23,['blanc',4.6],{g:102});P.plat(k,forme(2),23,23.6,['terre',2.6],{g:103});
 // le château, la cheminée et le mât
 const c=choix(60,34),q=choix(12,9);k.b(-15,c-q,23.6,15,c+q,39,['blanc',4.6],{face:(u,v)=>v>5&&v<9&&mod(u-3,6)<3?['ardoise',1,JAUNE]:null});k.b(-12,c-q+2,39,12,c+q-3,50,['blanc',4.4],{face:(u,v)=>v>3&&v<7?(mod(u,5)<.9?['blanc',4]:['mer',1.6,JAUNE]):null});k.b(-13,c-q+1,50,13,c+q-2,51.6,['blanc',4.8]);
 k.f(-4,c+q-6,4.6,4,51.6,63,['rouge',2.6]);k.f(-4,c+q-6,4.1,4,63,66,['roc',1.4]);k.l([5,c-q+4,51.6],[5,c-q+4,72],.9,['jaune',2.4]);k.l([5,c-q-1,65],[5,c-q+9,65],.7,['jaune',2.4]);
 // les conteneurs déjà posés
 const L=choix([[-9,30],[-9,4],[-9,-22],[9,30],[9,-22]],[[-9,8],[-9,-18],[9,-18]]);for(const [x,y] of L)boite(k,x,y,23.6,ALU);
 // celui qui descend, ses quatre câbles et le crochet
 const y=choix(4,8),z=23.6+HAUT[e],h=z+14,cr=h+choix(17,15);boite(k,9,y,z,B);for(const i of [-1,1])for(const j of [-1,1])k.l([9+i*5.5,y+j*11,h],[9,y,cr],.55,['acier',4.4]);k.b(7,y-2,cr,11,y+2,cr+6,['jaune',2.8]);k.l([9,y,cr+6],[9,y,cr+13],.8,['ardoise',2]);});
