// La boîte à formes d'un enfant : chaque pièce a sa place prévue, et l'étoile descend vers la sienne.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,barre,boule,lettre,rondes,plan,rondin,PAVE}=A,{floor,abs,hypot,PI,sin,cos,min,max,round}=Math;
const F=7,PAS=choix(68,70),N=choix(4,2),X0=44,X1=choix(120,118),Y1=choix(300,152),Y0=Y1-N*PAS-choix(6,4),H=choix(50,54),XC=(X0+X1)/2,R=choix(25,25),Z=F+H;
const etoile=(x,y,r)=>Array.from({length:10},(_,i)=>{const a=-PI*.25+PI+i*PI/5,q=i%2?r*.52:r;return [x+q*cos(a),y+q*sin(a)];});
const rond=(x,y,r)=>Array.from({length:28},(_,i)=>[x+r*cos(i*PI/14),y+r*sin(i*PI/14)]),carre=(x,y,r)=>[[x+r,y+r],[x-r,y+r],[x-r,y-r],[x+r,y-r]],tri=(x,y,r)=>[0,1,2].map(i=>{const a=PI*.75+i*2*PI/3;return [x-r*cos(a)*1.1,y-r*sin(a)*1.1];});
const FO=choix([[rond,.82,'mer',4],[etoile,1.12,'jaune',2.6],[carre,.74,'rouge',3],[tri,1,'vert',2]],[[etoile,1.12,'jaune',2.6],[carre,.74,'rouge',3]]),BOUGE=choix(1,0),ALT=[58,58,42,20,0,-14];
const dans=(P,x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[c,d]=P[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)k=!k;}return k;};
export default A.atelier({etats:6,suite:A.tenir_([0,9],[2,1],[3,1],[4,1],[5,12],[4,1],[3,1],[2,1]),ms:120,
 batir(M,e){SOLS.signe(M,F,'frameworks');const c=FO.map(([f,k],i)=>f(XC,Y1-3-PAS*(i+.5),R*k)),t=FO.map(([f,k],i)=>f(XC,Y1-3-PAS*(i+.5),R*k+2.4)),g=c.map((P,i)=>P.map(([x,y])=>[x-7,y-7]));
  M.solide(boite(X0,Y0,F,X1,Y1,Z),({X,Y,Z:z,n,lum})=>{if(n[2]>.5){for(let i=0;i<N;i++){if(dans(c[i],X,Y))return dans(c[i],X+7,Y+7)?[Q.terre,.3]:[Q.sable,1.6];if(dans(t[i],X,Y))return [Q[FO[i][2]],FO[i][3]];}return [Q.sable,3.6];}return [Q.sable,lum*3.4-(mod(z+sin(n[0]>.5?Y/23:X/19)*2,11)<1?.6:0)];},{grp:1});
  FO.forEach(([f,k,r,v],i)=>{const h=i===BOUGE?ALT[e]:-12,y=Y1-3-PAS*(i+.5),P=f(XC,y,R*k-1);if(h<0){M.extrude(P,Z,Z+30+h,({n,lum})=>[Q[r],n[2]>.5?v+.6:lum*v*1.05],{grp:10+i});}else M.extrude(P,Z+h,Z+h+30,({n,lum})=>[Q[r],n[2]>.5?v+.6:lum*v*1.05],{grp:10+i});});
 },lampes:()=>[{p:[[150,A.MY-20,160]],f:4.8,r:135}]});
