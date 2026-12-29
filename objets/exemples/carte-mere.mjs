// Une carte mère et ses connecteurs, numérotés : 1 le processeur, 2 la mémoire vive, 3 le stockage, 4 la carte graphique, 5 le chipset.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,ic,mot,mots,fil,pend,puce,barrette,pancarte,fleche,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI}=Math;
export default scene({u:[178,124],d:[104,124],h:[52,48],n:1,ms:1000},(k)=>{const w=choix(170,116),x0=choix(-50,-60),x1=-x0,z=3,T=z,L=w/2;
 k.b(x0,-L,0,x1,L,z,['vert',1.2],{dessus:(u,v)=>{if(min(u,v,w-u,x1-x0-v)<1.6)return ['vert',2];const a=floor(u/22),b=floor(v/18),r=hash(a,b,3)>.5?mod(u,3.6)<.9:mod(v,3.6)<.9;return ['vert',r&&hash(a,floor(v/9),7)>.4?2:1.2];}});
 for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]])k.f(a*(x1-5),b*(L-5),2.4,2.4,z,z+.8,['jaune',3],{n:12});
 const n=(t,x,y,h=z)=>{k.l([x-1,y,h],[x-1,y,h+5],.9,['acier',3]);k.b(x-1.6,y-6,h+4,x,y+6,h+17,['rouge',2.8,ROUGE],{face:(u,v)=>mot(k,t,u,v,6,6.6,2)?['blanc',5,0xffffff]:null});};
 // 1 : le processeur dans son support
 const cx=choix(-14,-14),cy=choix(20,12),s=choix(17,15);k.b(cx-s,cy-s,z,cx+s,cy+s,z+3,['acier',3]);k.b(cx-s+4,cy-s+4,z+3,cx+s-4,cy+s-4,z+6,['plastique',2.4]);n('1',cx+3,cy,z+6);
 // 2 : la mémoire vive, tout près, vers le fond à droite
 const my=choix(-16,-18),pas=choix(9,8);for(let i=0;i<choix(4,3);i++){const y=my-i*pas;k.b(-46,y-2,z,10,y+2,z+3.4,['roc',2]);k.b(-43,y-.9,z+3.4,7,y+.9,z+18,['vert',1.6],{cote:(u,v)=>v>11.5?(mod(u,2)<1?['jaune',2]:null):v>3&&v<10&&u>2&&u<48&&mod(u-2,9.2)<7?['roc',1.2]:null});}
 n('2',15,my-choix(13,8),z);
 // les pistes de cuivre, du processeur à la mémoire
 for(let i=0;i<4;i++)k.l([cx-9+i*6,cy-s,z+.4],[cx-9+i*6,my+2,z+.4],.5,['cable',3,0xffa050],{});
 // 3 : le stockage
 const sx=choix(20,22),sy=choix(20,10);k.b(sx-5,sy-19,z+1,sx+5,sy+19,z+3,['mer',3.4],{dessus:(u,v)=>v>2&&v<8&&mod(u-3,11)<8&&u>3&&u<33?['roc',.8]:null});k.b(sx-6.5,sy+19,z,sx+6.5,sy+23,z+5,['roc',2]);n('3',sx+7,sy-2,z);
 // 4 : le connecteur de la carte graphique
 const gx=choix(40,45);k.b(gx-2.6,sy-28,z,gx+2.6,sy+30,z+6,['plastique',2.6],{dessus:(u,v)=>v>1.6&&v<3.6&&u>2&&u<56?['roc',.6]:null});n('4',gx+6,sy-14,z);
 // 5 : le chipset sous son radiateur
 const hx=choix(28,34),hy=choix(-46,-40),r=choix(12,10);k.b(hx-r,hy-r,z,hx+r,hy+r,z+3,['acier',2.6]);for(let i=0;i<6;i++){const y=hy-r+1+i*(2*r-2)/5;k.b(hx-r,y-.8,z+3,hx+r,y+.8,z+9,['acier',3.8]);}n('5',hx+r+4,hy,z);
 // des condensateurs, à gauche du processeur
 for(let i=0;i<4;i++)k.f(cx-12+i*8,cy+s+7,2.6,2.6,z,z+7,['plastique',2],{n:12});
 // les prises, au bord
 if(PAVE)for(let i=0;i<3;i++)k.b(x0+3+i*17,L-14,z,x0+17+i*17,L-1,z+12,['acier',3.4],{cote:(u,v)=>u>2&&u<12&&v>3&&v<9?['roc',.8]:null});});
