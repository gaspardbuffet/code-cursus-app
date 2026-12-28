// Les barres d'un graphique, et une loupe qui les examine puis s'arrête sur celle qui dépasse.
import * as A from '../atelier.mjs';const {Q,boite,choix,mur,SOLS,barre,mod}=A,{abs,hypot,PI,sin,cos,floor}=Math;
const F=6,PAS=choix(50,44),LB=choix(32,28),X0=52,X1=choix(80,76),Y1=choix(290,148),B=choix([[34,'mer',4],[58,'mer',4],[46,'mer',4],[110,'rouge',3],[64,'mer',4],[40,'mer',4]].slice(0,5),[[44,'mer',4],[106,'rouge',3],[58,'mer',4]]);
const R=choix(38,33),XL=X1+15,VISE=choix([1,1.6,2.4,3],[0,.35,.7,1]),HT=[-34,-24,-8,0],ZR=F+4+choix(92,90),K=1.6;
export default A.atelier({etats:4,suite:A.tenir_([0,6],[1,1],[2,1],[3,20],[2,1],[1,1]),debut:9,ms:120,
 batir(M,e){SOLS.signe(M,F,'analyse');const yb=(i)=>Y1-6-PAS*i-(PAS-LB)/2,ymin=Y1-12-PAS*B.length;
  // les deux axes
  M.solide(boite(X0-8,ymin,F,X1+8,Y1,F+4),mur('roc',3.6),{grp:1});M.solide(boite(X0-14,ymin,F,X0-8,Y1,F+choix(118,114)),({Z,n,lum})=>n[0]>.5?[Q.lin,mod(Z-F-4,22)<1.2?2:4]:[Q.lin,lum*3.6],{grp:40});
  B.forEach(([h,r,v],i)=>M.solide(boite(X0-7,yb(i)-LB,F+4,X1,yb(i),F+4+h),({n,lum})=>[Q[r],n[2]>.5?v+1:lum*v*1.12],{grp:2+i}));
  const D=XL-X1,yl=yb(0)-3-PAS*VISE[e]+D,zl=ZR+HT[e]+D+10,RA=R+4.5,P=[[1,0,0,XL+2],[-1,0,0,-XL+3]];for(let i=0;i<72;i++){const a=i*PI/36,n=[0,cos(a),sin(a)];P.push([...n,n[1]*yl+n[2]*zl+RA]);}
  // dans le verre, la vraie vue de derrière, agrandie autour du centre : on suit le regard jusqu'au premier volume
  const VOL=[...B.map(([h,r,v],i)=>[[X0-7,yb(i)-LB,F+4],[X1,yb(i),F+4+h],r,v]),[[X0-8,ymin,F],[X1+8,Y1,F+4],'roc',2.6],[[X0-14,ymin,F],[X0-8,Y1,F+choix(118,114)],'lin',4]];
  const vue=(y,z)=>{let best=null;VOL.forEach(([p,q],i)=>{const o=[XL,yl+y/K,zl+z/K],e1=q.map((v,k)=>o[k]-v),e2=p.map((v,k)=>o[k]-v),t=Math.max(...e1),f=Math.min(...e2);if(t<f&&t>-1&&(!best||t<best.t))best={i,t,k:e1.indexOf(t),Z:o[2]-t};});return best;};
  // l'anneau et le verre sont un seul disque, pour un contour lisse
  M.solide(P,({Y,Z,n:N})=>{const y=Y-yl,z=Z-zl,u=-y,q=hypot(u,z);if(N[0]<.9)return [Q.acier,N[2]>.2?2.6:.8];if(q>R-1)return q<R?[Q.noir,0]:[Q.acier,1.7];// un reflet franc : deux bandes en biais, puis un liseré clair au bord
    const bi=u*.72-z*.7;if(abs(bi+R*.34)<R*.13||abs(bi+R*.02)<R*.045||q>R*.88)return [Q.blanc,5];
    const v=vue(y,z);if(!v)return [Q.blanc,5];
    const [,,r,w]=VOL[v.i];if(r==='lin')return [Q.ecran,mod(v.Z-F-4,22)<1?3:5];// les teintes, blanchies par le verre
    return r==='rouge'?(v.k===2?[Q.peauA,4]:v.k===0?[Q.corail,2]:[Q.rouge,3.4]):r==='mer'?[Q.mer,v.k===2?5:v.k===0?4:2.6]:[Q.ardoise,4];},{grp:20,sansOmbre:true,mou:true});
  const c=(a,r)=>[XL,yl-cos(a)*r,zl+sin(a)*r];
  const debut=M.S.length;
  const a=-PI*.3;barre(M,c(a,R+5),c(a,R+12),3.6,({lum})=>[Q.jaune,lum*3],22);barre(M,c(a,R+11),c(a,R+choix(54,46)),6,({lum})=>[Q.roc,.6+lum*2.6],23);
  M.S.slice(debut).forEach(s=>{s.sansOmbre=true;});
 },lampes:()=>[{p:[[155,A.MY-10,160]],f:4.8,r:140}]});
