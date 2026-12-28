// Un magnétoscope et son téléviseur : la même cassette convient à tous les appareils.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,roue,boule,lettre,rondes,plan,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=9,X1=92,Y0=choix(56,14),Y1=choix(244,146),ZV=F+4,HV=30,AV=[44,34,20,8,2],TY0=choix(76,24),TY1=choix(220,136),TZ=ZV+HV,TH=choix(92,82);
const tasse=(u,v,W,H,e)=>{const x=u-W/2,y=v-H*.62,c=(r,n,f)=>[Q[r],n,f];if(y>-14&&y<12&&abs(x)<17-max(0,y-4)*.6)return y<-11?c('terre',1,0x7a4a2a):c('blanc',5,0xffffff);if(hypot(x-18,y+3)<8&&hypot(x-18,y+3)>4.6)return c('blanc',4,0xe8e4dc);if(y>=13&&y<16&&abs(x)<24)return c('blanc',4,0xe8e4dc);for(const k of [-8,0,8])if(y<-18&&y>-34&&abs(x-k-sin(y/3.4+e*1.57)*2.4)<1.4)return c('blanc',4,0xf0ece0);return y>16?c('terre',3,0xb06a3a):c('corail',3,0xd86a4a);};
export default A.atelier({etats:9,suite:A.tenir_([0,6],[1,1],[2,1],[3,1],[4,1],[5,3],[6,3],[7,3],[8,3],[5,3],[6,3],[7,3],[8,3]),debut:12,ms:150,
 batir(M,e){SOLS.signe(M,F,'java');const mar=e>4,av=AV[min(4,e)],W=TY1-TY0;
  for(const x of [X1-72,X1-14])for(const y of [Y0+10,Y1-18])M.solide(boite(x,y,F,x+8,y+8,ZV),mur('roc',2),{grp:1});
  const cy1=Y1-choix(26,16),cy0=cy1-choix(74,60),cz=ZV+16;
  M.solide(boite(X1-80,Y0,ZV,X1,Y1,ZV+HV),({Y,Z,n,lum})=>{if(n[0]<.5)return [Q.roc,lum*3.4];const u=Y1-Y,v=ZV+HV-Z;if(Y<cy1+2&&Y>cy0-2&&Z>cz-2&&Z<cz+11)return [Q.roc,0];const a=u-(cy0>0?Y1-cy0+8:0);if(a>0&&a<34&&v>5&&v<16)return lettre(mar?'8:15':'8:14',a-4,v-7,1.6)?[Q.vert,4,0x7af0b0]:[Q.roc,0];if(v>21&&v<25&&u>12&&mod(u,13)<9&&u<Y1-Y0-10)return [Q.acier,3];return [Q.roc,2.4];},{grp:2});
  if(!mar)M.solide(boite(X1-50+av,cy0,cz,X1+av,cy1,cz+9),({X,Y,n,lum})=>{if(n[2]>.5){const u=cy1-Y,v=X1+av-X;return v>9&&v<34&&u>9&&u<cy1-cy0-9?(v<14?[Q.rouge,3]:[Q.blanc,4.6]):[Q.roc,3];}return [Q.roc,lum*2.6];},{grp:3});
  // le téléviseur
  M.solide(boite(X1-66,TY0+14,TZ+8,X1-30,TY1-14,TZ+TH-10),mur('terre',2.6),{grp:4});for(const y of [TY0+12,TY1-22])M.solide(boite(X1-34,y,TZ,X1-8,y+10,TZ+5),mur('roc',2),{grp:5});
  M.solide(boite(X1-34,TY0,TZ+5,X1-4,TY1,TZ+TH),({Y,Z,n,lum})=>{if(n[0]<.5)return [Q.terre,lum*3.8];const u=TY1-Y,v=TZ+TH-Z,w=W-30,h=TH-19;if(u>7&&u<7+w&&v>7&&v<7+h){const a=u-7,b=v-7;if((a<4||a>w-4)&&(b<4||b>h-4))return [Q.roc,1];if(mar)return tasse(a,b,w,h,e-5);return hash(floor(a/2),floor(b/2),e)>.5?[Q.ardoise,3,0x8a90a8]:[Q.ardoise,1.4,0x50566c];}if(u>W-19){const k=u-(W-11);if(hypot(k,v-16)<5.4||hypot(k,v-31)<5.4)return [Q.bal,4];if(v>42&&v<h&&mod(v,4)<1.6&&abs(k)<6)return [Q.roc,1];}return [Q.terre,2.6];},{grp:6,mou:true});
  const ay=(TY0+TY1)/2;for(const s of [-1,1])barre(M,[X1-26,ay,TZ+TH],[X1-26,ay+s*24,TZ+TH+26],1,mur('acier',4.4),7);M.solide(A.fut(X1-26,ay,8,8,TZ+TH,TZ+TH+4,16),mur('roc',2.6),{grp:8});
  if(PAVE){for(const [i,r] of [[0,'rouge'],[1,'mer'],[2,'jaune']]){const z=F+i*10;M.solide(boite(X1-54,Y1+(i-1)*3+3,z,X1-4,Y1+50+(i-1)*3,z+10),({Y,Z,n,lum})=>n[2]>.5?[Q.roc,3]:n[0]>.5&&Z>z+2&&Z<z+8&&Y>Y1+12&&Y<Y1+42?[Q[r],3.4]:[Q.roc,lum*2.8],{grp:20+i});}}
 },lampes:(e)=>[{p:[[150,A.MY-10,150]],f:3.6,r:125}]});
