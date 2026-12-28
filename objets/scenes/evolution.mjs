// Deux machines à programmer, l'une branchée à l'autre : un panneau de l'ENIAC, ses voyants, ses boutons et ses câbles, puis un ordinateur portable. Pennsylvanie, 1946.
import * as A from '../atelier.mjs';const {Q,boite,barre,choix,mod,mur,hash,SOLS}=A,{floor,abs,hypot,PI}=Math;
const F=7,X0=choix(28,18),X1=choix(58,46),PY0=choix(150,42),PY1=choix(286,152),H=choix(138,124),LX=choix(84,84),LY0=choix(56,14),LY1=choix(152,92),LH=choix(62,52);
const prise=(i,j)=>[X1+1,PY1-choix(18,15)-i*choix(20,16),F+16+j*choix(15,13)];
export default A.atelier({etats:4,suite:A.tenir_([3,9],[0,3],[1,3],[2,3]),ms:220,
 batir(M,e){SOLS.signe(M,F,'evolution');const W=PY1-PY0;
  M.solide(boite(X0,PY0,F,X1,PY1,F+H),({X,Y,Z,n,lum})=>{const u=PY1-Y,v=F+H-Z;if(n[0]>.5){if(u<3||u>W-3||v<3)return [Q.ardoise,2.6];
     // les voyants, en rangées de dix
     if(v>9&&v<41){const p=(W-24)/10,i=floor((u-12)/p),j=floor((v-9)/8),a=mod(u-12,p)-p/2,b=mod(v-9,8)-4;if(i>=0&&i<10&&hypot(a,b)<2.7){const on=hash(i,j,e+7)>.55;return on?[Q.jaune,3.4,0xffd078]:[Q.cuivre,1.2,0x4a2c28];}return [Q.roc,.9];}
     if(v>44&&v<46)return [Q.ardoise,2.4];
     // les boutons à tourner
     if(v>50&&v<82){const p=choix(20,16),i=floor((u-8)/p),j=floor((v-50)/16),a=mod(u-8,p)-p/2,b=mod(v-50,16)-8,r=hypot(a,b);if(i>=0&&i<floor((W-10)/p)&&r<5.6){const t=hash(i,j,2)*6.28,c=abs(a*Math.sin(t)-b*Math.cos(t));return r<4.6?(c<.8&&a*Math.cos(t)+b*Math.sin(t)>-1?[Q.blanc,4.4]:[Q.acier,2.2]):[Q.roc,.2];}return [Q.roc,1.1];}
     if(v>85&&v<87)return [Q.ardoise,2.4];
     for(let i=0;i<choix(6,6);i++)for(let j=0;j<2;j++){const q=prise(i,j);if(hypot(Y-q[1],Z-q[2])<3.4)return hypot(Y-q[1],Z-q[2])<1.8?[Q.noir,0]:[Q.acier,3.4];}
     return [Q.roc,1.1];}
    if(n[1]>.5)return [Q.roc,v>12&&v<40&&X>X0+8&&X<X1-8&&mod(v,5)<2?.2:1.6];return [Q.roc,2.4];},{grp:10});
  // les câbles, d'une prise à l'autre : chacun pend un peu
  const pend=(a,b,bas,r,g,ra=1.7)=>{const N=9;let p=a;for(let i=1;i<=N;i++){const t=i/N,q=[a[0]+(b[0]-a[0])*t+(bas>0?5*Math.sin(PI*t):0),a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t-bas*Math.sin(PI*t)];barre(M,p,q,ra,mur(r,4),g);p=q;}};
  pend(prise(0,1),prise(2,0),9,'rouge',30);pend(prise(1,1),prise(3,1),12,'jaune',31);pend(prise(2,1),prise(5,1),15,'lin',32);
  // le portable : son clavier, puis son écran un peu en arrière
  const my=(LY0+LY1)/2;M.solide(boite(LX,LY0,F,LX+56,LY1,F+5),({X,Y,n,lum})=>{const u=LY1-Y,v=X-LX,w=LY1-LY0;if(n[2]>.5){if(v>7&&v<31&&u>7&&u<w-7)return mod(v-7,6)<1.2||mod(u-7,7)<1.2?[Q.acier,2.6]:[Q.roc,1];if(v>36&&v<52&&abs(u-w/2)<14)return [Q.acier,3];return [Q.acier,4.2];}return [Q.acier,lum*4];},{grp:40});
  M.solide(boite(LX-3,LY0,F+3,LX+1,LY1,F+5+LH),({Y,Z,n,lum})=>{const u=LY1-Y,v=F+5+LH-Z,w=LY1-LY0;if(n[0]<.5)return [Q.acier,lum*4];if(u<3||v<3||u>w-3||v>LH-4)return [Q.roc,.6];const l=floor((v-9)/8),b=mod(v-9,8),L=[[0,.5],[6,.62],[12,.44],[6,.34],[0,.7],[6,.4]][l];if(!L||v<9||b>3)return [Q.roc,.4,0x1c2236];const vu=l<[2,3,5,6][e];const x=u-9-L[0];if(vu&&x>=0&&x<w*L[1]&&hash(floor(x/6),l,4)>.14)return l%3===0?[Q.jaune,2.8,0xf6c860]:l%3===1?[Q.vert,2.8,0x90e8b0]:[Q.ecran,3.4,0x9cc8f0];return [Q.roc,.4,0x1c2236];},{grp:41});
  // le câble commun : de la dernière prise au côté du portable
  const s=prise(5,0),f=[LX+18,LY1+2,F+3];const m=[X1+12,choix(s[1]-3,LY1+14),F+2],k=[LX+18,LY1+choix(10,10),F+2];let p=s;for(const q of [[X1+8,s[1]-1,s[2]-2],[X1+12,s[1]-2,F+6],m,k,f]){barre(M,p,q,1.9,mur('rouge',4.2),50);p=q;}},
 lampes:()=>[{p:[[choix(150,150),choix(170,80),choix(150,140)]],f:4.2,r:choix(135,110)}]});
