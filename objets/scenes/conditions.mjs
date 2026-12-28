// Un aiguillage : une question, deux voies. Le levier est posé d'un côté, le wagonnet suit. Absent : le train, la gare.
import * as A from '../atelier.mjs';const {Q,boite,fut,choix,mod,mur,hash,SOLS,LY,barre,plan}=A,{floor,abs,hypot,PI,sin,cos,min,max}=Math;
const F=18,BIF=choix(188,104),X0=54,EC=choix(62,58),FIN=choix(60,26);
// la voie droite reste en X0 ; l'autre s'en écarte en S, sans coude
const ax=(y,d)=>{if(!d)return X0;const u=min(1,max(0,(BIF-y)/(BIF-FIN)));return X0+EC*(3*u*u-2*u*u*u);};
const dir=(y,d)=>{const a=ax(y-1,d)-ax(y+1,d);return a/2;};
const N=12,pos=(i)=>choix(LY-34,LY-20)-i*(choix(LY-34,LY-20)-choix(34,20))/(N-1);
export default A.atelier({etats:N*2+2,suite:[24,24,24,24,...Array.from({length:N},(_,i)=>i),11,11,11,25,25,25,25,...Array.from({length:N},(_,i)=>N+i),23,23,23],ms:170,lune:true,
 batir(M,e){const d=e===24?0:e===25?1:e>=N?1:0,i=e>=24?0:e%N;
  SOLS.signe(M,F,'conditions',(x,y,o,px,py)=>{const q=min(abs(x-X0),abs(x-ax(y,1))),b=14+(A.bruit(x/6,y/6)-.5)*4;if(q>b)return null;return [Q.ardoise,2+(hash(floor(px/2),py)-.5)*1.7+(q>b-2?-.6:0)-(o?1:0)];});
  // les traverses, puis les rails
  for(let y=6;y<LY-2;y+=9){const a=X0-9,b=y<BIF+6?max(X0,ax(y,1))+9:X0+9;if(y>=BIF+6||b-X0<36)M.solide(boite(a,y-2,F,b,y+2,F+1.4),mur('terre',4.2),{grp:30});else{M.solide(boite(X0-9,y-2,F,X0+9,y+2,F+1.4),mur('terre',4.2),{grp:30});M.solide(boite(ax(y,1)-9,y-2,F,ax(y,1)+9,y+2,F+1.4),mur('terre',4.2),{grp:30});}}
  const rail=(c,dd,g)=>{for(let y=LY-.5;y>1;y-=8){const b=max(.5,y-8);if(dd&&y>BIF)continue;barre(M,[ax(y,dd)+c,y,F+2.6],[ax(b,dd)+c,b-.6,F+2.6],1.1,({n,lum})=>[Q.acier,n[2]>.5?3:lum*3],g);}};
  for(const c of [-6,6]){rail(c,0,31);rail(c,1,31);}
  // le levier et son disque
  const lx=X0-24,ly=BIF+10,b=d?7:-7;M.solide(boite(lx-5,ly-8,F,lx+5,ly+8,F+3),mur('acier',3),{grp:40});barre(M,[lx,ly,F+3],[lx,ly+b,F+24],1.3,mur('rouge',4),41);M.solide(boite(lx-2.6,ly+b-2.6,F+23,lx+2.6,ly+b+2.6,F+28),mur('noir',1),{grp:42});barre(M,[lx+5,ly-4,F+1.6],[X0-7,ly-4,F+1.6],1,mur('acier',3),43);
  // le signal, qui montre la voie ouverte
  const sx=choix(132,136),sy=choix(BIF+36,BIF+30);M.solide(fut(sx,sy,2,2,F,F+50,10),mur('roc',4),{grp:50});M.solide(boite(sx-6,sy-7,F+48,sx+4,sy+7,F+76),({Y,Z,n,lum})=>{const v=F+76-Z,h=(c)=>hypot(Y-sy,v-c)<4.4;if(n[0]>.5){if(h(8))return d?[Q.rouge,2+2,0xff6a4a]:[Q.rouge,0];if(h(20))return d?[Q.vert,0]:[Q.vert,2.4,0x7af0b0];}return [Q.roc,lum*2.4];},{grp:51});
  // le wagonnet
  const y=pos(i),x=ax(y,d),t=dir(y,d),W=(dx,dy,z)=>[x+dx-dy*t,y+dy+dx*t,z],pl=(nx,ny,q)=>{const a=nx+0*ny,X=nx*1+ny*t,Y=ny-nx*t;return plan([X,Y,0],X*x+Y*y+q*hypot(X,Y));},cs=(l,L,z0,z1,m,g,ev=0)=>{const f=[pl(1,0,l),pl(-1,0,l),pl(0,1,L),pl(0,-1,L),[0,0,1,z1],[0,0,-1,-z0]];M.solide(f,m,{grp:g});};
  for(const a of [-9,9])for(const c of [-6,6])M.solide(fut(...W(c,a,0).slice(0,2),2.8,2.8,F+3,F+7,10),mur('roc',2),{grp:60});
  cs(8.6,15,F+6,F+9,mur('acier',3.6),61);cs(10,16,F+9,F+24,({Z,n,lum,X,Y})=>n[2]>.5?[Q.rouge,1.6]:Z>F+22?[Q.rouge,lum*4.6]:mod((n[0]>.5?Y-y:X-x),8)<1?[Q.rouge,lum*2.6]:[Q.rouge,lum*3.8],62);cs(8,14,F+20,F+24.6,({X,Y})=>[Q.jaune,1.6+hash(floor(X/3),floor(Y/3))*1.6],63);
 },
 lampes:()=>[{p:[[choix(140,142),choix(BIF+36,BIF+30),F+66]],f:2.4,r:95}]});
