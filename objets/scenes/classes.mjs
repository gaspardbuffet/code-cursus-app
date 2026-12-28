// Un emporte-pièce et ses biscuits : une seule forme, des glaçages différents.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,boule,lettre,rondes,plan,rondin,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=7,X=80,PL=choix([[266,'moule'],[196,'rouge'],[124,'jaune'],[54,'mer']],[]),R=choix(34,31);
const C=PAVE?PL.map(([y,c])=>[X,y,c]):[[116,42,'mer'],[44,116,'rouge'],[44,42,'jaune'],[116,116,'moule']];
const etoile=(x,y,r,k=.55)=>Array.from({length:10},(_,i)=>{const a=-PI*.25+PI+i*PI/5,q=i%2?r*k:r;return [x+q*cos(a),y+q*sin(a)];});
export default A.atelier({etats:5,suite:A.tenir_([0,10],[1,1],[2,1],[3,1],[4,8],[3,1],[2,1],[1,1]),debut:12,ms:120,
 batir(M,e){SOLS.signe(M,F,'classes');const [a,b,c,d]=PAVE?[36,14,124,308]:[4,2,156,158];
  M.extrude(rondes(a,b,c,d,9),F,F+4,({X:x,Y,n,lum})=>n[2]>.5?[Q.ardoise,x<a+4||x>c-4||Y<b+4||Y>d-4?4:2]:[Q.ardoise,lum*3.4],{grp:1});M.solide(boite(a+4,b+4,F,c-4,d-4,F+4),()=>[0,0],{invisible:true});
  const Z=F+4,corps=(x,y)=>M.solide(fut(x,y,R*.5,R*.5,Z,Z+7,10),()=>[0,0],{invisible:true});
  C.forEach(([x,y,g],i)=>{const m=g==='moule',n=20+i*6;corps(x,y);M.extrude(etoile(x,y,R),Z,Z+7,({X:u,Y,n:N,lum})=>N[2]>.5?[Q.sable,m&&hash(floor(u/3),floor(Y/3))>.93?2.4:3.4]:[Q.sable,lum*3.2],{grp:n,mou:true});
   if(!m){M.extrude(etoile(x,y,R*.76,.6),Z+7,Z+10,({n:N,lum})=>N[2]>.5?[Q[g],g==='mer'?5:g==='rouge'?3:2.6]:[Q[g],lum*2.6],{grp:n+1,mou:true});
     for(let j=0;j<choix(9,8);j++){const w=hash(j,i)*2*PI,q=R*.42*Math.sqrt(hash(j,i,3)),p=x+q*cos(w),s=y+q*sin(w);if(i%3)M.solide(boite(p-1.4,s-1.4,Z+10,p+1.4,s+1.4,Z+12),mur(['blanc','vert','corail'][j%3],4.6),{grp:n+2,trait:false});}}
   else{const h=Z+[2,8,14,19,22][e],P=etoile(x,y,R+2.4),I=etoile(x,y,R+.2);for(let j=0;j<10;j++){const l=(j+1)%10;M.extrude([P[j],P[l],I[l],I[j]],h,h+22,({Z:q,n:N,lum})=>N[2]>.5?[Q.blanc,5]:q>h+18?[Q.acier,3]:[Q.acier,1+lum*2.6],{grp:n+3});}}});
 },lampes:()=>[{p:[[150,A.MY-20,150]],f:4.8,r:135}]});
