// Le jeu « Qui est-ce ? » : chaque condition fait tomber des suspects, un seul portrait reste debout.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,boule,lettre,rondes,plan,rondin,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=7,PAS=choix(70,37),W=choix(58,32),H=choix(74,58),X=choix(46,44),Y1=choix(302,154),k=choix(1,.62),B=F+10;
// Inès, Paul, Sami, Jade : les quatre collègues de l'enquête
const G=[{fond:'jaune',peau:'peauB',ch:['roc',.6],haut:'rouge'},{fond:'vert',peau:'peauA',ch:['cuivre',2],haut:'mer'},{fond:'corail',peau:'peauC',ch:['roc',.4],haut:'blanc'},{fond:'ecran',peau:'peauA',ch:['chatain',2],haut:'pull'}];
const ORDRE=[2,3,1],A3=[0,50,90];
const tete=(i,x,y)=>{const g=G[i],c=[Q[g.ch[0]],g.ch[1]],p=[Q[g.peau],3],d=hypot(x/13,(y+2)/15);
  if(d<1){if(abs(abs(x)-5)<1.5&&abs(y+1)<2)return [Q.noir,0];if(i===3&&abs(hypot(abs(x)-5.5,y+1)-4)<.9)return [Q.rouge,2];if(y>5&&y<7.6&&abs(x)<4)return i===1?[Q.blanc,5]:[Q.corail,1];
    if(i===1&&y>3)return c;if(i===0&&y<-9+abs(x)*.12)return c;if(i===1&&y<-10)return c;if(i===2&&y<-8)return c;if(i===3&&(y<-9||x<-9&&y<2))return c;return p;}
  if(i===0&&(hypot(x,y+21)<6||hypot(x/14.5,(y+4)/16)<1&&y<-1))return c;if(i===1&&hypot(x/14,(y+3)/16)<1&&y<-6)return c;if(i===2&&[[-10,-12],[-3,-17],[5,-17],[11,-11],[-14,-4],[14,-3]].some(([a,b])=>hypot(x-a,y-b)<6))return c;if(i===3&&abs(x)<17-max(0,-y-8)&&y<20&&y>-19)return c;
  if(abs(x)<5&&y>10&&y<18)return [Q[g.peau],2];if(y>15&&abs(x)<20-max(0,20-y)*1.5)return [Q[g.haut],g.haut==='blanc'?4:g.haut==='mer'?4:2.4];return null;};
export default A.atelier({etats:7,suite:A.tenir_([0,9],[1,1],[2,6],[3,1],[4,6],[5,1],[6,18]),debut:17,ms:130,
 batir(M,e){SOLS.signe(M,F,'sql');M.extrude(rondes(X-14,Y1-4*PAS-4,X+H+14,Y1+4,8),F,B,({n,lum})=>[Q.mer,n[2]>.5?3:lum*3.2],{grp:1});M.solide(boite(X-10,Y1-4*PAS,F,X+H+10,Y1,B),()=>[0,0],{invisible:true});
  G.forEach((g,i)=>{const r=ORDRE.indexOf(i),a=(r<0?0:A3[max(0,min(2,e-2*r))])/180*PI,yc=Y1-PAS*(i+.5),n=[cos(a),0,-sin(a)],t=[sin(a),0,cos(a)],q=(v,d)=>[...v,v[0]*X+v[2]*(B+2)+d],m=(v)=>v.map(z=>-z);
   M.solide([q(n,0),q(m(n),5),q(t,H),q(m(t),0),[0,1,0,yc+W/2],[0,-1,0,-yc+W/2]],({X:x,Y,Z,n:N,lum})=>{const v=H-((x-X)*t[0]+(Z-B-2)*t[2]),u=Y-yc,f=N[0]*n[0]+N[2]*n[2];
     if(f>.9){if(abs(u)>W/2-3||v<3||v>H-choix(15,11))return v>H-choix(15,11)&&v<H-3&&abs(u)<W/2-6?[Q.blanc,5]:[Q.rouge,3];return tete(i,-u/k,(v-choix(33,26))/k)??[Q[g.fond],g.fond==='corail'?2:3];}
     if(f<-.9)return abs(u)<W*.22&&abs(v-H/2)<H*.2?[Q.rouge,2.2]:[Q.rouge,2.8];return [Q.rouge,1.4+lum*1.6];},{grp:10+i,mou:true});
   for(const s of [-1,1])M.solide(boite(X-7,yc+s*(W/2+1.6)-1.4,B,X+3,yc+s*(W/2+1.6)+1.4,B+9),mur('mer',5),{grp:30+i});});
 },lampes:()=>[{p:[[150,A.MY-20,160]],f:4.6,r:135}]});
