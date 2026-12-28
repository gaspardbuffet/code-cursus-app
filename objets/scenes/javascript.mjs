// La page réagit : le bouton s'enfonce, une ligne s'ajoute à la liste, le reste ne bouge pas.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,rondes,sprite}=A,{floor,abs,hypot}=Math;
const F=9,X0=14,X1=146,Y0=choix(48,12),Y1=choix(272,148),Z=F+5,L=Y1-Y0,BY=choix(94,41),BX=choix(80,84),R=choix(34,24);
// 0 repos, 1-2 appui, 3 la ligne arrive, 4 en place
const H=[13,7,3,7,13,13],LIG=[3,3,3,3,4,4],HZ=[0,0,0,3,1,0];
export default A.atelier({etats:6,suite:A.tenir_([0,12],[1,1],[2,3],[3,1],[4,1],[5,14]),debut:16,ms:140,
 batir(M,e){SOLS.signe(M,F,'javascript');M.extrude(rondes(X0,Y0,X1,Y1,8),F,Z,({X,Y,n,lum,o})=>{if(n[2]<.5)return [Q.acier,lum*4];const u=Y1-Y,v=X-X0;if(v<12)return v<11?(hypot(u-9,v-6)<2.4?[Q.rouge,3]:hypot(u-17,v-6)<2.4?[Q.jaune,2]:hypot(u-25,v-6)<2.4?[Q.vert,2]:[Q.ardoise,2]):[Q.ardoise,1];if(v>19&&v<25&&u>12&&u<choix(74,56))return [Q.roc,1];return [Q.blanc,(o?2.6:4)];},{grp:10,mou:true});
  // la liste
  const ly1=Y1-12,ly0=choix(Y1-128,Y1-72),w=choix(18,18);for(let i=0;i<LIG[e]+(e===3?1:0);i++){const neuf=i===3,x=X0+32+i*choix(23,23),h=neuf?HZ[e]+2:2;if(x+w>X1-4)continue;M.extrude(rondes(x,ly0,x+w,ly1,4),Z+(neuf?HZ[e]*2:0),Z+h+(neuf?HZ[e]*2:0),({X,Y,n,lum})=>{const u=ly1-Y,v=X-x;if(n[2]<.5)return [Q.ecran,lum*2];const c=neuf?'jaune':'ecran';if(u>5&&u<13&&v>5&&v<13)return neuf?[Q.rouge,2.6]:abs(u-9+(v-9)*.0)<8&&(u-5<1||u>12||v<6||v>12)?[Q.mer,3]:[Q.vert,2];if(u>18&&u<18+[56,44,64,50][i]*choix(1,.7)&&v>7&&v<11)return [Q.bal,1.4];return neuf?[Q.jaune,3,0xffe090]:[Q.blanc,3];},{grp:20+i});}
  // le bouton
  M.solide(fut(BX,BY,R+4,R+4,Z,Z+3,40),mur('acier',3.6),{grp:40});M.solide(fut(BX,BY,R,R,Z+3,Z+3+H[e],40),({X,Y,n,lum,o})=>{if(n[2]<.5)return [Q.rouge,lum*3.2-.2];const u=BY-Y,v=X-BX,d=hypot(u,v);return (abs(u)<2.6&&abs(v)<R*.44)||(abs(v)<2.6&&abs(u)<R*.44)?[Q.blanc,5,0xffffff]:[Q.rouge,d>R-3?3.6:3-(o?1:0),e===2?0xff7a4a:0];},{grp:41});},
 lampes:(e)=>[{p:[[130,A.MY-30,165]],f:4,r:115}]});
