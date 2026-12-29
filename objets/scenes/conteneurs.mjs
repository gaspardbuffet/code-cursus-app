// Un conteneur ouvert sur le côté : dedans, un ordinateur au travail, des livres (les bibliothèques) et des outils. Tout voyage ensemble.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,ic,mot,lignes,fil,pend,vitre,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
const L=choix(56,33),H=46,X0=-17,X1=17,TOLE=['cable',1.7],CADRE=['cable',2.5];
const cotele=(u,v,h=H)=>v<3||v>h-3?CADRE:mod(u,5)<1.6?['cable',.9]:null;
export default scene({u:[150,96],d:[84,84],h:[66,66],n:5,suite:tenir([0,4],[1,4],[2,4],[6,12],[4,3]),debut:14,ms:140,x:choix(-8,-7),y:choix(4,3),
 lampes:(e)=>[{p:[[92,A.MY,92]],f:5.4,r:120},{p:[[170,A.MY-60,260]],f:1.9,r:320}]},(k,e)=>{
 // le plancher, le fond, le bout de droite, puis le toit et ses montants
 k.b(X0,-L,0,X1,L,3,CADRE,{face:(u)=>abs(u-L*.62)<4||abs(u-L*1.38)<4?['roc',.6]:null});k.b(X0+1,-L+2,3,X1-1,L-2,3.8,['noyer',3],{dessus:(u,v)=>mod(v,5)<.8?['noyer',2]:null});
 k.b(X0,-L,3,X0+2,L,H,TOLE,{face:(u,v)=>mod(u,5)<1.6?['cable',.7]:['cable',1.3]});k.b(X0,-L,3,X1,-L+2,H,TOLE);k.b(X0,L-2,3,X1,L,H,TOLE,{cote:(u,v)=>cotele(u,v,H-3)});
 k.b(X0,-L,H-2,X1,L,H+1,CADRE,{dessus:(u,v)=>v<2||v>32||u<2||u>2*L-2?null:mod(u,7)<2?['cable',1.4]:['cable',2.05]});
 for(const y of [-L,L-3])k.b(X1-3,y,0,X1,y+3,H+1,CADRE);for(const y of [-L,L-4])for(const z of [0,H-2])k.b(X1-4,y-.4,z,X1+.5,y+4.4,z+4,['ardoise',2]);
 // la porte ouverte, avec ses barres
 k.b(X1,-L-1.6,2,X1+30,-L,H-1,TOLE,{cote:(u,v)=>v<2||v>H-6||u<2||u>28?CADRE:mod(u,5)<1.4?['cable',.9]:null});
 // le bureau et son ordinateur
 const y=choix(-2,-10),w=choix(40,30);k.b(-4,y-w/2,11,14,y+w/2,13,['noyer',3.6]);for(const a of [-w/2,w/2-2])k.b(11.5,y+a,3.8,13.5,y+a+2,11,['noyer',2.4]);k.b(-4,y-w/2,3.8,-2,y+w/2,11,['noyer',2]);
 const ew=choix(28,24),eh=19;P.panneau(k,7,y,13,ew,eh,vitre(ew,eh,(u,v,W,hh)=>{if(v<2.6)return ['rouge',2.8,ROUGE];const i=floor((v-4.4)/3.2),q=v-4.4-i*3.2;if(i>=0&&i<3&&i<min(e,3)&&q<1.5){if(u>1.5&&u<3.5)return ['vert',3.4,VERT];if(u>5.5&&u<5.5+[14,9,12][i]*W/24)return ['blanc',5,0xffffff];}return ['ardoise',.8,P.ECRAN];},1.6),{mat:['lin',4],pied:2.4,ep:2.4});
 k.b(9.6,y-7,13,13.4,y+7,14,['lin',3.6],{dessus:(u,v)=>mod(u,2.4)<.6||mod(v,2.4)<.6?['lin',2.4]:null});
 // les livres : les bibliothèques du programme
 const by=choix(38,21),bw=choix(24,18),C=[['mer',3.4],['jaune',2.6],['vert',2],['rouge',2.8],['blanc',4.2],['mer',2.2],['terre',3]];
 k.b(-4,by-bw/2,3.8,10,by+bw/2,35,['noyer',2.6]);for(const z of [7,21])k.b(9,by-bw/2+2,z,10.6,by+bw/2-2,z+11.5,['roc',.6],{});
 [7,21].forEach((z,r)=>{let q=by-bw/2+2.6,i=r*3;while(q<by+bw/2-4.4){const l=2.6+hash(i,r)*1.6,h=8+hash(i,7)*3;k.b(8,q,z,13.4,q+l,z+h,C[(i*2+r)%7],{face:(u,v)=>v>1.6&&v<3?['blanc',4.6]:null});q+=l+.3;i++;}});
 // la caisse à outils, seulement quand la place le permet
 if(PAVE){const o=-41;k.b(-1,o-10,3.8,13,o+10,14,['mer',2.8],{face:(u,v)=>v>3&&v<4.4?['mer',1.6]:abs(u-10)<2&&v>2&&v<6?['acier',4]:null});k.l([6,o-7,14],[6,o-7,19],.8,['acier',3.6]);k.l([6,o+7,14],[6,o+7,19],.8,['acier',3.6]);k.l([6,o-7,19],[6,o+7,19],1.1,['rouge',3]);}
 // la lampe du plafond
 k.b(4,-choix(16,10),H-4,9,choix(12,2),H-2,['jaune',4,0xffe9b0]);});
