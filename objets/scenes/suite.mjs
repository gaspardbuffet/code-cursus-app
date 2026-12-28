// Six marches, une par partie du cursus, dans leurs couleurs, et une porte ouverte en haut. Les marches s'éclairent l'une après l'autre.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,mur,SOLS}=A,{floor,abs}=Math;
const F=7,P=choix(30,15),R=choix(9,9),X0=choix(44,42),X1=choix(116,116),HAUT=choix(292,152),PAL=HAUT-6*P,YP=PAL-choix(62,46),Z=F+6*R;
const TEINTES=[['mer',4],['pull',2.4],['vert',2.4],['ecran',1.6],['ardoise',3],['nuit',2.6]];
export default A.atelier({etats:8,suite:A.tenir_([7,10],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2]),ms:190,
 batir(M,e){SOLS.signe(M,F,'suite');
  for(let i=0;i<6;i++){const y1=HAUT-i*P,[r,k]=TEINTES[i],on=i===e-1;M.solide(boite(X0,YP,F+i*R,X1,y1,F+(i+1)*R),({X,Y,n,lum})=>n[2]>.5?[Q[r],on?k+1.4:k+.5,on?0xffe0a0:0]:[Q[r],lum*k-(n[0]>.5&&mod(Y,choix(30,15))<1?.4:0)],{grp:10+i});}
  // le palier, puis le mur et son ouverture
  M.solide(boite(X0,YP,Z,X1,PAL-choix(6,4),Z+3),mur('lin',4.4),{grp:20});
  const m0=YP+choix(10,8),m1=m0+7,z0=Z+3,ht=choix(76,70),a=X0+15,b=X1-15,vif=e===7;
  M.solide(boite(X0+4,m0,z0,a,m1,z0+ht),mur('lin',4.5),{grp:21});M.solide(boite(b,m0,z0,X1-4,m1,z0+ht),mur('lin',4.5),{grp:21});M.solide(boite(X0+4,m0,z0+ht-12,X1-4,m1,z0+ht),mur('lin',4.5),{grp:21});
  M.solide(boite(a,m0,z0,b,m0+1.4,z0+ht-12),({X,Z:z})=>{const v=z-z0,s=v<16+4*Math.sin(X/7);return s?[Q.mousse,3.4,0x8cc87c]:[Q.jaune,vif?4.6:3.8,vif?0xfff0b0:0xf4d080];},{grp:22});
  // le battant, ouvert vers nous
  M.solide(boite(a-3,m1,z0,a+1,m1+choix(36,28),z0+ht-13),({Y,Z:z,n,lum})=>{const u=Y-m1,v=z-z0,w=choix(36,28),h=ht-13;if(n[0]>.5){if(u>w-7&&u<w-3&&abs(v-h*.46)<2)return [Q.jaune,3.4];const p=(q)=>u>5&&u<w-9&&v>q[0]&&v<q[1]&&(u<6.4||u>w-10.4||v<q[0]+1.4||v>q[1]-1.4);if(p([6,h*.44])||p([h*.54,h-6]))return [Q.rouge,1.8];}return [Q.rouge,lum*3.8];},{grp:23});},
 lampes:(e)=>[{p:[[(X0+X1)/2,YP+choix(40,30),Z+44]],f:e===7?5:3.8,r:choix(120,95)},{p:[[X1+70,choix(190,90),130]],f:2.4,r:110}]});
