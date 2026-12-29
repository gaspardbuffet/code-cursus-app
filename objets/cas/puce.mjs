// 12 septembre 1958 : le circuit de Kilby, un éclat de germanium sur une plaquette, ses fils d'or, et une onde sur l'écran de mesure.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
export default scene({u:[140,106],d:[72,72],h:[84,84],n:8,suite:[0,1,2,3,4,5,6,7],ms:120},(k,e)=>{const a=choix(28,20),w=choix(64,54),H=66;
 // l'oscilloscope : un écran rond et des boutons
 k.r(-34,a-w/2,0,-2,a+w/2,H,3,['mer',1.8]);k.b(-2.4,a-w/2+3,3,-.6,a+w/2-3,H-3,['acier',3.4],{mou:true,face:(u,v)=>{const W=w-6,r=choix(20,18),x=u-W/2,y=v-23,d=hypot(x,y);if(d<r+2){if(d>r)return ['roc',1];const s=abs(y-sin((x/r)*PI*2+e*PI/4)*r*.45);return s<1.5?['vert',4,0xa8ffc8]:abs(x)<.5||abs(y)<.5?['vert',1,0x2a6a58]:['vert',.2,0x123c38];}
   if(v>49&&v<57){const q=mod(u-4,W/4),c=hypot(q-W/8+1,v-53);return c<3.4?['roc',c<1.2?3:1.2]:null;}return null;}});
 k.l([-18,a-w*.3,H+6],[-18,a+w*.3,H+6],1.6,['roc',1.6]);for(const s of [-1,1])k.l([-18,a+s*w*.3,H],[-18,a+s*w*.3,H+6],1.6,['roc',1.6]);
 // le circuit, posé sur sa plaquette de verre
 const y=choix(-40,-26),x=choix(12,20),l=choix(46,38);k.b(x-14,y-l/2,0,x+14,y+l/2,3,['ecran',2]);
 k.b(x-4,y-14,3,x+3,y+13,6.4,['roc',2.4],{dessus:(u,v)=>u<1.5||u>25.5?['acier',4]:null});
 for(const [p,q] of [[-15,-11],[-6,-3],[4,7],[13,10]]){k.b(x+7,y+p-2,3,x+11,y+p+2,4.4,['jaune',2.8]);const g=k.M.g++;k.l([x,y+q,6.4],[x+5,y+(p+q)/2,13],.75,['jaune',3.4,JAUNE],{g});k.l([x+5,y+(p+q)/2,13],[x+9,y+p,4.4],.75,['jaune',3.4,JAUNE],{g});}
 // les câbles vers l'écran
 pend(k,[-1,a-w/2+12,12],[x-9,y+l/2-5,3],-7,1.2,['rouge',3]);pend(k,[-1,a-w/2+22,12],[x+9,y+13,4],-9,1.2,['roc',1.6]);});
