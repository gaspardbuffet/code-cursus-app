// Une seule boule sur le boulier, trois afficheurs : l'information est gardée à un endroit, et tout ce qui l'affiche change ensemble.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,SOLS,lettre,livre,cable}=A,{floor,abs}=Math;
const F=9,YS=choix([250,160,70],[126,80,34]),LA=choix(66,40),X=54,HP=choix(74,66),SRC=[122,choix(160,80)];
const COU=['rouge','mer','vert'];
export default A.atelier({etats:4,suite:A.tenir_([0,12],[1,1],[2,14],[3,1]),ms:150,
 batir(M,e){SOLS.signe(M,F,'composants');const n=e===0?2:3,bas=e===1||e===3;
  YS.forEach((y,i)=>{const a=y-LA/2,b=y+LA/2,g=20+i*5;M.solide(boite(X-7,a+4,F,X+8,b-4,F+3),mur('noyer',3),{grp:g});M.solide(boite(X-3,a,F+3,X+3,b,F+HP),({Y,Z,n:m,lum})=>{const u=b-Y,v=F+HP-Z;if(m[0]<.5)return [Q.blanc,lum*4.6];if(u<2||u>LA-2||v<2||v>HP-5)return [Q.blanc,3.4];
     if(v<34){const cx=LA/2,x=abs(u-cx);if(x<11&&v>6&&v<31)return u-cx<-8?[Q[COU[i]],COU[i]==='mer'?2:1]:abs(v-14)<3&&x<6?[Q.lin,3.6]:[Q[COU[i]],COU[i]==='mer'?4:2.6];return [Q.lin,2.6];}
     // l'afficheur : le même chiffre sur les trois
     const w=choix(13,11),d=abs(u-LA/2);if(v>37&&v<HP-8&&d<w)return bas?[Q.roc,.6]:lettre(String(n),u-LA/2+4.4,v-choix(43,40),3)?[Q.cable,3,0xfff0b0]:[Q.roc,.4];return [Q.blanc,4.4];},{grp:g+1,mou:true});});
  // la source : une tige, et une boule de plus
  const [sx,sy]=SRC;M.solide(boite(sx-13,sy-choix(36,32),F,sx+13,sy+choix(36,32),F+6),mur('noyer',3.8),{grp:60});for(const d of [-choix(32,28),choix(30,26)])M.solide(boite(sx-2,sy+d,F+6,sx+2,sy+d+3,F+26),mur('noyer',4),{grp:61});M.solide(A.rondin(sx,sy-choix(32,28),sy+choix(32,28),F+20,1.2),mur('acier',4),{grp:62});
  for(let k=0;k<3;k++){const neuf=k===2,p=neuf?(e===0?sy-choix(24,20):e===2?sy+choix(27,23)-20:sy-6):sy+choix(27,23)-k*10-5,r=7.6;M.solide(A.rondin(sx,p-4.4,p+4.4,F+20,r,16),mur(neuf?'cable':'rouge',neuf?2.4:3.8,neuf?.3:0),{grp:70+k});}},
 poser:(M)=>YS.map(y=>cable(M,[[SRC[0]-13,SRC[1]+(y-SRC[1])*.14,F+1],[86,SRC[1]+(y-SRC[1])*.14,F+1],[86,y,F+1],[X+8,y,F+1]],{epais:1,marge:1.2})),
 anime(mettre,t,C){const k=t-13;for(const c of C){for(const [j] of c.bord)mettre(j,Q.noir,0);for(const [j,o] of c.pixels){const g=(k>=-1&&k<4)||t>=27?1:0;mettre(j,Q.cable,g?3:1,g?0xffd070:0xb85028);}}},
 lampes:()=>[{p:[[140,A.MY-20,165]],f:4,r:115}]});
