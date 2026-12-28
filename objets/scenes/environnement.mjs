// Une tour de blocs en bois : la petite pièce rouge du bas porte tout le reste, comme left-pad.
import * as A from '../atelier.mjs';const {Q,boite,choix,mod,hash,SOLS,PAVE}=A,{floor}=Math;
const F=6,W=choix(27,24),H=choix(17,16),N=7,C=W*3,X0=choix(46,42),Y0=choix(104,42),SORT=[0,8,20,32],BAL=[0,0,1.5,3];
const bois=(g,r=.0)=>({X,Y,Z,n,lum})=>{const v=hash(g,3),long=g%2?X:Y;return [Q.sable,(n[2]>.5?3.3+v*.6:lum*(3.5+v*.5))-(mod(long+Z*.4+v*20,7+floor(v*5))<1?.5:0)-r];};
const rouge=({n,lum})=>[Q.rouge,n[2]>.5?3.6:lum*3.6];
export default A.atelier({etats:4,suite:A.tenir_([0,8],[1,1],[2,1],[3,14],[2,1],[1,1]),debut:11,ms:130,
 batir(M,e){SOLS.signe(M,F,'environnement');
  const bloc=(x,y,z,l,p,g,mat)=>M.solide(boite(x+.3,y+.3,z,x+l-.3,y+p-.3,z+H),mat??bois(g),{grp:g});
  for(let k=0;k<N;k++)for(let i=0;i<3;i++){if(k===3&&i===1||k===5&&i===0||k===6&&i===2)continue;const z=F+k*H,d=k>1?BAL[e]*(k-1)/3:0,g=10+k*3+i,x=X0+hash(k,i)*2,y=Y0+hash(i,k)*2-d;
    // les étages pairs montrent leurs bouts, les impairs leur long côté
    if(k%2)bloc(x,y+i*W,z,C,W,g+(g%2?0:40),k===1&&i===1?rouge:null);else bloc(x+i*W,y,z,W,C,g+(g%2?41:0));
    if(k===1&&i===1)M.solide(boite(x+C-1,y+W+.3,z,x+C+SORT[e],y+2*W-.3,z+H),rouge,{grp:g+(g%2?0:40)});}
  // les pièces déjà retirées, appuyées contre la tour
  if(PAVE){bloc(X0+4,Y0+C+2,F,W,C,71);bloc(X0+W+8,Y0+C+2,F,W,C,72);bloc(X0,Y0+C+18,F+H,C,W,73);}
 },lampes:()=>[{p:[[150,A.MY-10,165]],f:4.8,r:140}]});
