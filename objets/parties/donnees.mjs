// Les disques : trois plateaux empilés, une lumière passe de l'un à l'autre quand on y écrit.
import * as A from '../atelier.mjs';const {Q,fut,mod,SOLS,mur}=A,{floor,hypot,atan2,PI,abs}=Math;
const X=80,Y=80,R=44,TEIN=[['mer',4.6],['mer',5.6],['mer',6.6]];
export default A.atelier({etats:4,suite:A.tenir_([3,5],[0,4],[1,4],[2,4]),ms:220,
 batir(M,e){const F=SOLS.signe(M,9,'partie-donnees');for(let k=0;k<3;k++){const z=F+k*27,on=e===k;M.solide(fut(X,Y,R-5,R-5,z,z+5,40),mur('roc',2),{grp:10+k*3});M.solide(fut(X,Y,R,R,z+4,z+24,48),({X:x,Y:y,Z,n,lum})=>{const d=hypot(x-X,y-Y);if(n[2]>.5)return [Q[TEIN[k][0]],d>R-3?TEIN[k][1]+.8:d>R-5?TEIN[k][1]-1.4:TEIN[k][1]];const a=(atan2(y-Y,x-X)-PI/4)*R,v=z+24-Z;if(v>7&&v<14){for(let i=0;i<3;i++){const u=a-24+i*8;if(abs(u)<2.6)return on?[Q.jaune,3,0xffe6a0]:i===2?[Q.vert,2.4,0x86f0b4]:[Q.mer,1];}if(a<4&&a>-26)return v>9.4&&v<11.6?[Q.mer,.6]:[Q[TEIN[k][0]],lum*TEIN[k][1]];}return [Q[TEIN[k][0]],lum*TEIN[k][1]-(v>17&&v<18?1:0)];},{grp:11+k*3});}},
 lampes:()=>[{p:[[150,56,170]],f:4.6,r:115}]});
