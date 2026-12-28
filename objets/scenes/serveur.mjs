// La pluie est mesurée à Brest, un serveur la garde, un téléphone la demande. La demande part, la réponse revient.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,LY,lettre,barre,cable,armoire,voyants,rondes}=A,{floor,abs,hypot,sin,cos,PI,min}=Math;
const F=18,TY=choix(236,54),TX=choix(110,122),SY=choix(150,112),SX=choix(56,36),MYY=choix(76,24),MX_=choix(64,24),NT=32;
export default A.atelier({etats:4,suite:Array.from({length:NT},(_,i)=>i%4),ms:120,lune:true,debut:20,
 batir(M,e){SOLS.signe(M,F,'serveur');
  // la station météo : un mât, quatre coupelles, une girouette, l'abri blanc à lames
  const mx=MX_,my=MYY,h=F+choix(84,80);M.solide(fut(mx,my,1.6,1.6,F,h,10),mur('blanc',4.6),{grp:20});M.solide(boite(mx-1,my-14,h-10,mx+1,my+14,h-8),mur('acier',4),{grp:21});M.solide(fut(mx,my,2.4,2.4,h,h+4,10),mur('acier',4),{grp:22});for(let k=0;k<3;k++){const a=e/4*2*PI/3+k*2*PI/3,x=mx+cos(a)*10,y=my+sin(a)*10;barre(M,[mx,my,h+2],[x,y,h+2],.7,mur('acier',4),23);M.solide(fut(x,y,1.6,3.4,h,h+5,10),mur('rouge',4),{grp:24+k});}
  barre(M,[mx,my+13,h-8],[mx,my+13,h-2],.7,mur('acier',4),28);M.solide(boite(mx-8,my+12.4,h-3,mx+8,my+13.6,h-1),mur('rouge',4),{grp:29});
  // le serveur, dans son armoire
  const k=1.36;M.led=new Map();armoire(M,[SX-10,SY-choix(15,12),F+3],k,{teinte:'roc',led:M.led,g:M.g++,id:2});
  // le téléphone, grand comme son rôle
  const l=choix(44,40),t=choix(84,78),y0=TY-l/2,z0=F+4;M.solide(boite(TX-12,TY-14,F,TX+8,TY+14,F+4),mur('acier',3.4),{grp:50});M.solide(boite(TX-4,y0,z0,TX+3,y0+l,z0+t),({Y,Z,n,lum})=>{const u=y0+l-3-Y,v=z0+t-4-Z,w=l-6;if(n[0]<.5)return [Q.roc,lum*3];if(u<0||v<0||u>w||v>t-9)return [Q.roc,.6];const c=(r,n2,f)=>[Q[r],n2,f];if(v<4)return c('bal',2,0x4a6fa8);
     const nu=(a,b)=>hypot(a,b)<7||hypot(a-8,b+4)<9||hypot(a-17,b+0)<7||(b>0&&b<7&&a>0&&a<17);if(nu(u-w/2+8,v-22))return c('blanc',4.4,0xf4f4ff);if(v>31&&v<43&&mod(u+v*.5,7)<1.6&&u>6&&u<w-5)return c('mer',6,0xa8e8f6);if(lettre('12',u-w/2+9,v-49,2))return c('blanc',5,0xffffff);if(v>49&&v<53&&abs(u-w/2-8)<2.2&&!(v>50.4&&v<51.6&&abs(u-w/2-8)<.8))return c('blanc',5,0xffffff);if(v>66&&v<68&&u>7&&u<w-7)return c('bal',4,0x9cc4ea);return c('bal',v<44?2.4:2,v<44?0x4a78b8:0x3c64a0);},{grp:51,mou:true});},
 poser(M){const z=F+1;return {led:M.led,T:M.contours(),f:[cable(M,choix([[TX,TY-14,z],[TX,SY,z],[SX+22,SY,z]],[[TX,TY+14,z],[TX,SY,z],[SX+22,SY,z]]).map(p=>[p[0],p[1],z]),{epais:2,marge:1.6}),cable(M,[[SX+8,SY-choix(20,16),z],[SX+8,choix(MYY+4,MYY+4),z],[MX_+2,MYY+4,z]],{epais:2,marge:1.6})]};},
 anime(mettre,t,{led,T,f},M){for(const [i,[c,ph]] of led){if(T[i]||M.id[i]===-2)continue;const on=mod(t/NT*(1+floor(ph*4))+ph*7,1)<.62;const r=['vert','jaune','mer'][c],v=c===2?6:2.4;mettre(i,Q[r],on?v:c===2?2:0,on?[0x9cf0b4,0xffd470,0x7fe6f4][c]:0);}
  f.forEach((c,n)=>{for(const [j] of c.bord)mettre(j,Q.noir,0);for(const [j,o,e] of c.pixels){const u=t/NT,p=n?(u<.5?-20:c.long*(1-(u-.5)*2)):(u<.5?u*2*c.long:c.long*(1-(u-.5)*2)),q=n?mod(u*2,1)*c.long:0,g=1-abs(o.l-(n?c.long-q:p))/7,h=!n&&u>=.5;mettre(j,g>0?Q.cable:Q.ardoise,g>.4?4:g>0?3:e?.6:1.4,g>.4?0xffeeb0:g>0?0xffa050:0);}});},
 lampes:()=>[{p:[[SX+50,SY-10,F+90]],f:3.2,r:80,blanc:true},{p:[[TX+24,TY,F+50]],f:1.3,r:45,blanc:true}]});
