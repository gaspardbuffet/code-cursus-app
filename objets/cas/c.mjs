// Le capteur d'une serre : sa jauge monte à chaque mesure, jusqu'à se bloquer.
import * as P from '../pieces-objets.mjs';const {A,Q,choix,PAVE,hash,mod,scene,en,personne,ic,mot,lignes,plat,fleche,flecheX,fil,pend,panneau,vitre,tel,portable,moniteur,serveur,colis,cube,feuille,papier,dossier,puce,barrette,disque,cadenas,sablier,velo,ampoule,pieces,billets,robot,theiere,tarte,marteau,maison,pancarte,tenir,ROUGE,VERT,JAUNE,BLEU,JOUR}=P,{floor,abs,hypot,min,max,round,sin,cos,PI,atan2}=Math;
export default scene({u:[130,96],d:78,h:80,n:6,suite:tenir([0,4],[1,4],[2,4],[3,4],[4,8],[5,3],[4,3]),debut:15,ms:170},(k,e)=>{const y=choix(26,16),w=choix(72,60),g=k.M.g++,m=['blanc',4.6],H=34;
 // les bacs et les tomates
 k.b(-26,y-w/2,0,14,y+w/2,7,['noyer',3]);k.b(-24,y-w/2+2,7,12,y+w/2-2,8,['terre',1.6]);
 for(let i=0;i<choix(4,3);i++)for(const x of [-14,2]){const Y=y-w/2+10+i*(w-20)/choix(3,2),h=20+hash(i,x)*8;k.l([x,Y,8],[x,Y,8+h],.7,['vert',1]);for(let j=0;j<4;j++){const a=j*2.1+i;k.o(x+4*cos(a),Y+4*sin(a),13+j*h/4.4,3.4,['herbe',2.8]);}k.o(x+4,Y+1,16+hash(i,x,4)*6,2.2,['rouge',3]);k.o(x+2,Y-4,11,1.9,['rouge',3]);}
 // l'armature : des montants blancs et le toit
 for(let i=0;i<=3;i++){const Y=y-w/2+i*w/3;for(const x of [-26,14])k.l([x,Y,7],[x,Y,7+H],.9,m,{g});k.l([-26,Y,7+H],[-6,Y,60],.9,m,{g});k.l([14,Y,7+H],[-6,Y,60],.9,m,{g});}for(const [x,z] of [[-26,41],[14,41],[-6,60],[-26,8],[14,8]])k.l([x,y-w/2,z],[x,y+w/2,z],.9,m,{g});
 // le capteur et sa jauge
 const Y=choix(-34,-30),q=[.1,.3,.5,.75,1,1][e],p=e>=4;k.b(6,Y-13,0,18,Y+13,50,['acier',3.6],{face(u,v){if(u>3&&u<23&&v>3&&v<14)return mot(k,p?'STOP':'21°'.slice(0,2)+'C',u,v,13,8.6,max(1,floor(k.s*.9)))?(p?['blanc',5,0xffffff]:['vert',3,VERT]):p?(e===5?['rouge',1.4,0x851a28]:['rouge',2.6,0xe04030]):['roc',.4,0x101830];if(u>5&&u<21&&v>17&&v<47){const f=(46-v)/28;return u<6.4||u>19.6||v<18.4||v>45.6?['roc',1]:mod(46-v,4.67)<.9?['roc',.8]:f<q?(p?['rouge',3,ROUGE]:f>.7?['cable',2,0xffb050]:['jaune',2.6,JAUNE]):['ardoise',1.4];}return null;}});
 fil(k,[[6,Y+8,46],[0,Y+12,46],[0,y-w/2+8,30]],.8,['roc',1.4]);k.o(0,y-w/2+8,29,2,['blanc',4.6]);});
