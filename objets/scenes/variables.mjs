// Septembre 1999 : la sonde Mars Climate Orbiter passe beaucoup trop bas. Son aile solaire unique, son antenne, et deux règles dont les unités ne sont pas les mêmes.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,bruit,plan,SOLS,LY,barre}=A,{floor,abs,hypot,sin,cos,PI}=Math;
const F=18;
const Y=choix(186,104),X=choix(126,122);
export default A.atelier({etats:4,suite:A.tenir_([0,6],[1,5],[2,6],[3,6],[2,6],[1,5]),ms:170,lune:true,
 batir(M,e){
  // deux règles, le même trait, deux unités : une graduation sur l'une vaut 4,45 sur l'autre
  [['mer',5,choix(4.45,3.6)],['jaune',3,choix(19.8,16)]].forEach(([r,k,p],i)=>{const l=choix(24,18),y1=Y+choix(44,36)+(1-i)*l,h=choix(92,74),x=X-6;M.solide(boite(x-4,y1-l,F,x,y1,F+h),({Y:q,Z,n,lum})=>{const u=y1-q,v=Z-F;return n[0]>.5&&u<(Math.floor(v/p)%5?l*.4:l*.7)&&mod(v,p)<1.4?[Q.noir,0]:[Q[r],n[0]>.5?k:lum*k];},{grp:600+i});});
  // la sonde
  const z=F+30-[0,1,2,3][e],S=(F2,m,o)=>M.solide(F2,m,o),or=({X:x,Y:y,Z:q,n,lum})=>[Q.cuivre,lum*4.4-(hash(floor((x+q)/3),floor((y-q)/3))>.7?.9:0)];
  S(boite(X-13,Y-13,z,X+13,Y+13,z+17),or,{grp:20});S(boite(X-11,Y-11,z+17,X+11,Y+11,z+31),({X:x,Y:y,Z:q,n,lum})=>n[2]<.5&&(mod(q-z,7)<1||mod(n[0]>.5?y-Y:x-X,8)<1)?[Q.blanc,lum*3.2]:[Q.blanc,lum*4.6],{grp:21});
  S(fut(X,Y,5,8,z-7,z,14),mur('acier',3),{grp:22});for(const [a,b] of [[-9,9],[9,9],[9,-9]])S(fut(X+a,Y+b,1.4,2.4,z-4,z,8),mur('acier',3.4),{});
  // l'antenne, tournée vers la Terre
  S(fut(X,Y,1.6,1.6,z+31,z+37,8),mur('acier',3.6),{grp:23});S(fut(X,Y,4,14,z+36,z+42,24),({X:x,Y:y,n,lum})=>{const d=hypot(x-X,y-Y);return n[2]>.5?[Q.blanc,d>12.4?4.8:d<2.4?1.6:3.2-(x-X)*.05]:[Q.blanc,lum*4];},{grp:24});
  // l'aile : trois panneaux, d'un seul côté
  const y0=Y-13,l=choix(27,20);barre(M,[X,y0,z+10],[X,y0-7,z+10],1.2,mur('acier',4));for(let i=0;i<choix(3,2)+(A.PAVE?0:1);i++){const b=y0-7-i*(l+1.6);M.solide([[0,1,0,b],[0,-1,0,-(b-l)],plan([.45,0,1],.45*X+z+11.5),plan([-.45,0,-1],-.45*X-z-9.6),[1,0,0,X+20],[-1,0,0,-X+20]],({X:x,Y:y,n,lum})=>n[2]>.5?[Q.mer,mod(x-X+20,8)<1||mod(b-y,l/3)<1?4.6:2]:[Q.acier,lum*3],{grp:30+i});}
  M.solide(boite(X-19,y0-7-choix(3,3)*(l+1.6),z+9.8,X+19,y0-7,z+10.4),()=>[0,0],{invisible:true});
  M.solide(boite(X+9,Y+8,z+31,X+12,Y+11,z+34),()=>e%2?[Q.rouge,4,0xff6a4a]:[Q.rouge,1],{});},
 lampes:()=>[{p:[[X+40,Y-20,F+130]],f:5,r:95,blanc:true}]});
