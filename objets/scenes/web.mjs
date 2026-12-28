// CERN, 1990 : le cube noir de Tim Berners-Lee, premier serveur du web, son écran, et une page avec un lien.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,ecran,cable,tasse}=A,{floor,abs,hypot}=Math;
const F=9,EY0=choix(112,58),EY1=choix(226,150),EX=66,EZ=F+20,EH=80,CY0=choix(40,6),CT=choix(48,44),CX0=choix(28,14);
const page=(e)=>(u,v,q)=>{const W=EY1-EY0-8,g=(r,n,f)=>[Q[r],n,f];if(v<7)return u<5?g('ecran',1,0x5a6a80):g('acier',1.4,0x5a5f78);if(v<16&&v>10)return u>8&&u<62?g('roc',0,0x2a2a44):g('blanc',4,0xe8e4e0);const l=floor((v-20)/7),p=mod(v-20,7);if(v>19&&l<7&&p>1&&p<4){const f=[.9,.8,.86,.5,.88,.74,.3][l],lien=(l===1&&u>38&&u<70)||(l===4&&u>14&&u<40);if(lien)return e&&l===4?g('rouge',3,0xff7a50):g('mer',3,0x4a90e0);if(u>8&&u<W*f&&hash(floor(u/3),l)>.18)return g('ardoise',1,0x565a78);}const cx=30;const a=u-cx,b=v-52;if(a>=0&&b>=0&&a<7&&b<11&&(a<=b*.62&&b<9))return a<1||a>b*.62-1.2?g('noir',0,0x111122):g('blanc',5,0xffffff);return g('blanc',4,0xe8e4e0);};
export default A.atelier({etats:2,suite:A.tenir_([0,9],[1,7]),ms:160,
 batir(M,e){SOLS.signe(M,F,'web');
  // l'écran, sur son pied à roulettes
  const my=(EY0+EY1)/2;M.solide(boite(EX-20,my-20,F,EX+12,my+20,F+3),mur('roc',2),{grp:10});M.solide(boite(EX-10,my-9,F+3,EX-5,my+9,EZ+4),mur('roc',2.6),{grp:11});M.solide(boite(EX-28,EY0+10,EZ+8,EX-5,EY1-10,EZ+EH-10),mur('roc',1.9),{grp:12});ecran(M,EX,EY0,EY1,EZ,EZ+EH,page(e),{r:'roc',bord:4,pied:false,ep:7,k:1.8});
  // le clavier et la souris
  const ky=choix(156,92),k0=ky-42;M.solide(boite(100,k0,F,128,ky+42-choix(0,0),F+4),({X,Y,n,lum})=>{const u=ky+42-Y,v=X-100;return n[2]>.5&&u>3&&u<81&&v>3&&v<25?(mod(u-3,6)<1||mod(v-3,5.4)<1?[Q.roc,0]:u>60&&u<62?[Q.roc,0]:[Q.ardoise,1.4]):[Q.roc,lum*1.8];},{grp:20});M.solide(boite(106,k0-choix(24,18),F,122,k0-choix(13,8),F+5),({X,n,lum})=>[Q.roc,n[2]>.5&&X<113?2:lum*3],{grp:21});
  // le cube
  M.solide(boite(CX0,CY0,F+2,CX0+CT,CY0+CT,F+2+CT),({X,Y,Z,n,lum})=>{const u=CY0+CT-Y,v=F+2+CT-Z;if(n[0]>.5){if(u>5&&u<CT-5&&v>8&&v<13)return v>9.4&&v<11.4&&u>8&&u<CT-8?[Q.noir,0]:[Q.roc,2];if(hypot(u-CT+8,v-CT+8)<1.6)return [Q.vert,2.4,0x86f0b4];return [Q.roc,1.2-(mod(v,6)<1&&v>18&&v<CT-14?.9:0)];}if(n[1]>.5)return [Q.roc,.5-(mod(Z,5)<1?.6:0)];return [Q.roc,1.7];},{grp:30});
  for(const a of [3,CT-9])M.solide(boite(CX0+3,CY0+a,F,CX0+CT-3,CY0+a+6,F+2),mur('noir',1),{grp:31});
  // l'étiquette manuscrite collée sur la vraie machine
  M.solide(boite(CX0+CT-.2,CY0+10,F+12,CX0+CT+.6,CY0+CT-10,F+26),({Y,Z,n})=>{const u=CY0+CT-10-Y,v=F+26-Z;return n[0]>.5&&u>3&&u<CT-24+0&&mod(v-3,4)<1.4&&v>2&&v<12&&hash(floor(u/2.4),floor(v/4),2)>.2?[Q.rouge,2]:[Q.lin,4];},{grp:32});},
 poser:(M)=>[cable(M,[[CX0+4,CY0+CT-1,F+1],[CX0+4,EY0+10,F+1],[EX-20,EY0+16,F+1]],{epais:1})],
 anime(mettre,t,C){for(const c of C){for(const [j] of c.bord)mettre(j,Q.noir,0);for(const [j] of c.pixels)mettre(j,Q.ardoise,1);}},
 lampes:()=>[{p:[[EX+44,(EY0+EY1)/2-20,F+100]],f:3.2,r:95}]});
