// Un message découpé en paquets : chacun trouve son chemin de relais en relais, et tout se retrouve à l'arrivée. Un câble est coupé, les paquets passent ailleurs.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,SOLS,barre,rondes}=A,{floor,abs,round}=Math;
const F=9,Z=F+4,N=choix({a:[80,286],b:[40,214],c:[120,214],d:[80,160],e:[34,104],f:[122,104],g:[80,34]},{a:[84,140],b:[34,104],c:[128,90],d:[80,76],e:[36,46],f:[118,34],g:[74,14]});
const L=[['a','b'],['a','c'],['b','d'],['c','d'],['b','e'],['c','f'],['d','e'],['e','g'],['f','g'],['d','f']],COUPE='df';
const ROUTES=[['a','b','e','g'],['a','c','f','g'],['a','b','d','e','g'],['a','c','d','e','g']],COL=[['rouge',4,0xff8a60],['jaune',3,0xffe090],['vert',3,0xa6f0c0],['pull',3,0xff80a0]];
const fil=(p,q)=>{const [a,b]=[N[p],N[q]];return [[a[0],a[1],Z],[b[0],b[1],Z]];},NT=56;
export default A.atelier({nt:NT,ms:110,debut:22,
 batir(M){SOLS.signe(M,F,'internet');
  // les câbles sont des volumes : un ordinateur ou un routeur posé devant les cache
  L.forEach(([p,q],i)=>{const [a,b]=[N[p],N[q]],c=(u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,F+1.6],g=400+i;for(const [u,v] of p+q===COUPE?[[0,.36],[.64,1]]:[[0,1]])barre(M,c(u),c(v),1.7,mur(p+q===COUPE?'ardoise':'mer',p+q===COUPE?3:5.4),g);});
  for(const [k,[x,y]] of Object.entries(N)){const bout=k==='a'||k==='g',g=20+k.charCodeAt(0)*3;if(bout){ // un ordinateur portable à chaque bout
     const d=choix(17,14);M.solide(boite(x-d*.7,y-d,F+2,x+d*.7,y+d,F+4.4),({X,Y,n,lum})=>n[2]>.5?(X>x-d*.5&&X<x+d*.2&&abs(Y-y)<d-3?[Q.roc,mod(X,3)<1||mod(Y,3)<1?2:0]:[Q.acier,3]):[Q.acier,lum*3.6],{grp:g});M.solide(boite(x-d*.7-2,y-d,F+4,x-d*.7,y+d,F+26),({Y,Z:z,n,lum})=>{const u=y+d-Y,v=F+26-z;if(n[0]>.5&&u>2&&v>2&&u<2*d-2&&v<19){const w=(u-2)/(2*d-4),h=(v-2)/17;return h>.5+.18*Math.sin(w*6+1)?[Q.mousse,3,0x7aa86a]:(w-.72)**2+(h-.26)**2*.4<.012?[Q.jaune,3,0xffe090]:[Q.ecran,2,0x9ad4ea];}return [Q.acier,lum*3.4];},{grp:g+1});}
    else{M.extrude(rondes(x-11,y-11,x+11,y+11,4),F+2,F+12,({X,Y,Z:z,n,lum})=>n[2]>.5?[Q.blanc,abs(X-x)<5&&abs(Y-y)<5&&(abs(X-x)<1||abs(Y-y)<1)?2:4]:z>F+5&&z<F+8&&mod(n[0]>.5?Y-y+9:X-x+9,5)<2.4&&(n[0]>.9||n[1]>.9)?[Q.vert,2.6,0x86f0b4]:[Q.blanc,lum*4],{grp:g});M.solide(boite(x-9,y-9,F+2,x+9,y+9,F+12),()=>[0,0],{invisible:true});}}},
 anime(mettre,t,C,M){const W=M.W;
  // les paquets : de petits cubes qui glissent sur les câbles
  ROUTES.forEach((r,n)=>{const s=[];let l=0;for(let i=1;i<r.length;i++){const a=N[r[i-1]],b=N[r[i]],d=Math.hypot(b[0]-a[0],b[1]-a[1]);s.push([a,b,l,d]);l+=d;}const u=mod(t/NT-n*.13,1)*(l*1.0+60)-0;if(u>=l-24||u<24)return;const [a,b,d0,d]=s.find(q=>u>=q[2]&&u<q[2]+q[3]),w=(u-d0)/d,x=a[0]+(b[0]-a[0])*w,y=a[1]+(b[1]-a[1])*w,[sx,sy]=M.proj(x,y,Z+1).map(round),[r1,v,f]=COL[n];
   const D=['....oo....','..oooooo..','oooooooooo','lloooooorr','lllloorrrr','lllllrrrrr','lllllrrrrr','lllllrrrrr','..lllrrr..','....lr....'];const ok=(X,Y)=>M.z[Y*W+X]<=Z+9;for(let q=-1;q<=D.length;q++)for(let i=-1;i<=10;i++){const X=sx-4+i,Y=sy-7+q,c=D[q]?.[i]??'.';if(!ok(X,Y))continue;if(c!=='.')mettre(Y*W+X,Q[r1],c==='o'?v:c==='l'?v-2:v-1,f);else if([[1,0],[-1,0],[0,1],[0,-1]].some(([e,g])=>(D[q+g]?.[i+e]??'.')!=='.'))mettre(Y*W+X,Q.noir,0);}});},
 lampes:()=>[{p:[[130,A.MY-20,170]],f:3.8,r:120}]});
