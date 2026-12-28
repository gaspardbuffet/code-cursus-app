// Le code : deux accolades debout, et trois lignes qui s'écrivent entre elles.
import * as A from '../atelier.mjs';const {Q,boite,SOLS,barre,mur}=A,{cos,sin,PI,max,min}=Math;
const accolade=(s,y0,z0,h,k)=>{const L=[],q=h/2,arc=(cx,cz,a,b)=>{for(let i=0;i<=5;i++){const t=a+(b-a)*i/5;L.push([y0-s*(cx+cos(t)*k),z0+cz+sin(t)*k]);}};arc(k,h-k,PI/2,PI);arc(-k,q+k,0,-PI/2);arc(-k,q-k,PI/2,0);arc(k,k,PI,1.5*PI);return L;};
export default A.atelier({etats:7,suite:[...Array(12).fill(6),5,4,3,2,1,0,0,1,2,3,4,5],ms:150,
 batir(M,e){const F=SOLS.signe(M,9,'partie-code'),h=84;for(const [s,y] of [[1,128],[-1,32]]){const L=accolade(s,y,F+5,h,11);for(let i=1;i<L.length;i++){const [a,b]=[L[i-1],L[i]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),c=.8/d;if(d<.4)continue;barre(M,[80,a[0]-(b[0]-a[0])*c,a[1]-(b[1]-a[1])*c],[80,b[0]+(b[0]-a[0])*c,b[1]+(b[1]-a[1])*c],5.4,mur('corail',4.4),s>0?10:11);}}
  [[114,F+63,64,'jaune',3.2],[106,F+42,54,'mer',5],[114,F+21,46,'vert',3]].forEach(([y,z,l,r,k],i)=>{const t=min(2,max(0,e-i*2))/2;if(t)M.solide(boite(74,y-l*t,z,87,y,z+13),mur(r,k),{grp:20+i});});},
 lampes:()=>[{p:[[160,70,130]],f:4.8,r:120}]});
