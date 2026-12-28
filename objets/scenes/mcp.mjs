// Une seule prise pour tout : agenda, courrier, dossier et carte se branchent de la même façon sur l'assistant.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,rondes,cable,eclat,lettre}=A,{floor,abs,hypot,PI}=Math;
const F=9,HX=choix(40,34),Y0=choix(84,24),Y1=choix(236,136),N=4,XF=HX+26,PR=[0,1,2,3].map(i=>Y1-(Y1-Y0)*(i+.5)/N),OB=choix([264,194,126,56],[132,96,60,22]),XO=choix(120,124),Z=F+3,NT=32,T=choix(1,.76);
export default A.atelier({etats:1,nt:NT,ms:120,
 batir(M){SOLS.signe(M,F,'mcp');
  // l'assistant : un boîtier doux, deux yeux de lumière, quatre prises identiques
  M.extrude(rondes(HX-24,Y0,XF,Y1,9),F,F+42,({X,Y,Z:z,n,lum})=>{const u=Y1-Y,v=F+42-z;if(n[2]>.5)return [Q.blanc,4.2];if(n[0]>.9){const m=(Y1-Y0)/2,a=abs(u-m);if(v>7&&v<21&&a<choix(46,34))return abs(a-9)<2.4&&v>10&&v<18?[Q.cable,3,0xffe6a0]:[Q.roc,.5];}return [Q.blanc,lum*4.6-(v>40?1:0)];},{grp:10});M.solide(boite(HX-22,Y0+3,F,XF-1,Y1-3,F+42),()=>[0,0],{invisible:true});
  for(const y of PR){M.solide(boite(XF-1,y-6,F+4,XF+2,y+6,F+12),mur('roc',2.6),{grp:20});M.solide(boite(XF+2,y-4.4,F+1,XF+14,y+4.4,F+9.4),({X,n,lum})=>X<XF+5?[Q.acier,lum*4]:[Q.cable,.5+lum*1.5],{grp:21+y});}
  // l'agenda, l'enveloppe, le dossier, la carte
  const [a,b,c,d]=OB,t=T;const l=22*t,w=18*t;
  M.solide(boite(XO-w,a-l,F,XO+w,a+l,F+5),({X,Y,n,lum})=>{const u=a+l-Y,v=X-XO+w;if(n[2]<.5)return [Q.blanc,lum*4];if(v<9*t)return [Q.rouge,3];const p=8.4*t;return u>4&&u<2*l-4&&v>12*t&&v<2*w-2&&mod(u-4,p)<p*.6&&mod(v-12*t,p)<p*.6?(floor((u-4)/p)===3&&floor((v-12*t)/p)===1?[Q.rouge,3]:[Q.bal,4]):[Q.blanc,4.4];},{grp:40});
  M.solide(boite(XO-15*t,b-l,F,XO+15*t,b+l,F+4),({X,Y,n,lum})=>{const u=abs(Y-b)/l,v=(X-XO+15*t)/(30*t);if(n[2]<.5)return [Q.lin,lum*3.6];const g=v-(1-u)*.62;return abs(g)<.05?[Q.lin,1.4]:g<0&&u<1?[Q.lin,4]:[Q.lin,3.4];},{grp:41});M.solide(fut(XO+3*t,b,4.4*t,4.4*t,F+4,F+5.4,16),()=>[Q.rouge,2.4],{grp:42});
  M.solide(boite(XO-17*t,c-l,F,XO+17*t,c+l,F+6),({n,lum})=>[Q.jaune,n[2]>.5?2:lum*2.6],{grp:43});M.solide(boite(XO-20*t,c+l*.1,F,XO-16*t,c+l*.86,F+6),mur('jaune',2.8),{grp:43});M.solide(boite(XO-13*t,c-l+3,F+6,XO+17*t,c+l-3,F+8),({n,lum})=>[Q.blanc,n[2]>.5?4.4:lum*4],{grp:44});M.solide(boite(XO-9*t,c-l,F+8,XO+19*t,c+l,F+10),({n,lum})=>[Q.jaune,n[2]>.5?2.7:lum*3],{grp:45});
  M.solide(boite(XO-18*t,d-l,F,XO+18*t,d+l,F+2.4),({X,Y,n,lum})=>{const u=d+l-Y,v=X-XO+18*t;if(n[2]<.5)return [Q.lin,2];const pli=mod(u,2*l/3)<1;const riv=abs(v-18*t-7*Math.sin(u/8))<2.6;return pli?[Q.pre,2]:riv?[Q.mer,5]:abs(u-v*1.1-4)<1.2?[Q.lin,4]:[Q.pre,3.4];},{grp:46});M.solide(fut(XO-5*t,d-4*t,.6,3.6,F+2.4,F+12,12),mur('rouge',3.8),{grp:47});A.boule(M,XO-5*t,d-4*t,F+14,4.2,({lum})=>[Q.rouge,lum*3.8],{grp:47});},
 poser:(M)=>PR.map((y,i)=>{const o=OB[i],m=XF+choix(26,24)-(i===0||i===3?0:choix(4,3)),x=XO-(18*T)-1;return cable(M,[[XF+14,y,Z+2],[m-3,y,Z],[m,y+Math.sign(o-y)*3,Z],[m,o-Math.sign(o-y)*3,Z],[m+3,o,Z],[x,o,Z]],{epais:2,marge:2});}),
 anime(mettre,t,C){C.forEach((c,i)=>{for(const [j] of c.bord)mettre(j,Q.noir,0);for(const [j,o,e] of c.pixels){const u=mod(t/NT-i*.25,1),p=u<.5?c.long+6-u*2*(c.long+12):-20,g=1-abs(o.l-p)/6;mettre(j,g>0?Q.cable:Q.roc,g>.4?4:g>0?3:e?1:2,g>.4?0xffeeb0:g>0?0xffa050:0);}});},
 lampes:()=>[{p:[[140,A.MY+choix(10,-20),165]],f:4.8,r:125}]});
